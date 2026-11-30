"""REST API used by the React dashboard. Endpoint names follow the original project (GetPdv, GenerateZones, ...)."""
from datetime import timedelta

import pandas as pd
from django.contrib.auth import authenticate, get_user_model
from django.db.models import Avg, Count, Q
from django.utils import timezone
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken

from .models import ADMIN, AGENT, MANAGER, Commune, Coordinates, PointOfSale, Profile, Visit, Wilaya, Zone
from .services import make_plan, run_zoning, to_date, validate_plan, wilaya_feature_collection

User = get_user_model()


def role(user):
    return getattr(getattr(user, "profile", None), "role", None)


def scope_wilaya(user):
    """Managers and agents only see their wilaya; administrators see all."""
    return None if role(user) == ADMIN else getattr(user.profile, "wilaya", None)


def err(message, code=400):
    return Response({"error": message, "message": message}, status=code)


def user_dict(u):
    p = getattr(u, "profile", None)
    zone = u.zones.first() if hasattr(u, "zones") else None
    return {"id": u.id, "email": u.email, "first_name": u.first_name, "last_name": u.last_name,
            "role": p.role if p else None, "phone": p.phone if p else "", "status": p.status if p else "active",
            "wilaya": p.wilaya.name if p and p.wilaya else None, "wilaya_id": str(p.wilaya_id) if p and p.wilaya_id else None,
            "zone": zone.name if zone else None, "zone_id": str(zone.id) if zone else None,
            "last_seen": p.last_seen.isoformat() if p and p.last_seen else None}


def tokens_for(user):
    refresh = RefreshToken.for_user(user)
    p = user.profile
    for t in (refresh, refresh.access_token):
        t["role"] = p.role
        t["name"] = user.get_full_name() or user.email
        t["email"] = user.email
        t["wilaya"] = p.wilaya.name if p.wilaya else None
    return {"access": str(refresh.access_token), "refresh": str(refresh)}


# ---- auth and users -------------------------------------------------------------------------------------------

@api_view(["POST"])
@permission_classes([AllowAny])
def login(request):
    email, password = (request.data.get("email") or "").strip().lower(), request.data.get("password") or ""
    user = authenticate(username=email, password=password)
    if not user or not user.is_active:
        return err("Email ou mot de passe incorrect", 401)
    Profile.objects.filter(user=user).update(last_seen=timezone.now())
    return Response({"tokens": tokens_for(user), "user": user_dict(user)})


@api_view(["POST"])
@permission_classes([AllowAny])
def refresh(request):
    try:
        token = RefreshToken(request.data.get("refresh"))
        user = User.objects.get(id=token["user_id"])
    except Exception:
        return err("Session expirée", 401)
    return Response({"tokens": tokens_for(user)})


@api_view(["POST"])
def signup(request):
    """Administrators create managers and agents; managers create agents in their wilaya."""
    me = role(request.user)
    data = request.data
    new_role = data.get("role") or AGENT
    if me not in (ADMIN, MANAGER) or (me == MANAGER and new_role != AGENT):
        return err("Permission refusée", 403)
    email = (data.get("email") or "").strip().lower()
    if not email or not data.get("password") or len(data["password"]) < 8:
        return err("Email et mot de passe (8 caractères minimum) requis")
    if User.objects.filter(username=email).exists():
        return err("Cet email est déjà utilisé", 409)
    wilaya = request.user.profile.wilaya if me == MANAGER else Wilaya.objects.filter(id=data.get("wilaya") or None).first()
    u = User.objects.create_user(username=email, email=email, password=data["password"],
                                 first_name=data.get("first_name", ""), last_name=data.get("last_name", ""))
    Profile.objects.create(user=u, role=new_role, wilaya=wilaya, phone=data.get("phone", ""),
                           manager=request.user if me == MANAGER else None)
    return Response({"user": user_dict(u)}, status=201)


@api_view(["GET"])
def users(request):
    q = User.objects.select_related("profile__wilaya").filter(profile__isnull=False)
    w = scope_wilaya(request.user)
    if w:
        q = q.filter(profile__wilaya=w)
    if role(request.user) == AGENT:
        q = q.filter(id=request.user.id)
    month_start = timezone.now().replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    out = []
    for u in q.order_by("profile__role", "last_name"):
        d = user_dict(u)
        if d["role"] == AGENT:
            done = Visit.objects.filter(agent=u, status=Visit.DONE, visit_time__gte=month_start).count()
            planned = Visit.objects.filter(agent=u, validated=True, day__gte=month_start.date(),
                                           day__lt=(month_start + timedelta(days=32)).replace(day=1).date()).count()
            d.update(visits_completed=done, visit_target=planned,
                     performance=round(100 * done / planned) if planned else None)
        out.append(d)
    return Response({"users": out})


@api_view(["GET"])
def me(request):
    return Response({"user": user_dict(request.user)})


# ---- geography and points of sale -----------------------------------------------------------------------------

@api_view(["GET"])
def wilayas(request):
    q = Wilaya.objects.annotate(pdv_count=Count("pdvs", distinct=True), zone_count=Count("zones", distinct=True))
    w = scope_wilaya(request.user)
    if w:
        q = q.filter(id=w.id)
    return Response({"wilayas": [{"id": str(x.id), "code": x.code, "name": x.name, "pdv_count": x.pdv_count,
                                  "zone_count": x.zone_count, "center": [x.center_lat, x.center_lon]} for x in q]})


@api_view(["GET"])
def communes(request):
    q = Commune.objects.select_related("wilaya").annotate(pdv_count=Count("pdvs"))
    w = scope_wilaya(request.user)
    if w:
        q = q.filter(wilaya=w)
    if request.query_params.get("geometry") == "1":
        return Response({"type": "FeatureCollection", "features": [
            {"type": "Feature", "geometry": c.boundary, "properties": {"id": str(c.id), "name": c.name, "pdv_count": c.pdv_count}}
            for c in q if c.boundary]})
    return Response({"communes": [{"id": str(c.id), "name": c.name, "wilaya": c.wilaya.name, "pdv_count": c.pdv_count}
                                  for c in q.order_by("name")]})


def pdv_dict(p):
    return {"id": str(p.id), "name": p.name, "latitude": p.latitude, "longitude": p.longitude,
            "commune": p.commune.name if p.commune else None, "wilaya": p.wilaya.name,
            "zone": p.zone.name if p.zone else None, "zone_id": str(p.zone_id) if p.zone_id else None,
            "status": p.status, "store_type": p.store_type, "contact": p.contact,
            "last_visit": p.last_visit.isoformat() if p.last_visit else None}


@api_view(["GET"])
def get_pdv(request):
    q = PointOfSale.objects.select_related("commune", "wilaya", "zone")
    w = scope_wilaya(request.user)
    if w:
        q = q.filter(wilaya=w)
    if role(request.user) == AGENT:
        q = q.filter(zone__agent=request.user)
    if (zone := request.query_params.get("zone")):
        q = q.filter(zone_id=zone)
    return Response({"pdvs": [pdv_dict(p) for p in q.order_by("name")]})


@api_view(["POST"])
def add_pdv(request):
    if role(request.user) not in (ADMIN, MANAGER):
        return err("Permission refusée", 403)
    d = request.data
    try:
        lat, lon = float(d.get("latitude")), float(d.get("longitude"))
    except (TypeError, ValueError):
        return err("Latitude et longitude requises")
    wilaya = scope_wilaya(request.user) or Wilaya.objects.filter(id=d.get("wilaya") or None).first() or Wilaya.objects.first()
    from .services import commune_for
    from shapely.geometry import shape
    communes = [(c, shape(c.boundary)) for c in Commune.objects.filter(wilaya=wilaya) if c.boundary]
    p = PointOfSale.objects.create(name=d.get("name") or "Nouveau PDV", latitude=lat, longitude=lon, wilaya=wilaya,
                                   commune=commune_for(lat, lon, communes), store_type=d.get("store_type", ""),
                                   contact=d.get("contact", ""))
    return Response({"pdv": pdv_dict(p)}, status=201)


@api_view(["POST"])
def update_status_pdv(request):
    if role(request.user) not in (ADMIN, MANAGER):
        return err("Permission refusée", 403)
    p = PointOfSale.objects.filter(id=request.data.get("pdv")).first()
    if not p:
        return err("PDV introuvable", 404)
    p.status = 1 if str(request.data.get("status")) in ("1", "active", "true") else 0
    p.save(update_fields=["status"])
    return Response({"pdv": pdv_dict(p)})


@api_view(["POST"])
def delete_pdv(request):
    if role(request.user) not in (ADMIN, MANAGER):
        return err("Permission refusée", 403)
    deleted, _ = PointOfSale.objects.filter(id=request.data.get("pdv")).delete()
    return Response({"deleted": deleted})


@api_view(["POST"])
def visit_pdv(request):
    """An agent records a visit: closes today's planned visit for this PDV (or logs an unplanned one)."""
    p = PointOfSale.objects.filter(id=request.data.get("pdv")).first()
    if not p:
        return err("PDV introuvable", 404)
    now = timezone.now()
    v = Visit.objects.filter(agent=request.user, pdv=p, status=Visit.PLANNED, validated=True).order_by("day").first()
    if not v:
        v = Visit(agent=request.user, pdv=p, day=now.date(), deadline=now.date(), validated=True)
    v.status, v.visit_time = Visit.DONE, now
    v.duration = int(request.data.get("duration") or 15)
    v.save()
    p.last_visit = now
    p.save(update_fields=["last_visit"])
    return Response({"message": "Visite enregistrée"})


# ---- zones ----------------------------------------------------------------------------------------------------

@api_view(["GET"])
def get_geojson(request):
    q = Wilaya.objects.all()
    w = scope_wilaya(request.user)
    if w:
        q = q.filter(id=w.id)
    return Response({"geojson": {x.name: wilaya_feature_collection(x) for x in q}})


@api_view(["POST"])
def generate_zones(request):
    me = role(request.user)
    if me not in (ADMIN, MANAGER):
        return err("Permission refusée", 403)
    wilaya = scope_wilaya(request.user) if me == MANAGER else Wilaya.objects.filter(id=request.data.get("wilaya_id") or None).first()
    if not wilaya:
        return err("Wilaya introuvable", 404)
    try:
        n = int(request.data.get("number_of_zones") or 0)
    except ValueError:
        n = 0
    if not 2 <= n <= 40:
        return err("Le nombre de zones doit être entre 2 et 40")
    csv_df = None
    if (f := request.FILES.get("csv_file")):
        try:
            csv_df = pd.read_csv(f)
        except Exception:
            return err("Fichier CSV illisible")
    try:
        zones, summary = run_zoning(wilaya, n, request.data.get("balance_type") or "balanced", csv_df,
                                    request.data.get("lat_col") or "latitude", request.data.get("lon_col") or "longitude")
    except ValueError as e:
        return err(str(e))
    return Response({"success": True, "zones_created": len(zones), "summary": summary,
                     "geojson": wilaya_feature_collection(wilaya), "errors": None})


def zone_dict(z):
    s = z.pdvs.aggregate(total=Count("id"), active=Count("id", filter=Q(status=1)),
                         recent=Count("id", filter=Q(last_visit__gte=timezone.now() - timedelta(days=30))))
    area = z.properties.get("area") or 0  # square degrees from the engine; about 9,000 km2 per square degree here
    density = s["total"] / (area * 9000) if area else 0
    return {"id": str(z.id), "name": z.name, "number": z.number, "wilaya": z.wilaya.name,
            "coverage_rate": round(100 * s["recent"] / s["total"]) if s["total"] else None,
            "density": "high" if density > 40 else "medium" if density > 15 else "low",
            "agent": user_dict(z.agent) if z.agent else None, "pdv_count": s["total"], "active_pdv": s["active"],
            "workload_minutes": z.properties.get("workload_minutes"), "travel_distance_km": z.properties.get("travel_distance_km"),
            "communes": z.properties.get("communes", []), "area": z.properties.get("area"),
            "created_at": z.created_at.isoformat()}


@api_view(["GET"])
def zones(request):
    q = Zone.objects.select_related("wilaya", "agent__profile")
    w = scope_wilaya(request.user)
    if w:
        q = q.filter(wilaya=w)
    return Response({"zones": [zone_dict(z) for z in q]})


@api_view(["GET"])
def zone_detail(request, zone_id):
    z = Zone.objects.filter(id=zone_id).select_related("wilaya").first()
    if not z or (scope_wilaya(request.user) and z.wilaya_id != scope_wilaya(request.user).id):
        return err("Zone introuvable", 404)
    recent = Visit.objects.filter(pdv__zone=z, status=Visit.DONE, visit_time__gte=timezone.now() - timedelta(days=30))
    avg = recent.aggregate(a=Avg("duration"))["a"]
    return Response({"zone": dict(zone_dict(z), boundary=z.boundary, properties=z.properties,
                                  visits_30d=recent.count(), avg_visit_duration=round(avg) if avg else None,
                                  pdvs=[pdv_dict(p) for p in z.pdvs.select_related("commune", "wilaya", "zone")])})


@api_view(["POST"])
def assign_zone(request):
    """Assign a sales agent to a zone (each agent covers one zone)."""
    if role(request.user) not in (ADMIN, MANAGER):
        return err("Permission refusée", 403)
    z = Zone.objects.filter(id=request.data.get("zone_id")).first()
    if not z:
        return err("Zone introuvable", 404)
    agent_id = request.data.get("user_id")
    if agent_id:
        agent = User.objects.filter(id=agent_id, profile__role=AGENT).first()
        if not agent:
            return err("Agent introuvable", 404)
        Zone.objects.filter(agent=agent).exclude(id=z.id).update(agent=None)
        z.agent = agent
    else:
        z.agent = None
    z.save(update_fields=["agent"])
    return Response({"zone": zone_dict(z)})


# ---- planning -------------------------------------------------------------------------------------------------

def _agent_from(request):
    agent = User.objects.filter(id=request.data.get("cvi"), profile__role=AGENT).first()
    if not agent:
        return None, err("Agent introuvable", 404)
    if role(request.user) == MANAGER and agent.profile.wilaya_id != request.user.profile.wilaya_id:
        return None, err("Permission refusée", 403)
    if role(request.user) == AGENT and agent.id != request.user.id:
        return None, err("Permission refusée", 403)
    return agent, None


@api_view(["POST"])
def make_planning(request):
    agent, e = _agent_from(request)
    if e:
        return e
    try:
        plan = make_plan(agent, to_date(request.data.get("deadline")), float(request.data.get("speed_kmph") or 40),
                         remake=bool(request.data.get("remake", True)))
    except ValueError as ex:
        return err(str(ex))
    return Response(plan)


@api_view(["POST"])
def validate_planning(request):
    agent, e = _agent_from(request)
    if e:
        return e
    n = validate_plan(agent)
    if not n:
        return err("Aucun plan en attente pour cet agent")
    return Response({"message": f"{n} visites validées et envoyées à l'agent", "validated": n})


@api_view(["GET"])
def agent_visits(request, user_id):
    visits = Visit.objects.filter(agent_id=user_id).select_related("pdv").order_by("day", "order")
    if role(request.user) == AGENT and request.user.id != user_id:
        return err("Permission refusée", 403)
    return Response({"visits": [{"id": str(v.id), "day": v.day.isoformat(), "order": v.order, "status": v.status,
                                 "validated": v.validated, "pdv": v.pdv.name, "pdv_id": str(v.pdv_id),
                                 "latitude": v.pdv.latitude, "longitude": v.pdv.longitude} for v in visits]})


# ---- dashboard ------------------------------------------------------------------------------------------------

@api_view(["GET"])
def dashboard_stats(request):
    """All dashboard indicators in one call (same keys as the original dashboard endpoints)."""
    now = timezone.now()
    month_start = now.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    last_month_start = (month_start - timedelta(days=1)).replace(day=1)
    w = scope_wilaya(request.user)
    pdvs = PointOfSale.objects.filter(wilaya=w) if w else PointOfSale.objects.all()
    visits = Visit.objects.filter(pdv__in=pdvs, validated=True)
    agents = User.objects.filter(profile__role=AGENT, **({"profile__wilaya": w} if w else {}))
    done = visits.filter(status=Visit.DONE)
    cur, prev = done.filter(visit_time__gte=month_start), done.filter(visit_time__gte=last_month_start, visit_time__lt=month_start)
    total_pdv = pdvs.count()
    visited_cur = cur.values("pdv").distinct().count()
    visited_prev = prev.values("pdv").distinct().count()

    months = []
    d = month_start
    for _ in range(6):
        months.append(d)
        d = (d - timedelta(days=1)).replace(day=1)
    realized = []
    for m in reversed(months):
        nxt = (m + timedelta(days=32)).replace(day=1)
        realized.append({"year": m.year, "month": m.month,
                         "realized_visits": done.filter(visit_time__gte=m, visit_time__lt=nxt).count(),
                         "goal_visits": visits.filter(day__gte=m.date(), day__lt=nxt.date()).count()})
    week = []
    for i in range(6, -1, -1):
        day = (now - timedelta(days=i)).date()
        week.append({"date": day.isoformat(), "day": day.strftime("%a"), "count": done.filter(visit_time__date=day).count()})
    zone_stats = [{"zone": z.name, "pdv_count": z.pdv_count, "agent": z.agent.get_full_name() if z.agent else None,
                   "workload_minutes": z.properties.get("workload_minutes")}
                  for z in (Zone.objects.filter(wilaya=w) if w else Zone.objects.all()).annotate(pdv_count=Count("pdvs")).select_related("agent")]
    return Response({
        "commerciaux_actifs": {"total": agents.count(),
                               "actifs_current_month": cur.values("agent").distinct().count(),
                               "actifs_last_month": prev.values("agent").distinct().count()},
        "pdv_visited": {"visited_current_month": visited_cur, "visited_last_month": visited_prev},
        "visited_pdv": {"total_pdv": total_pdv, "visited_pdv_current_month": visited_cur,
                        "visited_pdv_last_month": visited_prev,
                        "percentage_visited_current_month": round(100 * visited_cur / total_pdv, 1) if total_pdv else 0},
        "average_visit_duration": {"average_duration_current_month": round(cur.aggregate(a=Avg("duration"))["a"] or 0, 1),
                                   "average_duration_last_month": round(prev.aggregate(a=Avg("duration"))["a"] or 0, 1)},
        "visits_realized_vs_goal": realized,
        "last_week_visits": {
            "per_day": week,
            "visits": [{"id": str(v.id), "agent_email": v.agent.email, "agent": v.agent.get_full_name(),
                        "visit_time": v.visit_time.isoformat(), "pdv": v.pdv.name,
                        "commune_name": f"{v.pdv.name} · {v.pdv.commune.name}" if v.pdv.commune else v.pdv.name,
                        "duration": v.duration}
                       for v in done.filter(visit_time__gte=now - timedelta(days=7))
                       .select_related("agent", "pdv__commune").order_by("-visit_time")[:10]],
        },
        "zone_stats": zone_stats,
        "zones_count": len(zone_stats),
        "next_deadline": visits.filter(status=Visit.PLANNED, deadline__gte=now.date()).order_by("deadline")
                         .values_list("deadline", flat=True).first(),
    })


@api_view(["GET"])
def coordinates(request):
    """Last known position of each agent in scope."""
    w = scope_wilaya(request.user)
    agents = User.objects.filter(profile__role=AGENT, **({"profile__wilaya": w} if w else {}))
    now = timezone.now()
    out = []
    for a in agents.select_related("profile"):
        c = a.positions.order_by("-created_at").first()
        if not c:
            continue
        zone = a.zones.first()
        nxt = Visit.objects.filter(agent=a, status=Visit.PLANNED, validated=True, day__gte=now.date()).select_related("pdv").first()
        age = (now - c.created_at).total_seconds() / 60
        out.append({"user": a.id, "name": a.get_full_name(), "latitude": c.latitude, "longitude": c.longitude,
                    "created_at": c.created_at.isoformat(), "zone": zone.name if zone else None,
                    "status": "active" if age <= 60 else "break" if age <= 240 else "offline",
                    "task": f"Visite : {nxt.pdv.name}" if nxt else None})
    recent = (Visit.objects.filter(status=Visit.DONE, agent__in=agents).select_related("agent", "pdv")
              .order_by("-visit_time")[:8])
    activities = [{"id": str(v.id), "agent": v.agent.get_full_name(), "pdv": v.pdv.name, "time": v.visit_time.isoformat()}
                  for v in recent]
    return Response({"coordinates": out, "activities": activities})


@api_view(["POST"])
def update_coordinates(request):
    try:
        lat, lon = float(request.data.get("latitude")), float(request.data.get("longitude"))
    except (TypeError, ValueError):
        return err("Latitude et longitude requises")
    Coordinates.objects.create(user=request.user, latitude=lat, longitude=lon)
    return Response({"message": "Position mise à jour"})


@api_view(["GET"])
@permission_classes([AllowAny])
def health(request):
    return Response({"status": "ok"})

