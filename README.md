# Mobilis Smart Zoning

Sales-territory optimisation for Mobilis field teams. The platform divides a wilaya's points of sale (PDV) into contiguous zones with balanced workloads, assigns one sales agent (CVI) per zone, plans each agent's visits with optimised daily routes, and follows the activity on a dashboard and a live map.

| Folder | What it is |
| --- | --- |
| `backend/` | Django REST API with the zoning engine (`zoning/engine.py`), JWT auth with roles, planning, tests and an Algiers demo dataset |
| `frontend/` | React + Tailwind dashboard (Leaflet map, Chart.js) used by administrators, wilaya managers and agents |

## How the zoning works

1. **Initial partition:** K-Means on the coordinates gives compact starting zones.
2. **Workload balancing:** each zone's workload combines the number of points and the travel distance of a tour through them (weights depend on the balance mode: points, distance or balanced). Boundary points are transferred along a zone-adjacency graph from overloaded to underloaded zones, with forced and emergency transfers when the search stagnates.
3. **Connectivity and density checks:** transfers are rejected when they would split a zone; the distance between two points is penalised by the number of other zones' points lying between them.
4. **Boundaries:** non-overlapping zone polygons are built around the points, with corridors that keep each zone in one piece.
5. **Planning:** for an agent and a deadline, the zone's points are ordered with a nearest-neighbour tour improved by 2-opt, then cut into working days (7 h, 15 min per visit, travel at the chosen speed; Fridays off).

On the Algiers demo (1,067 points, 12 zones) zones hold 78 to 91 points and generation takes about 20 seconds; the connectivity check was vectorised with NumPy, which made the engine about six times faster without changing its results.

## Run it

```bash
docker build -t mobilis . && docker run -p 7860:7860 -e DJANGO_SECRET_KEY=change-me mobilis
```

Or without Docker (Python 3.10+, Node 18+):

```bash
cd backend
python -m venv .venv && . .venv/bin/activate && pip install -r requirements.txt
python manage.py migrate && python manage.py seed_demo      # loads Algiers and runs the engine once
python manage.py runserver                                  # http://localhost:8000

cd frontend && npm install && npm run dev                   # http://localhost:5173, API proxied to :8000
```

Demo accounts (password `Demo1234`): `admin@mobilis.demo`, `manager@mobilis.demo` (wilaya of Algiers), `agent1@mobilis.demo` … `agent12@mobilis.demo`. Commune boundaries are real (geoBoundaries ADM3); points of sale, people and visits are fictional.

## Features

- **Zone generation:** from the wilaya's points of sale or an uploaded CSV (`name, latitude, longitude`), with 2 to 40 zones and three balance modes.
- **Map:** zones with their workload, points of sale (clustered) and the agents' last known positions.
- **Zones and agents:** zone list and detail (coverage over 30 days, density, workload, route distance), agent assignment, agent list with monthly visits against plan.
- **Planning:** generate a visit plan for an agent before a deadline, review it, validate it to send it to the agent.
- **Dashboard:** active agents, visited points of sale, coverage, average visit time, visits realised against plan per month, recent visits.
- **Roles:** administrators see every wilaya; managers only theirs; agents only their own zone.

The routes, prospection, reports and settings pages are still interface prototypes with sample data.

## API

`POST /api/login/` · `GET /api/GetPdv/` · `GET /api/GetGeojson/` · `POST /api/GenerateZones/` · `GET /api/zones/` · `POST /api/assign_zone_manager/` · `POST /api/MakePlanning/` · `POST /api/ValidatePlanning/` · `GET /api/dashboardstats/` · `GET /api/GetCoordinates/` (see `backend/zoning/urls.py` for the full list).

## Tests

```bash
cd backend && pytest
```

## Tech stack

Python · Django · Django REST Framework · Simple JWT · pandas · scikit-learn · GeoPandas · Shapely · NetworkX · React · Tailwind CSS · Leaflet · Chart.js · Vite · Docker
