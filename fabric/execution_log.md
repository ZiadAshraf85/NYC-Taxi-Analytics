# Microsoft Fabric Execution Log

## Record scope

This log records execution information reported by the project owner. It is a documentation record, not a Fabric audit log. The owner reports the work below was performed in Microsoft Fabric using Spark notebooks. Codex did not execute the notebooks, query the Fabric tenant, or independently inspect their runtime output.

- Workspace: NYC-Taxi-Analytics
- Lakehouse: NYC_Taxi_Lakehouse
- Current trip scope: 2017–2018
- Documentation synchronization date: 2026-12-22
- Actual Fabric execution dates: Not supplied

## Owner-reported execution

| Work | Reported execution | Reported output or evidence | Local documentation |
|---|---|---|---|
| Data profiling, Phase 3 Tasks 15–23 | Executed in Fabric against the Bronze trip and Taxi Zones files. | Schema, null, duplicate, distinct-value, key-coverage, and unusual-value findings were reported. | docs/data_profiling.md |
| Data cleaning, Phase 4 Tasks 24–38 | Executed in Fabric. | Silver was written from df_in_scope and read back; 19,822,790 rows reported. Quarantine count reported as 18,174. | docs/data_cleaning.md |
| EDA, Phase 5 Tasks 39–51 | Executed in Fabric using the cleaned Silver trip output; Taxi Zones read from Bronze for location analysis. | Monthly, weekday, hourly, trip-characteristic, location, outlier, correlation, and before/after results were reported. | docs/temporal_analysis.md; docs/trip_characteristics_analysis.md; docs/operational_location_analysis.md; docs/outlier_analysis.md; docs/correlation_analysis.md; docs/before_after_cleaning_analysis.md |

Reported input paths:

- Files/bronze/taxi_trips/2017_taxi_trips.csv
- Files/bronze/taxi_trips/2018_taxi_trips.csv
- Files/bronze/reference/taxi_zones.csv

Reported output paths:

- Files/silver/taxi_trips
- Files/silver/quarantine

The owner reports that Silver and Quarantine outputs were read back successfully. The user did not supply execution timestamps, notebook export files, cell-level outputs, schema snapshots, or a complete row-level disposition ledger. Taxi Zones persistence in Silver is unconfirmed.

## Reported quality and count notes

- Combined original Bronze trip rows: 20,547,970.
- Final Silver trips: 19,822,790.
- Final Quarantine rows: 18,174.
- Financial records corrected using the reported rule: 759.
- Unresolved negative-financial records quarantined: 4.
- Exact duplicate extra rows reported as remaining: 751.
- Latest reported Silver checks: zero invalid passenger counts, reversed timestamps, trips longer than 24 hours, remaining negative financial values in checked fields, checked NULL values, and rows with both zero trip distance and zero fare.
- Unknown pickup IDs (16,333) and drop-off IDs (38,048) were reportedly retained with status fields.

Detailed counts and limitations are recorded in docs/data_cleaning.md and docs/before_after_cleaning_analysis.md. User-confirmed values are not represented as independently tenant-verified.

| Business KPIs, Phase 6 Tasks 52–66 | Executed in Fabric using PySpark; five Spark SQL queries were also run through spark.sql(). | KPI results include trip, fare, total-amount, time, location, route, and area/hour measures. The five SQL outputs were reportedly validated against corresponding PySpark outputs. | docs/business_kpis.md |
## Work not performed by Codex during this documentation update

- No Fabric tenant connection or query.
- No notebook execution and no pipeline rerun.
- No write, overwrite, move, rename, or delete operation against Bronze, Silver, Quarantine, or the original local dataset.
- No cleaning, transformation, or new analysis of trip data.
- No creation of a local executed-notebook export, Power BI report, or dashboard claim.

Local notebooks are zero-byte placeholders. This does not contradict the owner’s report that Fabric notebooks were executed; the local files do not contain those notebooks or their outputs.

## Outstanding reconciliation items

The supporting reports identify these differences for later review: VendorID type descriptions differ by pipeline stage; Task 44 and Task 49 report different duration Q3 values; the original out-of-scope pickup-year count is 624 while a later stage reports 81; prior Quarantine reason counts sum to 18,099 while the earlier union was reported as 18,093; and Silver plus Quarantine is 707,006 below original Bronze. These discrepancies are documented without inferring an undocumented transformation or data-loss cause.