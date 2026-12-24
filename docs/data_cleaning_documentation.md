# Data Cleaning Documentation — Silver Layer Review

## Current execution status and evidence scope

The project owner reports that Phase 4 Tasks 24–38 were executed in Microsoft Fabric, and the results and output counts are now recorded in docs/data_cleaning.md and fabric/execution_log.md. The task checkboxes reflect that owner-reported completion. This file is a review of local code artifacts and cannot independently validate remote Fabric cells or runtime state. In this review, “not found locally” and “needs runtime verification” describe the limits of local evidence; they do not mean the owner-reported Fabric work did not happen.

## Review conclusion

**The project owner confirms that the Data Cleaning work was performed in Microsoft Fabric.** This session cannot inspect that Fabric workspace. The local project contains two zero-byte notebook files, no PySpark cleaning source, and no populated local Silver or Quarantine outputs, so the Fabric implementation and its runtime results remain **user-confirmed but not independently verified**. Per your direct instruction, official Tasks 24–38 are marked complete based on your confirmation that the work was performed in Fabric. Their code and runtime evidence remain independently unverified in this session.

The two local notebook files inspected were:

- notebooks/NYC_Taxi_Data_Profiling_Rebuilt.ipynb — 0 bytes; no notebook cells or saved outputs.
- notebooks/NYC_Taxi_Exploratory_Data_Analysis.ipynb — 0 bytes; no notebook cells or saved outputs.

notebooks/README.md now distinguishes owner-reported Fabric execution from the zero-byte local notebook placeholders. src/README.md describes a future location for reusable PySpark code, but no cleaning implementation file was found. The local data/silver and data/quarantine directories contain only .gitkeep markers. These local artifacts do not independently verify Fabric execution. The owner-confirmed execution results are documented in docs/data_cleaning.md.

## 1. Cleaning objectives

The Silver layer is intended to contain the in-scope 2017–2018 trip rows after approved, documented quality rules. Quarantine is intended to hold records excluded from Silver, together with a traceable reason. Bronze remains the raw source of truth and must not be rewritten by cleaning.

This review does not apply any cleaning, alter any notebook, query the Fabric tenant, or write Silver or Quarantine data.

## 2. Dataset scope and sources

The approved analytical scope stated for this review is **2017 and 2018 only**. The user-reported source locations are:

- Files/bronze/taxi_trips/2017_taxi_trips.csv
- Files/bronze/taxi_trips/2018_taxi_trips.csv
- Files/bronze/reference/taxi_zones.csv

The project data-source documentation reports 11,740,667 rows and 18 columns for 2017, 8,807,303 rows and 18 columns for 2018, and 265 rows and 4 columns for Taxi Zones. These are previously supplied inventory counts, not counts rerun during this review. Fabric paths and contents have not been independently inspected.

The official Phase 4 checklist Task 28 currently says “استبعاد الرحلات خارج الفترة 2017–2020.” Preserve that official wording in the checklist, but do not use it to change the approved analytical scope. For this project the requested Silver scope is 2017–2018.

## 3. Evidence reviewed

| Artifact | Review result |
|---|---|
| README.md | Now records the owner-reported Fabric cleaning and EDA work, the current scope, and the local artifact limits. |
| notebooks/README.md | Records owner-reported Fabric execution and clarifies that the local notebook files are zero-byte placeholders. |
| Two named .ipynb files | Both are zero-byte files with no cells or saved execution output. |
| src/README.md | Describes where reusable PySpark transformations could be placed; no implementation was found. |
| data/README.md and data directories | State that Bronze must remain unchanged; Silver, Gold, and Quarantine are intended areas. Local Silver and Quarantine contain only .gitkeep markers. |
| docs/data_sources.md | Supplies dataset paths, record/column counts, and user-reported Bronze locations; it does not contain cleaning code or runtime evidence. |
| docs/data_profiling.md | Contains prior Phase 3 profiles, not Silver implementation evidence. |
| docs/data_dictionary.csv | Provides field metadata; it does not define the actual cleaning execution. |
| docs/project_status.md and docs/task_tracker.md | Now record Tasks 24–38 complete from owner-confirmed Fabric execution; direct tenant verification remains unavailable. |

No usable Fabric notebook, PySpark module, pipeline definition, Silver Parquet file, or Quarantine Parquet file was available in the local project. No Fabric runtime or notebook connector was available in this session.

## 4. Implementation verification report

| Cleaning Check | Expected Behavior | Actual Implementation | Status | Evidence |
|---|---|---|---|---|
| Reviewable cleaning implementation | A saved notebook or PySpark source should contain the transformation and validation logic. | No local source was found; the two notebook files are zero bytes. Remote Fabric state is unavailable. | NOT FOUND LOCALLY | Local file inventory; notebooks/README.md; src/README.md. This is a repository finding, not proof that no remote notebook exists. |
| Bronze inputs | Read the 2017 and 2018 trip CSVs and Taxi Zones from the reported Bronze paths without changing Bronze. | Paths are reported in project docs, but no executable read code or Fabric read result is available. | NEEDS RUNTIME VERIFICATION | docs/data_sources.md and user-provided paths. |
| VendorID schema handling | Explicitly reconcile 2017 Integer versus 2018 String, or document why the types are intentionally different. | No cast, schema declaration, or notebook cell is available. Existing Phase 3 documentation says both are Integer and schemas match, which conflicts with the current report that 2018 is String. | NEEDS RUNTIME VERIFICATION | docs/data_profiling.md versus current user-provided schema observation; no code artifact. |
| Missing values and trip_type | State which columns were checked and whether missing trip_type values were retained, quarantined, imputed, or otherwise handled. | Earlier profiling documentation reports 27 NULL trip_type rows in 2017 and 63 in 2018; the latest user-reported validation says zero NULLs in checked columns. The transition is not shown. | NEEDS RUNTIME VERIFICATION | docs/data_profiling.md; latest counts supplied by user; no transformation or validation output. |
| Duplicate handling | Measure full-row duplicates and apply only an approved, traceable policy. | The latest reported Silver validation still has 751 exact duplicate extra rows. No code or output explains which duplicates were removed or retained. | NEEDS RUNTIME VERIFICATION | User-reported latest validation; earlier Phase 3 duplicate counts in docs/data_profiling.md. |
| Passenger-count rule | Quarantine or otherwise handle passenger_count = 0 according to the approved rule; validate Silver. | 10,761 quarantined and zero remaining invalid values are reported, but no predicate, reason column, or result is available. | NEEDS RUNTIME VERIFICATION | User-provided counts; no notebook or runtime output. |
| Timestamp and duration rules | Detect reversed timestamps and trips exceeding 24 hours; apply documented actions and revalidate. | Eight long trips are reported quarantined; latest validation reports zero reversed timestamps and zero trips over 24 hours. The code and measured DataFrame are unavailable. | NEEDS RUNTIME VERIFICATION | User-provided counts; no notebook or runtime output. |
| Zero-distance and zero-fare rule | Identify records where both distance and fare are zero and route them according to policy. | 7,326 quarantined and zero remaining such rows are reported. The actual condition and target are not in local code. | NEEDS RUNTIME VERIFICATION | User-provided counts; no notebook or runtime output. |
| Negative financial values | Use the actual _fix_negative rule, correct only cases justified by that rule, and quarantine unresolved cases. | 759 corrected and 4 unresolved records quarantined are reported; latest validation claims zero remaining negatives. The function body and affected columns are unavailable. | NEEDS RUNTIME VERIFICATION | User-provided counts only; no _fix_negative definition or execution output. |
| Unknown Taxi Zones | Retain unknown IDs if intended, flag them with status fields, and preserve enough information for later review. | 16,333 unknown pickup and 38,048 unknown drop-off records are reported. Presence and values of PU_status and DO_status cannot be confirmed. | NEEDS RUNTIME VERIFICATION | User-provided counts; no schema or notebook output. |
| Out-of-scope pickup dates | For the stated 2017–2018 scope, separate pickup years before 2017 or after 2018 from the in-scope Silver rows. | The condition and year distribution are supplied in the request; no actual filter or resulting DataFrame is available. | NEEDS RUNTIME VERIFICATION | User-provided condition and year distribution only. |
| Quarantine union and overlap | Add each excluded source row to quarantine once, retain a reason, and establish disjointness from Silver and from prior quarantine. | Previous quarantine 18,093 plus 81 out-of-scope rows gives the reported final 18,174. Row identities, overlap checks, and reason precedence are unavailable. | NEEDS RUNTIME VERIFICATION | Arithmetic on user-provided counts; no row-level evidence. |
| Final Silver DataFrame | Write df_in_scope, not df_all2, to the approved Silver destination. | The requested output snippet is present in the prompt, not in an actual notebook. SILVER_PATH is not defined in the local project. | NEEDS RUNTIME VERIFICATION | User-provided snippet; no implementation file or output path. |
| Quarantine write | Write the final df_quarantine to a distinct approved Quarantine destination. | The requested snippet is present in the prompt, but QUARANTINE_PATH is not defined locally and no output exists in the local quarantine directory. | NEEDS RUNTIME VERIFICATION | User-provided snippet; local data/quarantine contains only .gitkeep. |
| Read-back validation | Read both outputs from their final paths and compare actual counts and schemas to the in-memory DataFrames. | The read-back code and expected counts are supplied, but actual read-back counts and schemas are not. | NEEDS RUNTIME VERIFICATION | User-provided expected counts; no execution output or Parquet files. |
| Missing distance/fare estimation | Implement the documented formulas only if required by the approved challenge rules; validate the derived values. | The project owner confirms these tasks were completed in Fabric, but the formula and executed code are not accessible in this session. | NEEDS RUNTIME VERIFICATION | User confirmation; no accessible Fabric notebook or local implementation. |

No cleaning check in this local implementation review can be independently verified from repository artifacts. This does not negate the owner-confirmed Fabric completion or reported successful read-back. See docs/data_cleaning.md for the results, evidence boundaries, and unresolved checks.

## 5. Issue-by-issue cleaning review

### Schema inconsistency

- **Problem:** The current cleaning description says VendorID was Integer in 2017 and String in 2018.
- **Detection:** Reported schema inspection.
- **Why it matters:** Different types can break unions, comparisons, joins, and downstream model consistency.
- **Reported handling/result:** Not stated. Existing docs/data_profiling.md instead records matching schemas and Integer VendorID for both years.
- **Review result:** Unresolved contradiction. Inspect the exact raw and post-read schemas, then document any explicit cast. Do not infer that conversion occurred.

### Missing values

- **Problem:** Phase 3 profiling reported 27 NULL trip_type values in 2017 and 63 in 2018.
- **Detection:** Earlier all-column NULL profile, per docs/data_profiling.md.
- **Why it matters:** Missing trip type affects street-hail/dispatch segmentation and can alter row eligibility.
- **Reported handling/result:** A latest validation is said to find zero NULLs in checked columns, but the checked-column list and treatment are not supplied.
- **Review result:** Do not infer imputation, deletion, or quarantine. Verify the exact Silver columns and how the prior NULLs were treated.

### Duplicates

- **Problem:** Earlier Phase 3 profiling reported 44 exact duplicate extra rows for 2017 and 65 for 2018. The latest Silver validation reports 751 exact duplicate extra rows remaining.
- **Detection:** Full-row distinct comparison, as reported.
- **Why it matters:** Duplicate trip rows can inflate trip volume, fares, and zone demand.
- **Reported handling/result:** No later verified resolution is supplied. The 751 rows remain an outstanding issue.
- **Review result:** Preserve the distinction between exact full-row duplicates and candidate-key collisions. Do not remove rows until the intended trip grain and duplicate policy are approved and measured.

### Passenger count, timestamps, and duration

- **Problem:** Zero passenger counts, reversed timestamps, and trips over 24 hours were investigated.
- **Detection:** User reports 10,761 zero-passenger records quarantined and 8 trips over 24 hours quarantined.
- **Why it matters:** These values affect passenger and duration measures and may indicate invalid events or source corrections.
- **Reported handling/result:** Latest validation claims zero invalid passenger counts, zero reversed timestamps, and zero trips over 24 hours. No code shows whether rows were quarantined, filtered, corrected, or omitted from a particular validation.
- **Review result:** Confirm predicates and counts on the final Silver output; do not treat the reported zeroes as independently verified.

### Negative financial values

- **Problem:** Negative fare and other financial fields were investigated.
- **Detection:** Earlier profiling contains negative-value counts; the current request reports 759 corrected rows and 4 unresolved rows quarantined.
- **Why it matters:** Negative values can distort revenue summaries, but may also represent refunds, adjustments, or legitimate corrections.
- **Reported handling/result:** The latest validation says no negative values remain in checked financial columns.
- **Review result:** The _fix_negative function is unavailable. Its behavior cannot be described or confirmed. Do not assume it takes absolute values or changes every negative value to a positive amount.

### Zero-distance and zero-fare records

- **Problem:** Rows with both zero trip distance and zero fare were investigated.
- **Detection:** User reports 7,326 such records.
- **Why it matters:** They may be unusable for distance/fare analysis, but the pair can also represent a special operational case.
- **Reported handling/result:** 7,326 were reportedly quarantined; latest validation reports zero remaining.
- **Review result:** Confirm the predicate, reason assignment, and output counts in code and read-back results.

### Unknown Taxi Zones

- **Problem:** Some pickup and drop-off location IDs did not match the Taxi Zones reference.
- **Detection:** User reports 16,333 unknown pickup and 38,048 unknown drop-off records.
- **Why it matters:** Unmatched IDs cannot be assigned reliable zone or borough labels.
- **Reported handling/result:** Records were reportedly retained rather than deleted. PU_status and DO_status are mentioned but cannot be confirmed.
- **Review result:** Verify the status fields, their allowed values, and whether unknown records remain available in Silver without misleading zone labels.

### Out-of-scope dates

- **Problem:** The reported df_all2 contains pickup years 2019 and 2020 despite the approved 2017–2018 analysis scope.
- **Detection:** Supplied predicate checks pickup year less than 2017 or greater than 2018. Reported df_all2 year counts are 2017: 11,379,031; 2018: 8,443,759; 2019: 79; 2020: 2.
- **Why it matters:** Including out-of-scope rows changes population counts and time-based findings.
- **Reported handling/result:** 81 rows were reportedly separated and added to quarantine. The reported in-scope count 19,822,790 equals the supplied 2017 plus 2018 counts.
- **Review result:** Code is unavailable, so exclusion, deduplication, and single append are unverified. This rule uses pickup year; it does not establish a drop-off-date boundary rule.

## 6. Quarantine strategy and overlap

Reported categories before the out-of-scope addition:

| Quarantine reason | Reported rows |
|---|---:|
| passenger_count = 0 | 10,761 |
| Duration over 24 hours | 8 |
| Zero distance and zero fare | 7,326 |
| Unresolved negative financial values | 4 |
| **Sum of listed reason counts** | **18,099** |
| **Reported previous quarantine union** | **18,093** |

The listed reason counts sum to 18,099, which is 6 more than the reported previous quarantine union of 18,093. Overlap between reason groups could explain this difference, but the actual overlap is not shown. It must not be silently treated as a verified overlap calculation.

The reported update is 18,093 + 81 = 18,174. This count arithmetic is correct. It does not prove that all 81 rows were appended once, that none were already present in the previous quarantine, or that Silver and Quarantine are disjoint. A row-level check is required.

A quarantine record should retain a stable reference to the source row and a reason code. Because Phase 3 found no unique source trip identifier, verification should preserve multiset counts rather than use a plain distinct/set comparison that can hide repeated rows.

## 7. Reported latest data-quality validation

These results were supplied by the project owner and are not backed by local notebook output:

| Validation | Reported result | Review status |
|---|---:|---|
| NULL values in checked columns | 0 | Needs the checked-column list and runtime output |
| Negative financial values in checked columns | 0 | Needs exact columns and runtime output |
| Invalid passenger counts | 0 | Needs predicate and runtime output |
| Reversed timestamps | 0 | Needs predicate and runtime output |
| Trips longer than 24 hours | 0 | Needs predicate and runtime output |
| Zero-distance and zero-fare records | 0 | Needs predicate and runtime output |
| Exact duplicate extra rows remaining | 751 | Outstanding issue; duplicate policy unresolved |

These values are owner-confirmed reported Silver results; this repository review cannot independently verify them against Fabric because notebook output and tenant access are unavailable locally.

## 8. Silver and Quarantine output review

The requested final logic is:

    df_in_scope.write.mode("overwrite").parquet(SILVER_PATH)
    df_quarantine.write.mode("overwrite").parquet(QUARANTINE_PATH)

The requested read-back logic is:

    df_silver_check = spark.read.parquet(SILVER_PATH)
    df_quarantine_check = spark.read.parquet(QUARANTINE_PATH)

The intended Silver source is df_in_scope, not df_all2. The reported expected row counts are 19,822,790 for Silver and 18,174 for Quarantine. The actual code, resolved path values, read-back schemas, and cell output are not present locally. The owner reports successful writes and read-back, with counts of 19,822,790 Silver rows and 18,174 Quarantine rows. Local data/silver and data/quarantine contain no Parquet outputs.

Overwrite mode can replace prior content at a target path. Before any future run, verify that the two resolved paths are distinct, point only to the intended Silver and Quarantine destinations, and cannot resolve to Bronze. No writes were performed in this review.

## 9. Source-to-output reconciliation

The following arithmetic uses only the user-reported counts and project inventory counts:

| Quantity | Calculation | Rows |
|---|---|---:|
| Reported raw 2017 + 2018 inputs | 11,740,667 + 8,807,303 | 20,547,970 |
| Reported df_all2 year distribution | 11,379,031 + 8,443,759 + 79 + 2 | 19,822,871 |
| Reported in-scope rows | 11,379,031 + 8,443,759 | 19,822,790 |
| Reported out-of-scope rows | 79 + 2 | 81 |
| Reported Silver + final Quarantine | 19,822,790 + 18,174 | 19,840,964 |
| Raw inputs less reported outputs | 20,547,970 − 19,840,964 | 707,006 |

The supplied year distribution reconciles to the reported df_in_scope plus 81 out-of-scope rows. The reported final Silver plus Quarantine count is 18,093 higher than df_all2, equal to the reported previous quarantine count. This would be consistent with previous quarantine being disjoint from df_all2, but the code and row identities needed to establish that are unavailable.

The reported outputs are 707,006 rows fewer than the combined raw input counts. Earlier transformations may explain this, but no complete source-to-df_all2-to-Silver/Quarantine reconciliation was supplied. This is an unexplained reconciliation gap, not proof of data loss. Do not certify the pipeline as lossless or complete until every excluded row is accounted for.

## 10. Problems, risks, and recommendations

### Problems and current resolution evidence

- The local implementation artifacts are absent: two zero-byte notebooks, no PySpark source, and no local Silver/Quarantine output. The owner reports remote Fabric execution; direct tenant inspection is unavailable in this session.
- The reported VendorID type conflict contradicts the Phase 3 profile. No resolution can be verified.
- The 751 duplicate extra rows remain in the reported cleaned output. They are an open quality issue, not a duplicate-free result.
- Quarantine reason totals and reported union differ by 6. Overlap may explain it, but no record-level evidence confirms this.
- Out-of-scope rows are reported as appended to quarantine once, but no overlap/disjointness check proves it.
- Source-to-output totals leave 707,006 raw rows unreconciled by the supplied counts.
- The exact financial correction rule, unknown-zone status columns, output path constants, and read-back results are unavailable.

### Recommended work before Gold-layer development

1. Provide read-only access to the actual Fabric cleaning notebook and its executed output, or share an export. No work needs to be recreated in VS. Preserve code, run timestamp, input paths, and output paths as review evidence.
2. Resolve the VendorID schema conflict using the actual raw and post-read schemas. Record the exact cast or leave the type unchanged with a reason.
3. Review _fix_negative field by field and with representative sign cases. Document why each change is valid; do not apply a blanket sign flip.
4. Reconcile all source rows to in-scope Silver, quarantine, and any explicitly excluded category. Use a duplicate-preserving row comparison or another defensible lineage key; a distinct-only comparison can conceal duplicate counts.
5. Verify the 18,093 prior quarantine rows are disjoint from df_all2, and verify the 81 out-of-scope rows are appended exactly once.
6. Provide per-reason quarantine counts and overlap counts, with a documented precedence or multi-reason policy.
7. Decide and document how the 751 duplicate extra rows should be handled. Do not remove them solely to make a validation count zero.
8. Verify unknown-zone status columns and ensure retained unknown IDs remain clearly labeled.
9. Confirm output paths, run the writes only after path checks, then report actual read-back counts and schemas for both outputs.
10. Keep the README, status, and task tracker synchronized with the owner-confirmed Fabric work and keep the approved 2017–2018 scope explicit.

## Silver readiness

**The owner reports the Silver work was completed in Fabric, but Silver is not independently verified as ready for Gold-layer development.** The current session lacks access to the Fabric notebook and runtime evidence needed to validate the transformation, quarantine disjointness, output paths, and reconciliation. The 751 duplicate extra rows and 707,006-row reconciliation gap also remain unresolved.