# NYC Taxi Analytics — Semantic Model Documentation

**Status:** Owner-reported design documented locally; not verified against the Fabric tenant.  
**Workspace:** NYC-Taxi-Analytics  
**Lakehouse:** NYC_Taxi_Lakehouse  
**Analysis period:** 2017–2018

## Semantic model identity and storage mode

The owner brief gives the name NYC_Taxi_Semantic_Mode. This name is unverified and may be incomplete or misspelled; do not use it to target an asset until the exact Fabric item is confirmed. The workspace contents, model item ID, owner, permissions, and storage mode (including Direct Lake) could not be inspected in this chat.

## Owner-reported tables and grain

| Table | Reported purpose and size | Reported columns |
|---|---|---|
| fact_trips | Trip fact; approximately 19.8M rows | PickupDateKey, DropoffDateKey, PickupLocationKey, DropoffLocationKey, lpep_pickup_datetime, lpep_dropoff_datetime, VendorID, RatecodeID, passenger_count, trip_distance, fare_amount, extra, mta_tax, tip_amount, tolls_amount, improvement_surcharge, total_amount, payment_type, trip_type, store_and_fwd_flag, PU_Location_Status, DO_Location_Status |
| dim_date | Date dimension; 731 rows | DateKey, FullDate, Year, Quarter, Month, Monthoame, WeekOfYear, Day, Dayoame, DayOfWeek, IsWeekend |
| dim_location | Location dimension; 265 rows | LocationKey, LocationID, Borough, Zone, ServiceZone |

The names, row counts, types, uniqueness, and completeness above are user-supplied. The row grain of fact_trips and uniqueness of dimension keys have not been independently checked. The 731 date rows are distinct from the 730 active trip dates reported for KPI calculations.

## Owner-reported relationships

| Fact key | Dimension key | Cardinality | Active | Direction |
|---|---|---|---|---|
| fact_trips[PickupDateKey] | dim_date[DateKey] | Many-to-one | Yes | Single |
| fact_trips[DropoffDateKey] | dim_date[DateKey] | Many-to-one | oo | Single |
| fact_trips[PickupLocationKey] | dim_location[LocationKey] | Many-to-one | Yes | Single |
| fact_trips[DropoffLocationKey] | dim_location[LocationKey] | Many-to-one | oo | Single |

These relationships were not changed. Do not recreate or modify them without inspecting the live model and identifying a concrete defect.

## Measure inventory

No local semantic-model metadata, TMDL/BIM model file, or DAX measure export was found in the project. A report-only PBIP/PBIR project has since been generated under powerbi/report; it does not include a model. Existing remote measures therefore remain unknown. Draft measures and definitions are in docs/dax_measures.md; they are not evidence that measures exist in Fabric.

## Verification required before report authoring

1. Confirm the actual semantic model item name/ID in the NYC-Taxi-Analytics workspace and whether it is a Lakehouse semantic model.
2. Confirm Direct Lake or other storage mode and any limitations on calculated columns, calculation groups, or model edits.
3. Inspect exact table/column names and data types, including the type and values of IsWeekend.
4. Confirm fact grain, key uniqueness, relationship activation/direction, blank/unknown members, and row-level security.
5. Inventory existing measures and display folders; avoid duplicates and preserve existing definitions.
6. Test pickup and drop-off role behavior using USERELATIONSHIP without changing relationships.
7. Reconcile proposed measures to the known totals in docs/dax_measures.md and record filter context and date denominator.
