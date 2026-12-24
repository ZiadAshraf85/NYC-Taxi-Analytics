# Data Sources

## Scope and provenance

The current trip-analysis scope is **2017-2018**. The 2019 and 2020 trip files are deferred and are not recorded as uploaded. The original download publisher and source URL for the files in the local project dataset have not been confirmed. Therefore, each dataset below lists **Source publisher: Pending verification** and **Source URL: Pending verification**.

Record and column counts below are the verified profiling results supplied for this project. They were documented here without rereading or recounting the trip-file records.

## Current dataset inventory

| Dataset | File | Format | Records | Columns | Current role |
|---|---|---:|---:|---:|---|
| 2017 Taxi Trips | 2017_taxi_trips.csv | CSV | 11,740,667 | 18 | Historical trip records for the 2017 part of the current analysis scope |
| 2018 Taxi Trips | 2018_taxi_trips.csv | CSV | 8,807,303 | 18 | Historical trip records for the 2018 part of the current analysis scope |
| Taxi Zones | taxi_zones.csv | CSV | 265 | 4 | Reference data for interpreting taxi-zone location identifiers |

## 2017 Taxi Trips

- **Dataset description:** Year-specific taxi trip records with fields for vendor, pickup and drop-off times and locations, trip measures, fare-related amounts, payment type, and trip type.
- **Purpose:** Support historical trip analysis for 2017 within the current 2017-2018 scope.
- **Local source path:** D:/data camp/data analysis/project/taxi_trip_data/taxi_trips/2017_taxi_trips.csv
- **Local inventory size:** 1,155,684,086 bytes.
- **Current Fabric location:** NYC-Taxi-Analytics workspace / NYC_Taxi_Lakehouse / Files/bronze/taxi_trips/2017_taxi_trips.csv, as reported by the user; not independently tenant-verified.
- **Upload status:** User-reported organized in the Bronze path. Contents and checksums have not been independently verified.
- **Source publisher:** Pending verification.
- **Source URL:** Pending verification.

## 2018 Taxi Trips

- **Dataset description:** Year-specific taxi trip records with the same supplied 18-column schema as the 2017 file.
- **Purpose:** Support historical trip analysis for 2018 within the current 2017-2018 scope.
- **Local source path:** D:/data camp/data analysis/project/taxi_trip_data/taxi_trips/2018_taxi_trips.csv
- **Local inventory size:** 866,784,284 bytes.
- **Current Fabric location:** NYC-Taxi-Analytics workspace / NYC_Taxi_Lakehouse / Files/bronze/taxi_trips/2018_taxi_trips.csv, as reported by the user; not independently tenant-verified.
- **Upload status:** User-reported organized in the Bronze path. Contents and checksums have not been independently verified.
- **Source publisher:** Pending verification.
- **Source URL:** Pending verification.

## Taxi Zones

- **Dataset description:** A 265-record reference file with the supplied fields LocationID, Borough, Zone, and service_zone. The exact local file lineage and the service_zone definition are not confirmed.
- **Purpose:** Provide geographic labels for taxi-zone identifiers used in trip records. NYC TLC describes the lookup table as supporting identification of the pickup and drop-off neighborhood; that reference does not establish the provenance of this local file.
- **Local source path:** D:/data camp/data analysis/project/taxi_trip_data/taxi_zones.csv
- **Local inventory size:** 12,322 bytes.
- **Current analysis period:** Reference data for the 2017-2018 trip scope; no separate date coverage is specified.
- **Current Fabric location:** NYC-Taxi-Analytics workspace / NYC_Taxi_Lakehouse / Files/bronze/reference/taxi_zones.csv, as reported by the user; not independently tenant-verified.
- **Upload status:** User-reported organized in the Bronze reference path; contents and checksum have not been independently verified.
- **Source publisher:** Pending verification.
- **Source URL:** Pending verification.

## Upload and verification notes

The latest user report places the three active raw CSVs under Files/bronze/taxi_trips and Files/bronze/reference. No authenticated Fabric connection was available for independent tenant verification. No checksum validation or full-content verification is claimed.

The local inventory also lists 2019 and 2020 trip files, but they are deferred and are not part of the current analysis scope or reported Lakehouse uploads. The local originals remain at the sibling source folder and were not modified by this documentation work.

## References for interpretation

- [NYC TLC Trip Record User Guide - Taxi Zone Maps and Lookup Tables](https://www.nyc.gov/assets/tlc/downloads/pdf/trip_record_user_guide.pdf#page=6)
- [NYC Open Data - Taxi Zones](https://data.cityofnewyork.us/Transportation/NYC-Taxi-Zones/8meu-9t5y)

These references explain taxi-zone concepts; they are not asserted as the original download URLs for the local files.
