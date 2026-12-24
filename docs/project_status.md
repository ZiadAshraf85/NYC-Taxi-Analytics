# Project status

**Documentation synchronization:** 2026-12-22  
**Project root:** D:\data camp\data analysis\project
yc-taxi-analytics  
**Approved trip-analysis scope:** 2017–2018

## Overall progress

- **Official tasks:** 100 across 9 phases.
- **Recorded complete:** 62/100.
- **Remaining:** 38.
- **Completed task numbers:** 1–2 and 7–66.
- **Still unchecked:** 3–6 and 67–100.

Tasks 7–66 are recorded with the status **Completed in Microsoft Fabric – Documentation verified locally** based on the project owner’s report and local documentation review. This is not a claim that Codex queried the Fabric tenant. Tasks 1–2 are documented locally and do not represent Fabric execution. The checkboxes and official names remain in docs/project_checklist.md and docs/task_tracker.md.

## Phase progress

| Phase | Name | Tasks | Complete | Status |
|---:|---|---:|---:|---|
| 1 | Business Understanding | 6 | 2 | In progress; Tasks 3–6 remain incomplete |
| 2 | Data Acquisition (Microsoft Fabric) | 8 | 8 | Completed in Microsoft Fabric – Documentation verified locally |
| 3 | Data Understanding | 9 | 9 | Completed in Microsoft Fabric – Documentation verified locally |
| 4 | Data Cleaning | 15 | 15 | Completed in Microsoft Fabric – Documentation verified locally |
| 5 | Exploratory Data Analysis (EDA) | 13 | 13 | Completed in Microsoft Fabric – Documentation verified locally |
| 6 | Business KPIs (SQL & Business Analysis) | 15 | 15 | Completed in Microsoft Fabric – Documentation verified locally |
| 7 | Data Modeling & Power BI | 15 | 0 | Not started |
| 8 | Business Insights & Recommendations | 8 | 0 | Not started |
| 9 | Quality Assurance & Documentation | 11 | 0 | Not started |
| **Total** |  | **100** | **47** | **53 remaining** |

## Current Fabric record

The project owner reports this Fabric environment:

- Workspace: NYC-Taxi-Analytics (ID 4d43747a-35e6-40c1-b51a-c6314c1209ab)
- Type: Fabric Trial; capacity region North Europe; SKU FTL64
- Lakehouse: NYC_Taxi_Lakehouse

Reported Bronze paths:

- Files/bronze/taxi_trips/2017_taxi_trips.csv — 11,740,667 source rows, 18 columns.
- Files/bronze/taxi_trips/2018_taxi_trips.csv — 8,807,303 source rows, 18 columns.
- Files/bronze/reference/taxi_zones.csv — 265 rows, 4 columns.

Reported output paths and counts:

- Silver trips: Files/silver/taxi_trips — 19,822,790 rows.
- Quarantine: Files/silver/quarantine — 18,174 rows.

The owner reports the output datasets were read back successfully. Taxi Zones was read from Bronze and used for location analysis; it is not confirmed as persisted in Silver. The current project scope is 2017–2018. The 2019 and 2020 years remain deferred.

## Completed documentation and reported findings

- Phase 3 Tasks 15–23: docs/data_profiling.md.
- Phase 4 Tasks 24–38: docs/data_cleaning.md.
- Phase 5 Tasks 39–42: docs/temporal_analysis.md.
- Phase 5 Tasks 43–47: docs/trip_characteristics_analysis.md.
- Phase 5 Task 48: docs/operational_location_analysis.md.
- Phase 5 Task 49: docs/outlier_analysis.md.
- Phase 5 Task 50: docs/correlation_analysis.md.
- Phase 5 Task 51: docs/before_after_cleaning_analysis.md.
- Phase 6 Business KPIs, Tasks 52–66: [business_kpis.md](business_kpis.md). Five Spark SQL queries and their owner-reported validation are documented there.
- Fabric-reported execution record: fabric/execution_log.md.

Phase 6 findings include 19,822,790 Silver trip rows, 27,154.51 average trips per active day, a 190,081.55 estimated seven-day trip count, $12.22 average base fare, and $290,003,286.70 in reported total trip amount. Saturday led the supplied weekday trip and amount totals; Brooklyn led borough total amount; 18:00 led hourly total amount. These are historical recorded-trip measures, not live demand or profit.

The owner reports 759 financial records corrected, four unresolved financial records quarantined, and 751 exact duplicate extra rows remaining in Silver. Latest reported validation found zero invalid passenger counts, reversed timestamps, trips over 24 hours, remaining negatives in checked financial columns, checked NULLs, and zero-distance/zero-fare records. Unknown pickup and drop-off location IDs were retained with reported status fields.

EDA results include Saturday as the busiest weekday and Monday as the quietest; 18:00 as the busiest hour and 05:00 as the quietest; 70.26% of trips at three miles or less; credit card as 53.51% of the reported payment types; and East Harlem North as the top listed pickup and drop-off zone. These findings describe the supplied historical completed trips and do not measure unmet or live demand.

## Known limitations and unresolved differences

1. **VendorID schema:** Phase 3 profiling records Integer for both years; a later cleaning observation says 2018 was String before cleaning. The exact read-stage and any cast are not available locally.
2. **Duration Q3:** Task 44 reports 17.33 minutes; Task 49 reports 17.15 minutes. The population or percentile-method difference is not supplied.
3. **Out-of-scope rows by stage:** The original pickup-year distribution reports 624 rows outside 2017–2018; a later df_all2 stage reports 81 out-of-scope rows. The 543-row stage difference is not assigned to a specific operation.
4. **Quarantine overlap:** Earlier reason counts sum to 18,099, while the reported union was 18,093. Overlap may account for the six-row difference; a row-level union is unavailable.
5. **Disposition reconciliation:** Original Bronze has 20,547,970 rows. Reported Silver plus Quarantine totals 19,840,964, a difference of 707,006. No complete row-level disposition ledger was supplied. This is an unresolved reconciliation item, not proof of data loss.
6. **Duplicates:** 751 exact duplicate extra rows are reported as remaining in Silver.
7. **Execution evidence:** The local project does not contain populated exports of the Fabric notebooks or their outputs. Codex did not query Fabric or execute the reported work.
8. **Additional metadata:** Currency conventions, timestamp timezone conventions, Taxi Zones service_zone definitions, and the precise cleaning code are not confirmed in the local project.
9. **Phase 6 reconciliation:** Displayed monthly, weekday, borough, and hourly amount groups each sum to $290,003,286.69, one cent below the Task 55 total of $290,003,286.70. Task 65 reports 16,332 Unknown pickup rows versus 16,333 unknown pickup-zone rows in the prior Phase 4 report; the mapping difference is unresolved. See docs/business_kpis.md.

## Local artifact boundaries

The owner reports that profiling, cleaning, read-back validation, EDA Tasks 39–51, and Phase 6 KPI Tasks 52–66 were executed in Microsoft Fabric. The five Task 66 Spark SQL queries were reportedly validated against corresponding PySpark results. The two local notebook files are zero-byte placeholders with no cells or saved outputs. The local powerbi folder contains a generated PBIP/PBIR report source with five pages and 22 data visuals. No local semantic-model definition is included, and the remote model identity remains unverified. Local design and validation notes were prepared in docs/power_bi_dashboard_design.md, docs/dax_measures.md, docs/semantic_model_documentation.md, and docs/dashboard_validation.md. No local notebook or report execution is represented; the PBIP/PBIR source has not been connected, rendered, or published in this environment.

## Next incomplete work

Phase 1 Tasks 3–6 remain incomplete. Phase 6 Business KPIs (Tasks 52–66) are recorded complete from the owner-reported Fabric work. Phase 7 Tasks 67–81, Phase 8 Tasks 82–89, and Phase 9 Tasks 90–100 remain not started.