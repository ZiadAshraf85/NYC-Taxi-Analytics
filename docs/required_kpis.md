# NYC Taxi Analytics — Required KPI Catalogue

**Status: Draft for stakeholder and data-owner validation.** These are candidate KPI definitions and analytical measures, not measured results, approved business targets, or claims that required fields exist.

## Purpose and decision context

This catalogue supports the seven Business Questions in the current Task 5 instructions and the Task 2 objectives: improve evidence for time-and-place placement, protect geographic/accessibility coverage, and establish a repeatable planning process. The Lead Dispatcher is the primary project-defined role. Their actual decision authority and workflow remain unvalidated in the stakeholder register.

The Task 5 instructions and the existing Task 4 catalogue do not use identical wording for several Business Questions. This document uses the exact seven questions supplied in the Task 5 instructions and records the discrepancy in “Open definition and status issues” below. No prior checklist or Task 4 document has been rewritten.

No local schema or data rows were inspected. Required fields are expressed by business concept; actual names, record grain, definitions, units, and availability must be confirmed in the later Data Understanding tasks. The term “recorded trip” means an in-scope record after the business and data owners approve the counting rule. It is not automatically total demand or a unique customer request.

## Formula conventions

These symbols describe candidate calculations only:

- **T**: trip records that pass an approved scope and grain definition after later validation.
- **N(T)**: count of records in T under that approved rule.
- **D**: eligible complete operating dates represented in the selected period.
- **Tₘ**: records in T with a valid value for a specific measure m.
- **aᵢ**: approved monetary amount for record i; definition of fare/value must be agreed.
- **dᵢ**: valid trip distance in the validated unit.
- **Δtᵢ**: valid trip duration derived from approved time events.
- **w**: an approved weekday or calendar-week grouping.
- **z**: a validated pickup or drop-off zone.
- A percentage is not defined when its denominator is zero or invalid; report it as not calculable rather than replacing it with zero.

No quality exclusions or cleaning rules are being applied now. They must be defined and evidenced in the later authorized data-quality and cleaning work.
## Official Business Question Set Used for this Draft

The wording below is copied from the current Task 5 instructions and is preserved in its supplied order:

1. When is demand highest?
2. Which day is busiest?
3. What is the average trip value?
4. Which pickup areas have the highest demand?
5. What are the most frequently used routes?
6. Is demand increasing or decreasing?
7. Where are additional vehicles needed?

These exact wordings differ from some titles in docs/business_questions.md. The KPI cards below map by question intent and note material semantic differences; the existing Task 4 catalogue has not been changed.

## Candidate KPI framework

“Core” below means a core descriptive baseline for the project’s approved question set. It does not mean a confirmed operational outcome KPI. Actual customer-demand, responsiveness, utilization, or capacity KPIs require additional operational records.

### Core KPIs and baseline measures

#### KPI-01 — Total Recorded Trips

- **Business Question:** Which day is busiest? Is demand increasing or decreasing? Other questions may use it as context.
- **Business Objective:** BO3 repeatable planning; supports AO1/AO2/AO4 after source validation.
- **Definition:** Number of in-scope trip records under an approved record-grain and inclusion rule.
- **Formula:** N(T) = count of approved trip records.
- **Required Fields:** Source record or validated trip identifier/grain; fields for scope and record inclusion, names TBD.
- **Aggregation Level:** Selected date range; may be grouped by service type or other validated dimensions.
- **Unit:** Recorded trip records.
- **Interpretation:** Describes recorded trip volume in scope; it is not total demand or fulfilled-request rate.
- **Visualization:** KPI card with period and scope; trend line for comparison.
- **Data Limitation:** Duplicates, incomplete coverage, mixed services, or unclear grain can distort counts.
- **Validation:** Reconcile to approved source-scope counts; inspect distinctness/grain and group totals; document exclusions and unknown records.

#### KPI-02 — Average Daily Recorded Trips

- **Business Question:** Which day is busiest? When is demand highest? Is activity/demand changing?
- **Business Objective:** BO1 time-and-place placement; AO2 realized activity baseline.
- **Definition:** Mean number of in-scope recorded trips per eligible complete date in the period.
- **Formula:** N(T) / count(D), where D includes only dates eligible under an approved completeness rule.
- **Required Fields:** Validated trip date or timestamp, date coverage, approved trip count rule, calendar reference if used.
- **Aggregation Level:** Date, then selected period or segment.
- **Unit:** Recorded trips per eligible date.
- **Interpretation:** Normalizes a period’s total for the number of observed days; it does not normalize by supply or population.
- **Visualization:** Line chart or card with complete-date coverage.
- **Data Limitation:** A partially observed day or date gap makes the denominator misleading; trip count is realized activity.
- **Validation:** Reconcile daily counts to total count; verify dates included and exclusions; test that sum of daily counts equals N(T).

#### KPI-03 — Average Trips by Weekday

- **Business Question:** Which day is busiest? When is demand highest?
- **Business Objective:** BO1 and BO3; AO2 temporal baseline.
- **Definition:** Average daily N(T) for each weekday across eligible, comparable dates.
- **Formula:** For weekday q: sum of daily counts for q / number of eligible dates of q.
- **Required Fields:** Validated pickup date/time, calendar weekday, complete date coverage, approved trip grain.
- **Aggregation Level:** Weekday across a defined observation period; optional service/time segment.
- **Unit:** Recorded trips per observed weekday.
- **Interpretation:** Compares average activity per represented Monday, Tuesday, etc.; show the number of dates behind each mean.
- **Visualization:** Bar chart with observed-day counts; distribution plot if variability is material.
- **Data Limitation:** Holiday, seasonal, event, and incomplete-date differences can affect comparability.
- **Validation:** Recompute from daily totals; compare represented-date counts; verify weekday and time-zone logic.

#### KPI-04 — Average Fare per Recorded Trip

- **Business Question:** What is the average trip value?
- **Business Objective:** AO3 describe fare patterns; business use requires confirmation because fare is not inherently a dispatch outcome.
- **Definition:** Mean of an explicitly approved monetary amount among eligible records with a valid amount.
- **Formula:** Sum(aᵢ for i in Tₘ) / count(Tₘ).
- **Required Fields:** Validated trip grain; monetary amount field(s), currency/units, payment or amount definitions, approved inclusion/exclusion rule; actual names TBD.
- **Aggregation Level:** Trip, then selected period/segment.
- **Unit:** Currency per eligible recorded trip.
- **Interpretation:** Describes the chosen recorded amount; median and sample count should accompany the mean when skew or missingness matters.
- **Visualization:** Distribution/box plot or segment bars with metric definition shown.
- **Data Limitation:** Recorded fare is not automatically total passenger payment, operator revenue, driver income, or profit. Component mixing distorts meaning.
- **Validation:** Confirm amount definition with stakeholder/data owner; reconcile sums/counts to the defined population and inspect missing/invalid values later.

#### KPI-05 — Average Trip Distance

- **Business Question:** Supporting context for average trip value and route analysis.
- **Business Objective:** AO3 characterize trip performance; it is not itself vehicle demand.
- **Definition:** Mean validated trip distance for eligible records.
- **Formula:** Sum(dᵢ for valid-distance records) / count(valid-distance records).
- **Required Fields:** Trip grain, distance value and unit, inclusion rule; field name and semantics TBD.
- **Aggregation Level:** Trip, then period/service/zone pair as validated.
- **Unit:** Validated distance unit per trip.
- **Interpretation:** Summarizes distance for records with usable values; show median/distribution if skewed.
- **Visualization:** Histogram/box plot or summary by approved segment.
- **Data Limitation:** Mean can be sensitive to outliers, unit errors, missing values, and invalid records; it does not show actual road path.
- **Validation:** Confirm units and definition; compare calculated summaries with source documentation and later approved quality rules.

#### KPI-06 — Average Trip Duration

- **Business Question:** Supporting context for trip performance and potential capacity analysis.
- **Business Objective:** AO3; may inform service-time hypotheses but not supply capacity by itself.
- **Definition:** Mean elapsed duration for eligible trips where approved start/end events are valid.
- **Formula:** Sum(Δtᵢ for valid-duration records) / count(valid-duration records), where Δtᵢ = approved end time minus approved start time.
- **Required Fields:** Trip grain and two validated event timestamps with timezone and event definitions; actual columns TBD.
- **Aggregation Level:** Trip, then period/service/route if suitable.
- **Unit:** Minutes per eligible trip, if converted under an approved unit rule.
- **Interpretation:** Describes recorded elapsed trip duration for the defined population.
- **Visualization:** Distribution plot or median/mean trend by approved segment.
- **Data Limitation:** Invalid or missing timestamps, traffic context, and trip scope affect interpretation; duration is not request-to-pickup waiting time.
- **Validation:** Test timestamp ordering/timezone and recompute sample intervals after schema validation; reconcile included/excluded records.

#### KPI-07 — Trips by Hour

- **Business Question:** When is demand highest?
- **Business Objective:** BO1 and AO2 temporal baseline.
- **Definition:** Count of T grouped by an approved pickup-time hour bucket.
- **Formula:** For hour h: N(T where approved pickup-time bucket = h).
- **Required Fields:** Validated pickup timestamp, time zone, trip grain, date/period coverage.
- **Aggregation Level:** Hour of day; optionally hour by weekday/date/service.
- **Unit:** Recorded trips per bucket and period.
- **Interpretation:** Shows distribution of recorded pickups by hour, not unsatisfied requests or available vehicles.
- **Visualization:** Hourly line/bar chart or day-hour heatmap.
- **Data Limitation:** Combining all dates can mask weekday/seasonal differences; clock and timezone definitions matter.
- **Validation:** Compare bucket totals to N(T); test date rollover and timezone handling; ensure all intended hours are included.

#### KPI-08 — Trips by Weekday

- **Business Question:** Which day is busiest?
- **Business Objective:** AO2; an activity total for each weekday.
- **Definition:** Total recorded trips grouped by weekday across a specified period, reported together with observed-day count; distinguish from KPI-03 average per day.
- **Formula:** For weekday q: sum of daily N(T) for q; separately count eligible dates of q.
- **Required Fields:** Validated pickup date/time, calendar weekday, trip-grain rule, date coverage.
- **Aggregation Level:** Weekday over selected period; optional service segment.
- **Unit:** Recorded trips per weekday category.
- **Interpretation:** Period total can answer total recorded volume but is not a fair “typical day” comparison without KPI-03.
- **Visualization:** Bar chart with totals and a separate represented-date annotation.
- **Data Limitation:** Unequal number of weekdays, missing dates, and holidays affect raw totals.
- **Validation:** Reconcile categories to N(T), verify date counts, and compare total versus average-day ranking.

#### KPI-09 — Peak Pickup Hours

- **Business Question:** When is demand highest?
- **Business Objective:** BO1 placement review; AO2 temporal pattern.
- **Definition:** The approved hour or interval with the highest average recorded pickup count over comparable eligible periods.
- **Formula:** arg max over approved intervals h of mean daily count(h); if the user defines peak by total count instead, document that choice and its period effect.
- **Required Fields:** Validated pickup timestamp, eligible date coverage, approved interval and comparison definition, trip grain.
- **Aggregation Level:** Hour/interval across comparable dates; optionally weekday/service.
- **Unit:** Peak interval label plus recorded trips per comparable interval.
- **Interpretation:** Identifies a peak in recorded activity under the chosen definition, not a peak in total requests.
- **Visualization:** Heatmap with highlighted interval and comparison period.
- **Data Limitation:** Peak can shift with period choice, incomplete dates, seasonality, and service mix.
- **Validation:** Confirm interval and peak definition with stakeholder; verify date completeness and that selected value matches the underlying grouped counts.

#### KPI-10 — Recorded Pickups by Pickup Zone

- **Business Question:** Which pickup areas have the highest demand? (Existing Task 4 catalogue says “highest activity”; wording conflict noted below.)
- **Business Objective:** BO1 and BO2; AO2 geography baseline.
- **Definition:** Count and share of T assigned to each validated pickup zone.
- **Formula:** Zone count = N(T with pickup zone z); share = zone count / N(T with a known valid pickup zone).
- **Required Fields:** Validated pickup location identifier, maintained zone lookup, trip-grain rule, period; service type if needed.
- **Aggregation Level:** Zone and period; optional hour/day/service.
- **Unit:** Recorded trips and percent of known-zone records.
- **Interpretation:** Describes concentration of recorded pickups and can prioritize a coverage question.
- **Visualization:** Ranked zone bar chart and map, with unknown/unmapped locations visible.
- **Data Limitation:** Count is not demand, shortage, coverage, or vehicle requirement; zone areas and supply vary.
- **Validation:** Reconcile mapped and unmapped records to total; confirm lookup version and borough/zone relationships.

#### KPI-11 — Recorded Drop-offs by Drop-off Zone

- **Business Question:** Supporting context for Route Analysis and geography.
- **Business Objective:** AO4 describe flows; not a direct placement measure.
- **Definition:** Count and share of T assigned to each validated drop-off zone.
- **Formula:** Zone drop-offs = N(T with drop-off zone z); share = count / N(T with a known valid drop-off zone).
- **Required Fields:** Validated drop-off identifier, zone lookup, trip grain, date range.
- **Aggregation Level:** Drop-off zone and period.
- **Unit:** Recorded trips and share of known drop-off records.
- **Interpretation:** Describes trip destinations among recorded trips.
- **Visualization:** Ranked bar chart or destination map.
- **Data Limitation:** Does not indicate passenger requests, destination preference among unserved passengers, or vehicle supply.
- **Validation:** Reconcile known plus unknown destinations to N(T); confirm mapping and scope.

#### KPI-12 — Most Frequent Routes

- **Business Question:** What are the most frequently used routes?
- **Business Objective:** AO4 recurring origin-destination patterns.
- **Definition:** Count of T for each validated pickup-zone/drop-off-zone pair; route means endpoint pair unless a separate path source is approved.
- **Formula:** For pair (o,d): N(T where pickup=o and drop-off=d); rank descending within stated period.
- **Required Fields:** Validated pickup and drop-off identifiers, zone lookup, trip grain, period and service scope.
- **Aggregation Level:** Origin-destination zone pair.
- **Unit:** Recorded trips per pair.
- **Interpretation:** Ranks common endpoint pairs, not road routes or fastest/effective paths.
- **Visualization:** OD matrix, ranked pair table, or endpoint flow map.
- **Data Limitation:** Zone pairs omit path, travel time, traffic, and unmet demand; sparse-pair ranking may be unstable.
- **Validation:** Check endpoint mapping, unknown codes, total pair reconciliation, and rank reproducibility.

#### KPI-13 — Week-over-Week Recorded Trip Growth

- **Business Question:** Is demand increasing or decreasing? (Existing Task 4 catalogue says “Is activity increasing or decreasing?”; wording conflict noted below.)
- **Business Objective:** BO3 review planning assumptions; AO4 weekly patterns.
- **Definition:** Percent change in N(T) between two adjacent complete, comparable calendar weeks.
- **Formula:** 100 × (N(T)_current_week − N(T)_prior_week) / N(T)_prior_week, only if both weeks are eligible and prior-week count > 0.
- **Required Fields:** Validated trip date/time and grain, continuous date coverage, week boundary, complete-week rule, optional service/zone dimensions.
- **Aggregation Level:** Calendar week; optional service/zone.
- **Unit:** Percent change and trip-count difference.
- **Interpretation:** Change in recorded trips, not necessarily change in customer demand.
- **Visualization:** Weekly line chart and change annotation with partial weeks flagged.
- **Data Limitation:** Partial weeks, gaps, seasonality, events, reporting changes, and denominator zero can invalidate the comparison.
- **Validation:** Reconcile weekly totals to daily totals; verify complete periods and formula edge cases; compare like-for-like duration.

#### KPI-14 — Recorded Trip Distribution by Borough

- **Business Question:** Supporting geographic context for pickup-zone or drop-off-zone analysis.
- **Business Objective:** BO2 geographic coverage context; AO2.
- **Definition:** Count and share of T associated with each borough through a validated zone-to-borough mapping. Pickup and drop-off distributions should be separate measures.
- **Formula:** For borough b: N(T mapped to b) / N(T with a valid borough mapping), reported with count and unknown/unmapped count.
- **Required Fields:** Validated pickup or drop-off zone, maintained zone-to-borough reference, trip grain, period.
- **Aggregation Level:** Borough and period; pickup and destination reported separately.
- **Unit:** Recorded trips and share.
- **Interpretation:** Describes geographic distribution of recorded endpoints under the mapping version.
- **Visualization:** Borough bar chart or map.
- **Data Limitation:** Borough-level aggregation can hide zone differences and does not measure service adequacy or population-normalized access.
- **Validation:** Verify mapping version and reconciliation of mapped plus unmapped trips; compare borough totals to zone totals.

### KPIs Requiring Additional Operational Data

These may be more decision-relevant for operational success than realized-trip counts, but cannot be calculated from the current trip inventory alone unless later source validation confirms the needed fields.

#### KPI-A1 — Eligible Request Volume

- **Business Question:** When is demand highest? Where might additional vehicles be needed?
- **Business Objective:** BO1 and AO5.
- **Definition:** Count of unique eligible service requests by requested time and location, under a stakeholder-approved request lifecycle.
- **Formula:** Count of unique request identifiers in the agreed request population, grouped by request interval and area.
- **Required Fields:** Request identifier, request timestamp, requested pickup area, request/service type, eligibility and outcome; all unconfirmed.
- **Aggregation Level and Unit:** Request, hour/area; eligible requests.
- **Interpretation and Visualization:** Actual request signal; hourly/area heatmap.
- **Data Limitation:** Requires complete capture of requests and clear treatment of duplicates, cancellations, and repeated attempts.
- **Validation:** Reconcile request lifecycle totals with the source owner and dispatch records.

#### KPI-A2 — Request Fulfillment Rate

- **Business Question:** Where are additional vehicles needed? What service outcomes should a pilot protect?
- **Business Objective:** BO1/BO2/AO5.
- **Definition:** Share of eligible requests fulfilled within the agreed outcome definition.
- **Formula:** Eligible requests classified as fulfilled / all eligible requests. Define whether the denominator includes cancellations, duplicates, or requests outside service scope.
- **Required Fields:** Request ID, request and outcome events, eligibility, service type, time/location, approved fulfillment rule.
- **Aggregation Level and Unit:** Request aggregated by period/area/service; percent.
- **Interpretation and Visualization:** Service outcome rate with denominator and non-fulfilled categories visible; trend or segmented bars.
- **Data Limitation:** Cannot be calculated from completed trip records alone; outcome coding and request capture may be incomplete.
- **Validation:** Reconcile every request to an allowed lifecycle state; agree numerator/denominator and exclusions with business and data owners.

#### KPI-A3 — Request-to-Pickup Wait Time

- **Business Question:** Where might additional vehicles be needed?
- **Business Objective:** BO1/BO2/AO5.
- **Definition:** Elapsed time from a defined eligible request event to the corresponding service pickup event.
- **Formula:** Median (and a stakeholder-selected upper percentile) of pickup timestamp − request timestamp for matched eligible fulfilled requests; non-fulfilled requests reported separately.
- **Required Fields:** Request ID/time, matched pickup or service-start time, outcome, timezone, eligibility; unconfirmed.
- **Aggregation Level and Unit:** Request, summarized by period/area/service; minutes.
- **Interpretation and Visualization:** Distribution or percentile trend with matched population size.
- **Data Limitation:** Fulfilled-only wait excludes unserved requests and may bias apparent performance; timestamp boundaries need approval.
- **Validation:** Check event matching, timestamp ordering, units, missing/unmatched requests, and consistency with operational definitions.

#### KPI-A4 — Eligible Available Vehicle Hours and Coverage

- **Business Question:** Where might additional vehicles be needed?
- **Business Objective:** BO1/BO2/AO5.
- **Definition:** Time that service-eligible vehicles are recorded as available in a location or operating area; coverage rules require owner approval.
- **Formula:** Sum of validated eligible-available status durations by time/area. Do not infer availability from absence of trips.
- **Required Fields:** Vehicle identifier, status and status timestamps, eligible service type, location, shift/maintenance exceptions, approved coverage geography; unconfirmed.
- **Aggregation Level and Unit:** Vehicle-hour by area/period; counts or hours.
- **Interpretation and Visualization:** Separate supply layer against requests and service outcomes; coverage thresholds only after approval.
- **Data Limitation:** Status latency, location quality, eligibility, and overlapping status intervals may distort supply.
- **Validation:** Reconcile status durations to shifts and fleet records; confirm state definitions and coverage rules.

#### KPI-A5 — Vehicle Utilization / Capacity Gap (Gated Candidates)

- **Business Question:** Where are additional vehicles needed?
- **Business Objective:** BO1/BO3/AO5, with BO2 guardrails.
- **Definition:** Utilization compares approved productive/occupied vehicle time with eligible available time. A capacity gap compares serviceable request load with validated capacity for the same time/location/service scope.
- **Formula:** Utilization = approved productive vehicle time / eligible available vehicle time. Capacity gap has no valid formula until the operator’s service-capacity unit, time horizon, queueing/turnaround, eligibility and coverage rules are defined; do not subtract raw request counts from raw vehicle counts.
- **Required Fields:** Vehicle status and shifts, trip occupancy or service time, request/outcome events, eligibility, service rules, location/time, repositioning and coverage; all unconfirmed.
- **Aggregation Level and Unit:** Vehicle-period/area; percent for utilization. Capacity gap unit must be defined by business owner.
- **Interpretation and Visualization:** Use as a decision aid with service and accessibility guardrails, not as an automatic fleet-addition recommendation.
- **Data Limitation:** Trip-only records cannot establish vehicle availability, idle time, service capacity, causal impact, or required fleet size.
- **Validation:** Business and operations owners approve definitions; reconcile vehicle-time denominators and request/service capacity; pilot evaluation required before claiming impact.

## KPI Prioritization

| Category | Candidate contents | Rationale |
|---|---|---|
| Core KPIs / descriptive baseline | KPI-01, KPI-02, KPI-03, KPI-07, KPI-08, KPI-09, KPI-10, KPI-12, KPI-13 | Directly supports an initial description of recorded activity for the seven questions after schema, grain, completeness, and definitions validate. These are not actual demand or capacity KPIs. |
| Supporting Metrics | KPI-04, KPI-05, KPI-06, KPI-11, KPI-14 | Adds fare, trip-performance, destination, and borough context; use when it changes a business interpretation. |
| Exploratory Metrics | Distribution and segmentation views of fare, distance, duration, route, weekday/hour, zone, and borough measures | Used to understand variation, outliers, or hypotheses after data quality and scope are validated; not automatically promoted to KPI status. |
| KPIs Requiring Additional Data | KPI-A1 through KPI-A5 | Needed for actual request, fulfillment, wait, supply, utilization, coverage, and capacity conclusions. Inventory does not confirm the sources or definitions. |

For operational decisions, no KPI is primary until the decision owner validates what success means. A sensible future framework is one approved service outcome (for example, fulfillment or wait), a small number of drivers (request volume, eligible supply), and explicit guardrails (coverage/accessibility, cost or repositioning). The appropriate choice depends on validated data and operating context; no targets are set here.

## Open Definition and Status Issues

1. **Business Question wording:** The Task 5 instructions list “Which pickup areas have the highest demand?”, “Is demand increasing or decreasing?”, and “Where are additional vehicles needed?” The existing Task 4 catalogue instead says “highest activity,” “activity increasing or decreasing,” and “Where might additional vehicles be needed?” Several other question titles also differ slightly. This KPI document follows the exact seven-wording set in the Task 5 instructions. Resolve the canonical wording before final approval; prior files were not changed.
2. **Task approval/status:** The checklist marks Tasks 1–4 checked, but the tracker and project_status.md record only Tasks 1–2 complete (2/100). Task 3/4 narrative documents say review is pending, while the current request describes Task 3 as approved and Task 4 as completed. These records conflict; this catalogue does not silently reconcile them.
3. **Metric semantics:** Fare/value, the meaning of “demand,” peak interval, completed trip grain, eligibility, and borough mapping require stakeholder/source approval.
4. **Schema/data:** No actual field names, row counts, or data-quality findings are asserted.

## Exercise and Approval

The Task 5 learning guide in docs/phase_guides/phase_01_task_05_required_kpis.md includes a blank KPI-definition exercise. The user must define and defend selected KPIs; this catalogue is a reference, not a completed exercise. Task 5 remains unapproved until the exercise and definitions are reviewed.


