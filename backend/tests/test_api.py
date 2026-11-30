import io
import random
from datetime import date, timedelta

import numpy as np
import pytest
from django.contrib.auth import get_user_model
from rest_framework.test import APIClient

from zoning import engine
from zoning.models import ADMIN, AGENT, MANAGER, PointOfSale, Profile, Visit, Wilaya, Zone

pytestmark = pytest.mark.django_db
PW = "Demo1234"


@pytest.fixture()
def world():
    rng = random.Random(1)
    w = Wilaya.objects.create(code="16", name="Alger")
    other = Wilaya.objects.create(code="31", name="Oran")
    # Three clusters of points so balanced zones are easy to check.
    for cx, cy in [(36.75, 3.05), (36.72, 3.15), (36.70, 2.95)]:
        for i in range(25):
            PointOfSale.objects.create(name=f"PDV {cx}-{i}", latitude=cx + rng.uniform(-0.01, 0.01),
                                       longitude=cy + rng.uniform(-0.01, 0.01), wilaya=w)
    PointOfSale.objects.create(name="Oran PDV", latitude=35.7, longitude=-0.6, wilaya=other)
    U = get_user_model()

    def make(email, role, wilaya=None):
        u = U.objects.create_user(username=email, email=email, password=PW, first_name=email.split("@")[0])
        Profile.objects.create(user=u, role=role, wilaya=wilaya)
        return u

    return {"w": w, "other": other, "admin": make("admin@t.dz", ADMIN), "manager": make("manager@t.dz", MANAGER, w),
            "agent": make("agent@t.dz", AGENT, w), "oran_manager": make("oran@t.dz", MANAGER, other)}


def client_for(email):
    c = APIClient()
    r = c.post("/api/login/", {"email": email, "password": PW}, format="json")
    assert r.status_code == 200, r.content
    c.credentials(HTTP_AUTHORIZATION=f"Bearer {r.json()['tokens']['access']}")
    return c


def test_login_token_claims(world):
    r = APIClient().post("/api/login/", {"email": "manager@t.dz", "password": PW}, format="json")
    assert r.json()["user"]["role"] == MANAGER and r.json()["user"]["wilaya"] == "Alger"
    assert APIClient().post("/api/login/", {"email": "manager@t.dz", "password": "nope"}, format="json").status_code == 401
    assert APIClient().get("/api/GetPdv/").status_code == 401


def test_scoping(world):
    assert len(client_for("manager@t.dz").get("/api/GetPdv/").json()["pdvs"]) == 75
    assert len(client_for("admin@t.dz").get("/api/GetPdv/").json()["pdvs"]) == 76
    assert len(client_for("oran@t.dz").get("/api/GetPdv/").json()["pdvs"]) == 1
    names = [w["name"] for w in client_for("manager@t.dz").get("/api/GetWilayas/").json()["wilayas"]]
    assert names == ["Alger"]


def test_generate_zones_assign_and_plan(world):
    m = client_for("manager@t.dz")
    r = m.post("/api/GenerateZones/", {"number_of_zones": 3, "balance_type": "balanced"})
    assert r.status_code == 200, r.content
    body = r.json()
    assert body["zones_created"] == 3 and len(body["geojson"]["features"]) == 3
    assert PointOfSale.objects.filter(wilaya=world["w"], zone__isnull=True).count() == 0
    geo = m.get("/api/GetGeojson/").json()["geojson"]
    assert set(geo) == {"Alger"} and geo["Alger"]["features"]

    zone = Zone.objects.filter(wilaya=world["w"]).first()
    assert m.post("/api/assign_zone_manager/", {"zone_id": str(zone.id), "user_id": world["agent"].id},
                  format="json").status_code == 200
    plan = m.post("/api/MakePlanning/", {"cvi": world["agent"].id, "deadline": (date.today() + timedelta(days=10)).isoformat()},
                  format="json").json()
    assert plan["number_of_points"] == zone.pdvs.count() and plan["visits_number"] == plan["number_of_points"]
    assert sum(len(d) for d in plan["visits"]) == plan["visits_number"]
    assert Visit.objects.filter(agent=world["agent"], validated=False).count() == plan["visits_number"]
    assert m.post("/api/ValidatePlanning/", {"cvi": world["agent"].id}, format="json").json()["validated"] == plan["visits_number"]

    # The agent records a visit; the dashboard counts it.
    a = client_for("agent@t.dz")
    pdv = zone.pdvs.first()
    assert a.post("/api/VisitPdv/", {"pdv": str(pdv.id)}).status_code == 200
    stats = m.get("/api/dashboardstats/").json()
    assert stats["visited_pdv"]["visited_pdv_current_month"] == 1 and stats["zones_count"] == 3
    # An agent only sees the points of sale of its own zone.
    assert len(a.get("/api/GetPdv/").json()["pdvs"]) == zone.pdvs.count()


def test_permissions(world):
    a = client_for("agent@t.dz")
    assert a.post("/api/GenerateZones/", {"number_of_zones": 3}).status_code == 403
    assert a.post("/api/signup/", {"email": "x@t.dz", "password": "abcdefgh1"}, format="json").status_code == 403
    m = client_for("manager@t.dz")
    r = m.post("/api/signup/", {"email": "new@t.dz", "password": "abcdefgh1", "role": AGENT}, format="json")
    assert r.status_code == 201 and r.json()["user"]["wilaya"] == "Alger"
    assert m.post("/api/signup/", {"email": "boss@t.dz", "password": "abcdefgh1", "role": ADMIN}, format="json").status_code == 403


def test_csv_import(world):
    csv = "name,latitude,longitude\n" + "\n".join(f"P{i},{36.7 + i * 0.001},{3.0 + (i % 7) * 0.002}" for i in range(40))
    f = io.BytesIO(csv.encode())
    f.name = "pdv.csv"
    r = client_for("admin@t.dz").post("/api/GenerateZones/", {"number_of_zones": 2, "wilaya_id": str(world["w"].id),
                                                               "csv_file": f}, format="multipart")
    assert r.status_code == 200, r.content
    assert PointOfSale.objects.filter(wilaya=world["w"]).count() == 40


def test_vectorised_intermediate_matches_loop():
    """The NumPy rewrite of find_intermediate_points counts exactly like the original loop."""
    rng = np.random.default_rng(0)
    pts = rng.uniform([36.6, 2.9], [36.8, 3.2], size=(400, 2))

    def loop(pt1, pt2, points, max_d):
        (lat1, lon1), (lat2, lon2) = pt1, pt2
        lat_pad = max_d / 111.0
        lon_pad = max_d / (111.0 * np.cos(np.radians((lat1 + lat2) / 2)))
        L = np.sqrt((lat2 - lat1) ** 2 + (lon2 - lon1) ** 2)
        u = ((lat2 - lat1) / L, (lon2 - lon1) / L)
        n = 0
        for lat, lon in points:
            if not (min(lat1, lat2) - lat_pad <= lat <= max(lat1, lat2) + lat_pad and
                    min(lon1, lon2) - lon_pad <= lon <= max(lon1, lon2) + lon_pad):
                continue
            p = (lat - lat1) * u[0] + (lon - lon1) * u[1]
            if 0 < p < L and engine.haversine_distance(lat, lon, lat1 + p * u[0], lon1 + p * u[1]) < max_d:
                n += 1
        return n

    for _ in range(50):
        a, b = tuple(rng.uniform([36.6, 2.9], [36.8, 3.2])), tuple(rng.uniform([36.6, 2.9], [36.8, 3.2]))
        d = float(rng.uniform(0.2, 2.0))
        assert engine.find_intermediate_points(a, b, {0: pts.tolist()}, d) == loop(a, b, pts, d)
