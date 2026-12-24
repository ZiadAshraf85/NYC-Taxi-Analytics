# Data Cleaning — Silver Layer

**Status:** Completed in Microsoft Fabric – Documentation verified locally. The project owner confirms the execution and output counts. The local project does not contain the executed Fabric notebook or a populated local Silver output; Codex did not run the pipeline.

## Objective and scope

The cleaning workflow prepares trip records for the approved **2017–2018** analysis period, records out-of-scope or invalid records in Quarantine, and writes the in-scope records to Silver. The original Bronze files remain the raw source of truth.

The official Phase 4 Task 28 wording refers to 2017–2020. The project scope for this analysis remains 2017–2018 as instructed.

## Methodology (owner-reported)

The owner describes a Fabric Spark workflow that profiled quality issues, applied the Phase 4 rules, separated excluded or unresolved rows into Quarantine, formed the in-scope DataFrame, wrote Silver and Quarantine outputs, and read the outputs back for validation. This is a summary of the reported workflow, not a reconstruction of unavailable notebook code. The exact predicates, expressions, operation order, and reason precedence are not available locally.

## Source datasets and reported destinations

| Dataset | Fabric source | Reported source rows / schema |
|---|---|---:|
| 2017 Taxi Trips | Files/bronze/taxi_trips/2017_taxi_trips.csv | 11,740,667 rows; 18 columns |
| 2018 Taxi Trips | Files/bronze/taxi_trips/2018_taxi_trips.csv | 8,807,303 rows; 18 columns |
| Taxi Zones | Files/bronze/reference/taxi_zones.csv | 265 rows; 4 columns |

Reported output locations:

- Silver trips: Files/silver/taxi_trips
- Quarantine: Files/silver/quarantine

Taxi Zones was read from Bronze and used for location analysis. Its persistence in Silver has not been confirmed.

## Schema handling

The cleaning report identifies a pre-cleaning difference: VendorID was Integer in 2017 and String in 2018. The exact schema declaration, cast, or other reconciliation step is not available in the local project.

The Phase 3 profile in docs/data_profiling.md reports Integer VendorID for both year datasets after inference. These may describe different pipeline stages, but that has not been established from code. Document the actual raw-read and post-cleaning schemas when the Fabric notebook is available.

## Data-quality issues and reported handling

| Issue | Detection / concern | Reported handling and result |
|---|---|---|
| Missing values | NULLs can make grouping, filtering, and measures incomplete. Earlier Phase 3 profiling recorded 27 NULL trip_type values in 2017 and 63 in 2018. | Latest Fabric validation reports 0 NULLs in the checked columns. The exact columns and treatment of prior trip_type NULLs were not supplied. |
| Duplicate records | Duplicates can inflate trip and fare totals. | Latest validation still reports 751 exact duplicate extra rows. They remain an outstanding issue; the dataset must not be called duplicate-free. |
| Passenger count | Zero passenger counts can be invalid or outside the challenge rule. | 10,761 such records were reportedly quarantined; latest validation reports 0 invalid passenger counts in Silver. |
| Reversed timestamps and duration | Reversed timestamps and extremely long trips can distort trip duration. | 8 trips over 24 hours were reportedly quarantined. Latest validation reports 0 reversed timestamps and 0 trips longer than 24 hours. |
| Negative financial values | Negative values may be errors, refunds, adjustments, or corrections. | 759 records were reportedly corrected by a defined _fix_negative rule; 4 unresolved records were quarantined; latest validation reports 0 remaining negatives in checked financial columns. The rule itself is not available here, so no blanket sign change is claimed. |
| Zero distance and zero fare | Both values being zero may be unusable for standard trip analysis. | 7,326 records were reportedly quarantined; latest validation reports 0 remaining records meeting this condition. |
| Unknown pickup/drop-off zones | IDs without a lookup match cannot be assigned reliable zone labels. | 16,333 unknown pickup and 38,048 unknown drop-off records were reportedly retained. Ps_status and DO_status were mentioned, but their exact schema and values were not supplied. |
| Out-of-scope pickup dates | Records outside the approved 2017–2018 period change the analysis population. | The reported rule checks pickup year below 2017 or above 2018. In a later df_all2 stage, 79 rows had pickup year 2019 and 2 had pickup year 2020; 81 rows were reportedly separated and added to Quarantine. |

## Negative-value rule

The owner reports 759 corrected rows and 4 unresolved rows quarantined. The latest validation reports zero remaining negative values in the checked financial fields. The function body and field-level rules are not in the local repository, so the method cannot be described as taking absolute values or changing every negative amount to positive.

Negative amounts should only be altered under the specific approved business rule. Refunds, corrections, or other legitimate adjustments must not be silently rewritten.

## Quarantine and scope

The previously reported Quarantine union was 18,093 rows. The out-of-scope append was 81 rows, resulting in the reported final Quarantine count of 18,174. The append should not be rerun.

The listed earlier quarantine reason counts are 10,761 passenger-count rows, 8 long-duration rows, 7,326 zero-distance/zero-fare rows, and 4 unresolved negative-financial rows. Their sum is 18,099, six more than the reported union of 18,093. Overlap may explain the difference, but the reason-level union is not available.

The raw pickup-year distribution in docs/before_after_cleaning_analysis.md contains 624 rows outside 2017–2018. The later df_all2 distribution contains 81 out-of-scope rows. These are different reported pipeline stages; the 543-row change between them is not attributed to a specific transformation in the supplied evidence.

## Latest validation and outputs

| Validation | User-reported result |
|---|---:|
| NULL values in checked columns | 0 |
| Remaining negative values in checked financial fields | 0 |
| Invalid passenger counts | 0 |
| Reversed timestamps | 0 |
| Trips longer than 24 hours | 0 |
| Zero-distance and zero-fare records | 0 |
| Exact duplicate extra rows remaining | 751 |

The owner reports that Silver was written from df_in_scope rather than df_all2, then read back successfully. Reported Silver count is 19,822,790; Quarantine count is 18,174. No write or read-back was performed by Codex.

## Business insights

The reported Silver output is the approved 2017–2018 population, while the Bronze-to-Silver difference includes both cleaning and scope filtering. Latest validation reports zero in the checked invalid-value conditions, but 751 exact duplicate extra rows remain. These results support continued profiling and later business analysis; they do not establish that every Silver row is unique or that every excluded raw row has a documented disposition.

## Limitations

- User-confirmed Fabric results are documented locally; the local notebook placeholders remain empty. A PBIP/PBIR report source has since been generated, but it has not been connected to or rendered against the live model.
- The exact VendorID harmonization, _fix_negative implementation, NULL treatment, status flags, reason precedence, and read-back output are not locally available.
- The full disposition of rows excluded between the original Bronze total and Silver/Quarantine is not provided. The 725,180 Bronze-to-Silver difference includes cleaning and scope filtering; it must not all be attributed to individual cleaning rules.
- The 751 duplicate extra rows remain.
- The local data dictionary includes congestion_surcharge, which is absent from the supplied 18-column trip schemas.
- Taxi Zones service_zone meaning, financial currency conventions, and timestamp timezone conventions remain unconfirmed.

This document records the reported completed workflow and its limits. It does not claim that Codex executed or independently queried Fabric.