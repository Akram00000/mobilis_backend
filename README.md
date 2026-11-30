# Mobilis Smart Zoning

Backend of a sales-territory optimisation platform built with the mobile operator Mobilis. It partitions a wilaya's points of sale into contiguous zones with balanced workloads and plans field agents' daily visits.

## Demo

Run K-Means zoning, workload balancing and route planning on generated points of sale.

[Open the case study and interactive demo](https://portfolio-main-akram00000s-projects.vercel.app/work/mobilis-zoning)

## Key concepts

- **Geographic clustering:** K-Means on coordinates (Haversine distance) seeds compact zones.
- **Workload balancing:** a deterministic transfer loop moves boundary points between neighbouring zones until workloads are even.
- **Route planning:** A* and nearest-neighbour heuristics order each zone's visits.
- **Real-time operations:** live agent tracking over WebSockets, with GeoJSON outputs for the web dashboard and the Flutter app.

## Tech stack

Python · Django · PostgreSQL · WebSockets · scikit-learn · GeoJSON · React (dashboard) · Flutter (mobile)
