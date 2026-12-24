# Data Understanding and Profiling — Phase 3 (Tasks 15–23)

## Objective

Document the reported Phase 3 understanding of the 2017 and 2018 trip schemas and the Taxi Zones reference, including field meanings, counts, missingness, duplicates, distinct values, lookup coverage, and candidate anomalies. This phase describes the inputs and does not apply cleaning.

## Methodology and evidence

The project owner supplied profiling results from Microsoft Fabric Spark work against the reported Bronze paths. The figures and schema observations below were recorded from that report and checked for local consistency; no trip data was reread or recalculated by Codex.

## Results and business relevance

The reported trip schemas each contain 18 columns, and Taxi Zones contains 4 columns. The profiling record includes source row counts, NULL and duplicate checks, distinct counts, zone-key coverage, and unusual-value conditions. These checks establish context for later data preparation and help distinguish ordinary observed values from items requiring a business rule. They do not establish current dispatch demand or prove that every flagged record is erroneous.

## Limitations

The Fabric tenant and executed notebook outputs were not independently inspected. The later cleaning report describes a different VendorID type for 2018; see docs/data_cleaning.md for this unresolved stage difference. Nullable schema fields permit NULLs but do not report actual NULL counts. The original dataset publisher and source URL remain pending verification.

## Scope, evidence, and handling

The current trip-analysis scope is **2017 and 2018**. The Taxi Zones file is the shared reference dataset. The 2019 and 2020 trip files remain deferred.

This report records the prior profiling results supplied by the project owner for Tasks 15–23. The expensive profiling queries were not rerun for this documentation update. The results below are reported execution evidence and were not independently recomputed in this session. No raw source file or Bronze file was modified by this documentation update. The project owner reports that no rows were cleaned, deleted, imputed, or modified during the preceding profiling work.

Reported Lakehouse source paths:

- Files/bronze/taxi_trips/2017_taxi_trips.csv
- Files/bronze/taxi_trips/2018_taxi_trips.csv
- Files/bronze/reference/taxi_zones.csv

The Lakehouse paths and execution results are user-reported; this session did not query the Fabric tenant.

## Task 15 — فحص Schema وData Types

The two Taxi Trips datasets each have 18 columns. The supplied results report that their column names, order, and inferred data types match after reading the 2018 file with inferSchema=true. The types include Integer, String, Timestamp, and Double.

| Column | 2017 type | 2018 type | Match |
|---|---|---|---|
| VendorID | Integer | Integer | Yes |
| lpep_pickup_datetime | Timestamp | Timestamp | Yes |
| lpep_dropoff_datetime | Timestamp | Timestamp | Yes |
| store_and_fwd_flag | String | String | Yes |
| RatecodeID | Integer | Integer | Yes |
| PULocationID | Integer | Integer | Yes |
| DOLocationID | Integer | Integer | Yes |
| passenger_count | Integer | Integer | Yes |
| trip_distance | Double | Double | Yes |
| fare_amount | Double | Double | Yes |
| extra | Double | Double | Yes |
| mta_tax | Double | Double | Yes |
| tip_amount | Double | Double | Yes |
| tolls_amount | Double | Double | Yes |
| improvement_surcharge | Double | Double | Yes |
| total_amount | Double | Double | Yes |
| payment_type | Integer | Integer | Yes |
| trip_type | Integer | Integer | Yes |

Taxi Zones has four columns:

| Column | Data type |
|---|---|
| LocationID | Integer |
| Borough | String |
| Zone | String |
| service_zone | String |

All inspected schema fields were reported as nullable. Nullable means the schema permits NULL values; it does not establish whether a column contains NULLs. Actual NULL counts are documented under Task 19.

## Task 16 — فهم معنى كل Column

The project owner reports reviewing the meaning and business purpose of every column in Taxi Trips and Taxi Zones. The complete per-column descriptions are maintained in docs/data_dictionary.csv.

Examples of how key fields support the analysis:

| Column | Analytical use |
|---|---|
| lpep_pickup_datetime | Pickup-time and demand analysis |
| trip_distance | Distance and trip-behavior analysis |
| PULocationID | Identifies a trip's pickup zone |
| DOLocationID | Identifies a trip's dropoff zone |
| LocationID | Reference key used to match a trip location to Taxi Zones |

This is field interpretation, not a claim that downstream business metrics or operational recommendations have already been produced.

## Task 17 — تحديد Primary Keys أو معرفات الرحلات إن وجدت

No explicit TripID or other source-generated unique trip identifier was found in the inspected schema. The following composite candidate was tested:

VendorID, lpep_pickup_datetime, lpep_dropoff_datetime, PULocationID, DOLocationID

| Metric | 2017 | 2018 |
|---|---:|---:|
| Total rows | 11,740,667 | 8,807,303 |
| Unique candidate combinations | 11,714,011 | 8,784,172 |
| Rows with NULL in candidate columns | 0 | 0 |
| Potential duplicate combinations | 26,656 | 23,131 |

Because the candidate combinations are not unique, this set is not established as a primary key. Candidate-key collisions are not necessarily full-row duplicates; records in a collision may differ in other columns. The separate full-row duplicate results are in Task 20.

No final source-level primary key has been identified. Source-generated identifiers, surrogate keys, hash keys, append-only ingestion, and partition overwrite were discussed as possible approaches, but no key or ingestion strategy has been selected or implemented.

## Task 18 — تحليل عدد Records لكل جدول

The previously calculated counts are:

| Dataset | Records | Columns |
|---|---:|---:|
| 2017 Taxi Trips | 11,740,667 | 18 |
| 2018 Taxi Trips | 8,807,303 | 18 |
| Taxi Zones | 265 | 4 |
| **2017–2018 Taxi Trips total** | **20,547,970** | — |

The total is the sum of the two supplied trip-row counts. The counts were not rerun for this update.

## Task 19 — فحص Null Values

The supplied NULL analysis reports zero NULLs in every inspected column except trip_type in the trip files. Taxi Zones had no NULLs.

| Dataset / column | NULL count | Approximate share of dataset rows |
|---|---:|---:|
| 2017 Taxi Trips — trip_type | 27 | 0.00023% |
| 2018 Taxi Trips — trip_type | 63 | 0.00072% |
| Taxi Zones — all columns | 0 | 0% |

The reported observed trip_type values were 1, 2, and NULL; no value of 3 was observed. The project discussion identifies 1 as Street-hail and 2 as Dispatch. The NULLs have not been replaced or removed.

## Task 20 — فحص Duplicate Records

Full-row comparison results supplied for this report:

| Dataset | Total rows | Distinct rows | Exact duplicate rows |
|---|---:|---:|---:|
| 2017 Taxi Trips | 11,740,667 | 11,740,623 | 44 |
| 2018 Taxi Trips | 8,807,303 | 8,807,238 | 65 |

These are full-row duplicates. They are distinct from the potential duplicate combinations found using the five-column candidate key in Task 17. No duplicate records have been deleted or modified. The comparison was not rerun for this documentation update.

## Task 21 — فحص Distinct Values

The following are the supplied distinct counts for each column. For trip_type, the count includes NULL as one distinct value. Some earlier .show() previews displayed at most 20 rows; the counts below are the calculated counts, not preview lengths.

### 2017 Taxi Trips

| Column | Distinct count |
|---|---:|
| VendorID | 2 |
| lpep_pickup_datetime | 9,378,948 |
| lpep_dropoff_datetime | 9,364,370 |
| store_and_fwd_flag | 2 |
| RatecodeID | 7 |
| PULocationID | 261 |
| DOLocationID | 261 |
| passenger_count | 10 |
| trip_distance | 4,478 |
| fare_amount | 2,268 |
| extra | 29 |
| mta_tax | 6 |
| tip_amount | 3,229 |
| tolls_amount | 817 |
| improvement_surcharge | 3 |
| total_amount | 11,541 |
| payment_type | 5 |
| trip_type | 3 |

### 2018 Taxi Trips

| Column | Distinct count |
|---|---:|
| VendorID | 2 |
| lpep_pickup_datetime | 7,410,484 |
| lpep_dropoff_datetime | 7,402,074 |
| store_and_fwd_flag | 2 |
| RatecodeID | 7 |
| PULocationID | 260 |
| DOLocationID | 262 |
| passenger_count | 10 |
| trip_distance | 4,489 |
| fare_amount | 6,775 |
| extra | 14 |
| mta_tax | 7 |
| tip_amount | 2,896 |
| tolls_amount | 445 |
| improvement_surcharge | 4 |
| total_amount | 11,363 |
| payment_type | 5 |
| trip_type | 3 |

### Taxi Zones

| Column | Distinct count |
|---|---:|
| LocationID | 265 |
| Borough | 7 |
| Zone | 262 |
| service_zone | 5 |

A distinct count indicates the number of different values reported for a column; it does not, by itself, establish that every value is valid. For example, RatecodeID having seven distinct values warrants contextual review of the values and source definitions; a count alone does not make a value such as 99 an error.

## Task 22 — فهم العلاقات بين جداول الرحلات والمواقع

The reported relationships are:

- PULocationID → LocationID for pickup.
- DOLocationID → LocationID for dropoff.

Taxi Zones contained 265 rows and 265 distinct LocationID values. All distinct pickup and dropoff IDs in both trip datasets reportedly matched a Taxi Zones LocationID; no unmatched IDs were found. The reference dataset therefore provides the zone lookup for many trip records. This reports key coverage, not a claim that a persistent model relationship or table was created.

## Task 23 — تحديد البيانات غير المنطقية المحتملة

The following counts came from 11 independent conditions applied to each year:

| Check | 2017 | 2018 |
|---|---:|---:|
| Zero or negative trip distance | 135,743 | 102,276 |
| Negative fare | 26,639 | 23,061 |
| Negative total amount | 26,639 | 23,061 |
| Zero or negative passenger count | 1,843 | 12,371 |
| Dropoff before pickup | 51 | 28 |
| Same pickup and dropoff time | 6,643 | 4,556 |
| Negative extra | 14,104 | 11,333 |
| Negative MTA tax | 25,056 | 22,219 |
| Negative tip | 208 | 118 |
| Negative tolls | 12 | 9 |
| Negative improvement surcharge | 25,287 | 22,180 |

Each condition was counted independently. A record may meet more than one condition, so these counts must not be added to estimate a total number of potentially problematic records. Negative monetary values may reflect refunds, adjustments, or corrections and are not automatically errors. Zero or negative distances, zero passenger counts, and unusual timestamp relationships warrant contextual investigation; a flagged row is not thereby proven invalid.

## Phase 3 completion and boundaries

Tasks 15–23 are recorded complete based on the prior profiling work and understanding reported by the project owner. The results above are documented without rerunning the expensive counts. Task 23 is an initial identification of records for later contextual review; it is not a cleaning decision.

Phase 3 profiling itself did not modify source records. The owner later reports that Phase 4 cleaning was executed in Fabric; see docs/data_cleaning.md. Bronze remains the raw source of truth. Outlier and anomalous-value flags do not by themselves establish invalidity.
## Remaining data and source validation

- The original download publisher, source URL, dataset version, and lineage have not been confirmed; see docs/data_sources.md.
- The local companion data dictionary includes congestion_surcharge, which is absent from the supplied 18-column trip schemas. Reconcile this metadata difference before using that field.
- The Taxi Zones service_zone definition and allowed values have not been verified.
- Timestamp timezone conventions and currency or financial-unit conventions remain unconfirmed.
- The reported Lakehouse paths and profiling output have not been independently verified against Fabric. Verify file contents or approved checksums if required by the project.
- The analysis scope remains 2017–2018. The 2019 and 2020 trip files are deferred.
## Fabric execution and original pickup-year distribution

The project owner reports that Phase 3 profiling was executed in Microsoft Fabric. The following raw pickup-year distribution is user-confirmed; it was not recalculated locally. The local trip CSV row counts and the date-derived pickup-year bins are different concepts, although their supplied totals match here.

| Pickup year | Raw records |
|---:|---:|
| 2008 | 82 |
| 2009 | 162 |
| 2010 | 289 |
| 2012 | 3 |
| 2017 | 11,740,514 |
| 2018 | 8,806,832 |
| 2019 | 83 |
| 2020 | 2 |
| 2030 | 2 |
| 2081 | 1 |
| **Total** | **20,547,970** |

The 2017 and 2018 pickup-year groups total 20,547,346; 624 rows fall outside those years in this initial distribution. Later intermediate and cleaned-stage counts are documented in docs/data_cleaning.md and docs/before_after_cleaning_analysis.md. The different stages should not be combined without a lineage bridge.

**Status:** Completed in Microsoft Fabric – Documentation verified locally. The results are user-confirmed; no local profiling notebook with executable cells or outputs is present.
