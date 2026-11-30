"""Glue between the database and the zoning engine (engine.py), plus visit planning."""
import contextlib
import io
import math
from datetime import date, datetime, timedelta

import pandas as pd
from django.db import transaction
from django.utils import timezone
from shapely.geometry import Point, shape

from . import engine
from .models import Commune, PointOfSale, Visit, Zone

BALANCE = {"points": (10, 0.1), "distance": (0.1, 10), "balanced": (1, 1)}


def commune_for(lat, lon, communes):
    p = Point(lon, lat)
    for c, poly in communes:
        if poly.contains(p):
            return c
    return None


def run_zoning(wilaya, number_of_zones, balance_type="balanced", csv_df=None, lat_col="latitude", lon_col="longitude"):
    """Partition the wilaya's points of sale into balanced zones with the engine and save the result.

    If a CSV is given, its points replace the wilaya's points of sale first.
    """
    communes = [(c, shape(c.boundary)) for c in Commune.objects.filter(wilaya=wilaya) if c.boundary]
    if csv_df is not None:
        cols = {c.lower(): c for c in csv_df.columns}
        lat, lon = cols.get(lat_col.lower()), cols.get(lon_col.lower())
        if not lat or not lon:
            raise ValueError(f"The CSV needs '{lat_col}' and '{lon_col}' columns")
        name_col = cols.get("name") or cols.get("nom")
        with transaction.atomic():
            PointOfSale.objects.filter(wilaya=wilaya).delete()
            rows = csv_df[[lat, lon] + ([name_col] if name_col else [])].dropna(subset=[lat, lon])
            PointOfSale.objects.bulk_create([
                PointOfSale(name=str(r[name_col]) if name_col else f"PDV {i + 1}", latitude=float(r[lat]),
                            longitude=float(r[lon]), wilaya=wilaya,
                            commune=commune_for(float(r[lat]), float(r[lon]), communes))
                for i, (_, r) in enumerate(rows.iterrows())])

    pdvs = list(PointOfSale.objects.filter(wilaya=wilaya, status=1).select_related("commune"))
    if len(pdvs) < number_of_zones * 3:
        raise ValueError(f"Not enough active points of sale ({len(pdvs)}) for {number_of_zones} zones")
    df = pd.DataFrame({"pdv_id": [str(p.id) for p in pdvs], "Latitude": [p.latitude for p in pdvs],
                       "Longitude": [p.longitude for p in pdvs],
                       "Commune": [p.commune.name if p.commune else None for p in pdvs]})
    points_coef, distance_coef = BALANCE.get(balance_type, BALANCE["balanced"])

    # The engine prints its progress; keep the server log readable.
    with contextlib.redirect_stdout(io.StringIO()):
        df, zones, workloads, zone_communes = engine.create_balanced_zones(
            df, number_of_zones, "Latitude", "Longitude", points_coef=points_coef, distance_coef=distance_coef)
        polygons = engine.generate_zone_boundaries(zones)
        geo = engine.export_zones_to_geojson(df, zones, workloads, zone_communes, polygons, output_path=None,
                                             points_coef=points_coef, distance_coef=distance_coef)
    if not geo:
        raise RuntimeError("The zoning engine could not export the zones")

    features = {f["properties"]["zone_id"]: f for f in geo["features"]}
    with transaction.atomic():
        previous_agents = {z.number: z.agent_id for z in Zone.objects.filter(wilaya=wilaya)}
        Zone.objects.filter(wilaya=wilaya).delete()
        Visit.objects.filter(pdv__wilaya=wilaya, validated=False).delete()
        created = []
        for zone_id, zone_df in sorted(zones.items()):
            f = features.get(int(zone_id))
            z = Zone.objects.create(wilaya=wilaya, number=int(zone_id) + 1, name=f"{wilaya.name} - Zone {int(zone_id) + 1}",
                                    boundary=f["geometry"] if f else None, properties=f["properties"] if f else {},
                                    agent_id=previous_agents.get(int(zone_id) + 1))
            PointOfSale.objects.filter(id__in=list(zone_df["pdv_id"])).update(zone=z)
            created.append(z)
        wilaya.zoning_summary = {**geo.get("metadata", {}), "balance_type": balance_type,
                                 "generated_at": timezone.now().isoformat()}
        wilaya.save(update_fields=["zoning_summary"])
    return created, wilaya.zoning_summary


def wilaya_feature_collection(wilaya):
    """GeoJSON of the wilaya's zones in the format the map expects."""
    features = []
    for z in Zone.objects.filter(wilaya=wilaya).select_related("agent"):
        if not z.boundary:
            continue
        props = dict(z.properties, id=str(z.id), name=z.name, number=z.number,
                     manager=z.agent.get_full_name() if z.agent else None,
                     agent_id=z.agent_id, points_count=z.pdvs.count())
        features.append({"type": "Feature", "id": str(z.id), "geometry": z.boundary, "properties": props})
    if not features:
        return None
    return {"type": "FeatureCollection", "metadata": wilaya.zoning_summary or {}, "features": features}


# ---- visit planning -------------------------------------------------------------------------------------------

def haversine_km(a, b):
    lat1, lon1, lat2, lon2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((lat2 - lat1) / 2) ** 2 + math.cos(lat1) * math.cos(lat2) * math.sin((lon2 - lon1) / 2) ** 2
    return 6371 * 2 * math.asin(math.sqrt(h))


def route_order(points, start):
    """Nearest-neighbour tour improved with 2-opt; points are (lat, lon, obj)."""
    remaining, tour, cur = list(points), [], start
    while remaining:
        nxt = min(remaining, key=lambda p: haversine_km(cur, p))
        tour.append(nxt)
        remaining.remove(nxt)
        cur = nxt
    improved, passes = True, 0
    while improved and len(tour) > 3 and passes < 50:
        improved, passes = False, passes + 1
        for i in range(len(tour) - 2):
            for j in range(i + 2, len(tour) - 1):
                a, b, c, d = tour[i], tour[i + 1], tour[j], tour[j + 1]
                if haversine_km(a, c) + haversine_km(b, d) + 1e-9 < haversine_km(a, b) + haversine_km(c, d):
                    tour[i + 1:j + 1] = reversed(tour[i + 1:j + 1])
                    improved = True
    return tour


def make_plan(agent, deadline, speed_kmph=40.0, visit_minutes=15, day_minutes=7 * 60, remake=True):
    """Split the agent's zone into working days before the deadline, with an optimised route each day."""
    zones = list(Zone.objects.filter(agent=agent))
    if not zones:
        raise ValueError("This agent has no zone assigned")
    pdvs = list(PointOfSale.objects.filter(zone__in=zones, status=1))
    if not pdvs:
        raise ValueError("The agent's zone has no active point of sale")
    today = timezone.localdate()
    if deadline <= today:
        raise ValueError("The deadline must be in the future")
    work_days = [today + timedelta(days=i) for i in range(1, (deadline - today).days + 1)
                 if (today + timedelta(days=i)).weekday() != 4]  # Friday off
    if remake:
        Visit.objects.filter(agent=agent, validated=False).delete()

    points = [(p.latitude, p.longitude, p) for p in pdvs]
    start = (sum(p[0] for p in points) / len(points), sum(p[1] for p in points) / len(points))
    tour = route_order(points, start)
    days, current, minutes, prev = [], [], 0.0, start
    for p in tour:
        travel = haversine_km(prev, p) / max(speed_kmph, 1) * 60
        if current and minutes + travel + visit_minutes > day_minutes:
            days.append(current)
            current, minutes, travel = [], 0.0, haversine_km(start, p) / max(speed_kmph, 1) * 60
        current.append(p)
        minutes += travel + visit_minutes
        prev = p
    if current:
        days.append(current)

    warning = None
    if len(days) > len(work_days):
        warning = (f"{len(days)} working days are needed but only {len(work_days)} are available before the deadline; "
                   "the remaining visits are scheduled after it.")
        extra = work_days[-1] if work_days else today
        while len(work_days) < len(days):
            extra += timedelta(days=1)
            if extra.weekday() != 4:
                work_days.append(extra)
    visits = []
    for day, items in zip(work_days, days):
        for order, (_, _, pdv) in enumerate(items):
            visits.append(Visit(agent=agent, pdv=pdv, day=day, order=order, deadline=deadline))
    Visit.objects.bulk_create(visits)
    total_km = sum(haversine_km(a, b) for d in days for a, b in zip(d, d[1:]))
    return {
        "visits_number": len(visits),
        "number_of_days": len(days),
        "number_of_points": len(pdvs),
        "total_distance_km": round(total_km, 1),
        "warning": warning,
        "days": [{"date": d.isoformat(), "stops": [{"id": str(p[2].id), "name": p[2].name, "lat": p[0], "lon": p[1]}
                                                   for p in items]} for d, items in zip(work_days, days)],
        "visits": [[p[2].name for p in items] for items in days],
    }


def validate_plan(agent):
    return Visit.objects.filter(agent=agent, validated=False).update(validated=True)


def to_date(value):
    if isinstance(value, date):
        return value
    return datetime.fromisoformat(str(value)[:10]).date()

