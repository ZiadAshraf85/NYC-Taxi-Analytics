# Trip Characteristics — Tasks 43–47

**Status:** Completed in Microsoft Fabric – Documentation verified locally. Results are user-confirmed Fabric outputs; this document does not claim a local notebook execution.

## Objective and scope

Summarize distance, duration, fare, passenger-count, and payment-type characteristics in the cleaned 2017–2018 Silver dataset. The reported population for the count distributions is 19,822,790 trips.

## Methodology

The reported results summarize the cleaned Silver trip population using the supplied distance, duration, fare, passenger-count, and payment-type groupings and summary statistics. The detailed Fabric code, exact bin-edge conventions, and execution output are not present locally; the tables below preserve the owner-supplied values.

## Task 43 — Trip distance

| Distance range (miles) | Trips | Percentage |
|---|---:|---:|
| 0–1 | 4,791,052 | 24.17% |
| 1–3 | 9,136,363 | 46.09% |
| 3–5 | 2,971,013 | 14.99% |
| 5–10 | 2,240,253 | 11.30% |
| 10–20 | 622,003 | 3.14% |
| 20+ | 62,106 | 0.31% |
| **Total** | **19,822,790** | **100.00%** |

Approximately 70.26% of trips are 3 miles or less. About 3.45% are longer than 10 miles. Percentages may differ from exactly 100% when rounded in source tables.

## Task 44 — Trip duration

Reported summary statistics:

| Statistic | Minutes |
|---|---:|
| Mean | 20.95 |
| Median | 10.4 |
| Standard deviation | 99.82 |
| Q1 | 6.23 |
| Q3 | 17.33 |
| Minimum | 0 |
| Maximum | 1,439.98 |

| Duration range | Trips | Percentage |
|---|---:|---:|
| 0–5 min | 3,311,745 | 16.71% |
| 5–10 min | 6,198,728 | 31.27% |
| 10–15 min | 4,076,154 | 20.56% |
| 15–30 min | 4,618,263 | 23.30% |
| 30–60 min | 1,342,360 | 6.77% |
| 60+ min | 275,540 | 1.39% |
| **Total** | **19,822,790** | **100.00%** |

Approximately 68.54% of reported trips last 15 minutes or less. The mean exceeds the median, consistent with a right-skewed distribution. The maximum is close to 24 hours and warrants attention even though the cleaning validation reports no trip over 24 hours.

## Task 45 — Fare amount

The analysis is of fare_amount, not total_amount.

| Statistic | Reported value |
|---|---:|
| Mean | 12.22 |
| Median | 9.00 |
| Standard deviation | 10.33 |
| Q1 | 6.50 |
| Q3 | 15.00 |
| Minimum | 0 |
| Maximum | 10,445.84 |

| Fare range as reported | Trips | Percentage |
|---|---:|---:|
| $0–$5 | 2,781,867 | 14.03% |
| $5–$10 | 8,381,978 | 42.28% |
| $10–$15 | 3,964,045 | 20.00% |
| $15–$25 | 3,077,669 | 15.52% |
| $25–$50 | 1,437,519 | 7.25% |
| $50+ | 179,712 | 0.91% |
| **Total** | **19,822,790** | **99.99%** |

The percentage total is 99.99% because of rounding. The supplied bins use a dollar sign; the local data dictionary still identifies currency conventions as pending verification.

## Task 46 — Passenger count

| Passenger count | Trips | Percentage |
|---:|---:|---:|
| 1 | 16,743,302 | 84.46% |
| 2 | 1,555,534 | 7.85% |
| 3 | 344,995 | 1.74% |
| 4 | 115,873 | 0.58% |
| 5 | 705,148 | 3.56% |
| 6 | 357,935 | 1.81% |
| 9 | 3 | 0.00% |
| **Total** | **19,822,790** | **100.00%** |

Single-passenger trips dominate this reported distribution. The three records with passenger count 9 remain distinct from the Phase 4 zero/invalid-passenger rule; the supplied validation says no invalid passenger counts remained.

## Task 47 — Payment types

| Payment type | Trips | Percentage |
|---|---:|---:|
| 1 — Credit Card | 10,607,242 | 53.51% |
| 2 — Cash | 9,215,548 | 46.49% |
| **Total** | **19,822,790** | **100.00%** |

Credit card is slightly more common than cash in the supplied results. Payment labels and value meanings are reported from the Fabric analysis; source-code definitions should remain documented with their provenance.

## Business insights

Short trips form most of the supplied distance distribution, and single-passenger trips dominate the passenger-count results. The reported fare distribution and payment mix describe this historical cleaned dataset only. They do not measure current operator revenue or current passenger behavior, and fare amount is distinct from total amount.

## Limitations

All values are user-confirmed Fabric results. The actual EDA notebook is not locally available with cells or outputs. The summary statistics describe this historical dataset and do not establish current trip characteristics or demand.