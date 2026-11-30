"""Demo data for Algiers: real commune boundaries, fictional points of sale, agents and visit history.

Points of sale are sampled inside the zones of a previous run of the engine on Algiers
(data/alger_reference_zones.geojson), so their density follows the real distribution.
Demo accounts (password Demo1234): admin@mobilis.demo, manager@mobilis.demo, agent1@mobilis.demo ... agent12@mobilis.demo
"""
import json
import random
from datetime import timedelta
from pathlib import Path

from django.contrib.auth import get_user_model
from django.db import transaction
from django.utils import timezone
from shapely.geometry import Point, shape

from .models import ADMIN, AGENT, MANAGER, Commune, Coordinates, PointOfSale, Profile, Visit, Wilaya, Zone
from .services import commune_for, run_zoning

DATA = Path(__file__).resolve().parent / "data"
DEMO_PASSWORD = "Demo1234"
FIRST = ["Amine", "Sofiane", "Karim", "Nassim", "Walid", "Yacine", "Rayan", "Lina", "Imane", "Sara", "Meriem", "Nour"]
LAST = ["Belkacem", "Haddad", "Mansouri", "Saidi", "Bouzid", "Cherif", "Kaci", "Ziani", "Benali", "Rahmani", "Toumi", "Ouali"]
STORE_TYPES = ["Kiosque", "Taxiphone", "Superette", "Librairie", "Tabac", "Boutique téléphonie"]


def seed_if_empty(number_of_zones=12):
    if Wilaya.objects.exists():
        return
    seed(number_of_zones)


@transaction.atomic
def seed(number_of_zones=12):
    rng = random.Random(5)
    User = get_user_model()
    alger = Wilaya.objects.create(code="16", name="Alger", center_lat=36.74, center_lon=3.06)
    for f in json.loads((DATA / "alger_communes.geojson").read_text(encoding="utf8"))["features"]:
        Commune.objects.create(wilaya=alger, name=f["properties"]["name"], boundary=f["geometry"])
    communes = [(c, shape(c.boundary)) for c in Commune.objects.filter(wilaya=alger)]

    pdvs = []
    for f in json.loads((DATA / "alger_reference_zones.geojson").read_text(encoding="utf8"))["features"]:
        poly = shape(f["geometry"])
        minx, miny, maxx, maxy = poly.bounds
        n = int(f["properties"].get("points_count", 15))
        made = 0
        while made < n:
            p = Point(rng.uniform(minx, maxx), rng.uniform(miny, maxy))
            if poly.contains(p):
                made += 1
                pdvs.append(PointOfSale(
                    name=f"{rng.choice(STORE_TYPES)} {rng.choice(LAST)} {len(pdvs) + 1}", latitude=p.y, longitude=p.x,
                    wilaya=alger, commune=commune_for(p.y, p.x, communes), store_type=rng.choice(STORE_TYPES),
                    contact=f"0{rng.choice([5, 6, 7])}{rng.randint(10, 99)} {rng.randint(10, 99)} {rng.randint(10, 99)} {rng.randint(10, 99)}",
                    status=0 if rng.random() < 0.04 else 1))
    PointOfSale.objects.bulk_create(pdvs)

    def account(email, first, last, role, wilaya=None, manager=None):
        u = User.objects.create_user(username=email, email=email, password=DEMO_PASSWORD, first_name=first, last_name=last)
        Profile.objects.create(user=u, role=role, wilaya=wilaya, manager=manager,
                               phone=f"0661 {rng.randint(10, 99)} {rng.randint(10, 99)} {rng.randint(10, 99)}")
        return u

    account("admin@mobilis.demo", "Admin", "Mobilis", ADMIN)
    manager = account("manager@mobilis.demo", "Nadia", "Bensalem", MANAGER, alger)
    agents = [account(f"agent{i}@mobilis.demo", FIRST[i - 1], LAST[i - 1], AGENT, alger, manager)
              for i in range(1, number_of_zones + 1)]

    zones, _ = run_zoning(alger, number_of_zones, "balanced")
    for z, a in zip(zones, agents):
        z.agent = a
        z.save(update_fields=["agent"])

    # Five months of completed visits so the dashboard has history, and today's positions.
    now = timezone.now()
    visits = []
    for z, a in zip(zones, agents):
        zone_pdvs = list(PointOfSale.objects.filter(zone=z))
        for days_ago in range(1, 150):
            day = now - timedelta(days=days_ago)
            if day.weekday() == 4 or rng.random() < 0.15:
                continue
            for order, p in enumerate(rng.sample(zone_pdvs, k=min(len(zone_pdvs), rng.randint(6, 11)))):
                t = day.replace(hour=8 + order, minute=rng.randint(0, 50))
                visits.append(Visit(agent=a, pdv=p, day=t.date(), order=order, deadline=t.date(), status=Visit.DONE,
                                    validated=True, visit_time=t, duration=rng.randint(8, 25)))
        last = zone_pdvs[rng.randrange(len(zone_pdvs))]
        Coordinates.objects.create(user=a, latitude=last.latitude + rng.uniform(-0.002, 0.002),
                                   longitude=last.longitude + rng.uniform(-0.002, 0.002))
        Profile.objects.filter(user=a).update(last_seen=now - timedelta(minutes=rng.randint(2, 240)))
    Visit.objects.bulk_create(visits, batch_size=2000)
    latest = {}
    for v in visits:
        if v.pdv_id not in latest or v.visit_time > latest[v.pdv_id]:
            latest[v.pdv_id] = v.visit_time
    for pid, t in latest.items():
        PointOfSale.objects.filter(id=pid).update(last_visit=t)
    return Zone.objects.filter(wilaya=alger).count()
