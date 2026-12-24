# Microsoft Fabric workspace notes

## Environment

- Workspace name: NYC-Taxi-Analytics
- Workspace type: Fabric Trial
- Capacity region: North Europe
- Capacity SKU: FTL64
- Lakehouse: NYC_Taxi_Lakehouse

Workspace identifiers and tenant-specific details are intentionally omitted from this public repository. These environment details and execution records are project-owner supplied; this repository does not query a live Fabric tenant.

## Reported Lakehouse files and outputs

| Dataset or output | Lakehouse path | Reported count |
|---|---|---:|
| 2017 Taxi Trips (Bronze) | Files/bronze/taxi_trips/2017_taxi_trips.csv | 11,740,667 rows; 18 columns |
| 2018 Taxi Trips (Bronze) | Files/bronze/taxi_trips/2018_taxi_trips.csv | 8,807,303 rows; 18 columns |
| Taxi Zones (Bronze reference) | Files/bronze/reference/taxi_zones.csv | 265 rows; 4 columns |
| Cleaned in-scope trips (Silver) | Files/silver/taxi_trips | 19,822,790 rows |
| Quarantined records | Files/silver/quarantine | 18,174 rows |

The project owner reports that the Bronze CSVs remain raw inputs, Silver and Quarantine outputs were written, and read-back checks succeeded. Taxi Zones was read from Bronze for location analysis; persistence in Silver has not been confirmed.

## Scope and execution status

- Current analysis period: 2017–2018.
- 2019 and 2020 are deferred.
- The owner reports that profiling, cleaning, EDA, and Phase 6 KPI tasks were executed in Fabric.
- Detailed results and limitations are documented under `docs/` and in `execution_log.md`.

## Verification boundaries

This repository does not include credentials or connect to the Fabric tenant. Execution details, counts, and paths are owner-reported project records, not independently verified live tenant state. The original local dataset must remain unchanged.
