# Phase 1 – Task 5: Define Required KPIs

**Status: In progress — KPI catalogue drafted; learner exercise, metric-owner validation, and user review pending.**  
**Related file:** docs/required_kpis.md. This guide explains how to select and validate measures; it does not analyze the taxi dataset.

## Project decision and evidence boundary

The project aims to give the Lead Dispatcher better evidence for reviewing time-and-place vehicle placement while considering service coverage. The role is named in the project brief, but the person, employer, decision rights, workflow, approved success measures, and operating targets remain to validate. The Task 2 objectives propose time/place planning, geographic/accessibility coverage, and repeatable planning; their targets are not approved.

The KPI catalogue uses the seven Business Questions given in the current Task 5 instructions. The existing Task 4 catalogue uses different wording for several questions. The discrepancy is listed in docs/required_kpis.md and must be resolved before final cross-document approval. Do not change the official checklist or treat wording changes as new tasks.

No local schema, columns, data rows, distributions, or KPI results were inspected. All metrics are candidates. Completed-trip records must be described as recorded or realized trips unless a validated source supports a different meaning. They cannot alone measure all customer requests, unmet demand, vehicle availability, waiting time, utilization, or capacity.

## A. KPI Fundamentals

### What is a KPI?

A Key Performance Indicator is a defined measure used to evaluate progress toward an important objective or decision outcome. A KPI is useful only when a responsible stakeholder can interpret it and take, prioritize, or review an action based on it. A number does not become a KPI merely because it is available in a table or displayed prominently.

For this project, a count of recorded trips may be a useful baseline measure. It is not automatically a KPI of taxi demand or dispatch performance. The distinction depends on the business definition and evidence source.

### KPI, metric, measure, and target

| Term | Meaning | Taxi example |
|---|---|---|
| Measure | A value calculated from data under a definition | Number of in-scope recorded pickup records for an hour |
| Metric | A measure interpreted for a stated population, period, unit, and business context | Average recorded pickups per comparable weekday evening |
| KPI | A metric selected to track an important outcome or decision | A stakeholder-approved request fulfillment rate, if request/outcome records exist |
| Target | A threshold or desired value for a KPI during a period | An operator-approved service target set after a baseline and policy review |

Targets are separate decisions from metric selection. Do not invent a percentage improvement, wait-time threshold, coverage minimum, or review cadence. Set targets only with an accountable business owner, after the definition, baseline, constraints, and evidence are understood.

### Leading and lagging indicators

A leading indicator may signal an input or condition that precedes an outcome; a lagging indicator records an outcome after it occurs. The distinction depends on time and decision context.

- **Potential leading examples:** eligible vehicle availability by hour, request volume, or a planned shift allocation—only if sources and definitions are validated.
- **Potential lagging examples:** completed trips, fulfilled requests, and realized wait time for an elapsed period.

Historical trip counts are not automatically leading indicators of future demand. They may help form a hypothesis, but predictiveness requires separate validation and forecasting scope.

### Operational and strategic KPIs

Operational KPIs support near-term actions such as reviewing a shift, coverage period, or service exception. Strategic KPIs support longer-term resource or policy review. A time-and-zone activity view may support an operational conversation; a sustained, validated service outcome may support strategic planning. One metric can serve both only if its time horizon, grain, and action are appropriate.

### Descriptive and diagnostic measures

A **descriptive** measure states what was recorded: for example, completed trips by hour. A **diagnostic** measure helps explain why an outcome changed: for example, requests compared with eligible available capacity and wait outcomes. Trip counts alone are descriptive; they do not diagnose whether service was short-staffed or whether a placement decision caused a change.

### Characteristics of a good KPI

A good KPI has:

- a clear decision, business objective, owner, and intended cadence;
- an unambiguous definition, population, grain, period, unit, numerator, and denominator;
- an authoritative and sufficiently complete source;
- a plausible link to an outcome the owner can influence;
- reproducible calculations and validation checks;
- visible limitations and appropriate segmentation;
- guardrails against improving the metric while harming another service outcome;
- a target only when an owner and credible baseline support it.

Do not over-select. A future operating scorecard may need one primary service outcome, a few diagnostic drivers, and guardrails. The exact set is blocked on stakeholder and source validation. The catalogue’s many candidates cover the official analytical questions; they are not all recommended as executive headline KPIs.

### Link each KPI to an objective

For each candidate, ask: What objective does it support? Which stakeholder will use it? What decision changes if it moves? Can the data represent the concept? What could go wrong if the KPI improves? If these links cannot be explained, keep the measure exploratory or remove it from the scorecard.

## B. How to Use the KPI Catalogue

The file docs/required_kpis.md contains the full structured definitions. It includes all 14 requested recorded-trip candidate measures plus operational candidates requiring additional data. Each card records the business question, objective, definition, formula, required fields, aggregation level, unit, interpretation, visualization, limitations, and validation method.

### Formula and denominator discipline

- Count records only after the data grain and eligibility rules are approved.
- For an average, state who or what enters the numerator and denominator. For example, average fare is total approved fare amount divided by trips with a valid fare amount; it is not a simple average of pre-aggregated averages.
- For rates, pool numerator and denominator before calculating a group rate; do not average subgroup rates without appropriate weighting.
- For percentage change, define current and comparison periods and report “not calculable” for an invalid or zero denominator.
- For hourly/day averages, use comparable and sufficiently complete periods; display coverage.
- Keep missing or unknown values visible. Missing is not zero.
- State timezone, currency, distance units, and any approved event boundaries.

### KPI categories

- **Core KPIs / descriptive baseline:** Candidate measures directly supporting the official question set, such as recorded trip count, activity by hour/day/zone, route pairs, and weekly recorded-trip change. They are core baseline measures, not confirmed demand or operating outcomes.
- **Supporting Metrics:** Fare, distance, duration, destinations, and borough distribution; include when they help interpret a decision.
- **Exploratory Metrics:** Distribution and segment views used to learn about variation or test a hypothesis after data validation. Do not promote them to the scorecard without a decision owner.
- **KPIs Requiring Additional Data:** Eligible request volume, request fulfillment, request-to-pickup wait, available vehicle-hours, coverage, utilization, and capacity gap. The inventory does not confirm these inputs.

### Primary, drivers, and guardrails

The actual operational scorecard cannot be approved yet. A possible future structure—not a final recommendation—is:
- one service outcome such as fulfillment or wait, if valid request/outcome data exist;
- diagnostic drivers such as eligible request volume and available vehicle-hours;
- service guardrails for coverage, accessibility, eligibility, and cost/repositioning.

A trip-activity baseline may help target an investigation but should not be used as a substitute for the actual service outcome.

## C. Eight Realistic Taxi-Operation Scenarios

All scenarios are hypothetical. They are exercises, not findings or confirmed facts about an operator.

1. **Peak shift review**
   - **Decision user:** Lead Dispatcher (project-defined; authority unvalidated).
   - **Question:** When is demand highest?
   - **Candidate measures:** Recorded trips by hour; request volume and eligible supply if available.
   - **Decision use:** Choose a period for coverage review.
   - **Limit:** Completed trips alone may understate requests that were not served.

2. **Weekday schedule comparison**
   - **Decision user:** Potential Operations Manager.
   - **Candidate measures:** Total and average daily recorded trips by weekday; observed-day count.
   - **Decision use:** Review recurring schedule assumptions.
   - **Limit:** Holidays, missing dates, and unequal weekday counts distort totals.

3. **Fare definition review**
   - **Decision user:** Potential Business Management.
   - **Candidate measures:** Mean and median of an approved fare amount per eligible trip.
   - **Decision use:** Decide whether fare mix merits a separate business review.
   - **Limit:** A recorded fare is not automatically revenue, profit, or total passenger payment.

4. **Pickup-zone activity**
   - **Decision user:** Lead Dispatcher.
   - **Candidate measures:** Recorded pickups and share by validated zone.
   - **Decision use:** Prioritize zones for operational questions.
   - **Limit:** A high count does not prove shortage or unmet need.

5. **Vehicle eligibility**
   - **Decision user:** Potential Fleet Manager.
   - **Candidate measures:** Eligible available vehicle-hours and requests by location, only if those sources exist.
   - **Decision use:** Determine whether a proposed placement is feasible.
   - **Limit:** A trip file alone does not show current vehicle status or legal/service eligibility.

6. **Recurring route patterns**
   - **Decision user:** Potential dispatcher or operations user.
   - **Candidate measures:** Completed trips by pickup/drop-off zone pair.
   - **Decision use:** Identify recurring endpoint flows for review.
   - **Limit:** Zone pairs are not road paths, travel times, or capacity need.

7. **Weekly change**
   - **Decision user:** Potential planning manager and driver representatives.
   - **Candidate measures:** Weekly recorded trips and week-over-week change on complete comparable weeks.
   - **Decision use:** Decide whether to investigate planning assumptions.
   - **Limit:** A change may reflect events, seasonality, supply, or reporting, not demand or policy impact.

8. **Capacity and coverage review**
   - **Decision user:** Lead Dispatcher plus a potential operations/compliance reviewer.
   - **Candidate measures:** Fulfillment, wait, eligible supply, coverage and accessibility guardrails.
   - **Decision use:** Evaluate whether a pilot or data request is warranted.
   - **Limit:** Requires request, outcome, supply, eligibility, and policy data; trip counts alone cannot estimate required vehicles.

## D. Knowledge Assessment

Answer before reading the key.

1. What makes a measure a KPI rather than simply a number?
2. Distinguish a measure, metric, KPI, and target.
3. Give one possible leading and one lagging indicator for dispatch planning, and state a condition needed to use each.
4. Why are total recorded trips not a direct measure of total demand?
5. What must be defined before calculating average fare?
6. Why can averaging daily averages produce the wrong overall average?
7. What makes “available vehicle-hours” a denominator that needs careful validation?
8. How should an analyst handle a zero prior-week denominator in a growth calculation?
9. Why could high recorded pickup volume coexist with sufficient vehicle supply?
10. What extra evidence is needed to evaluate request fulfillment?
11. What is a guardrail, and name one appropriate service guardrail for this project.
12. Why should missing zone records not automatically be assigned to zero or dropped?
13. How can a KPI be improved in a misleading way?
14. Which candidate measures in this project are descriptive rather than diagnostic?
15. Why is a numerical target deferred until after baseline and stakeholder review?

### Answer Key

1. It is tied to an important objective or decision, has a validated definition and owner, and informs action or review.
2. A measure is a calculated value; a metric adds defined context; a KPI is selected to track an important outcome; a target is the desired threshold for that KPI.
3. Request volume or eligible availability may lead an outcome if sources are timely and validated; fulfilled requests or realized wait may lag, if event definitions and matching are reliable.
4. Trip records describe completed/realized service and omit requests that were not completed.
5. Which amount is meant, currency/units, trip population, included components, exclusions, and treatment of missing/invalid values.
6. Subgroups with different denominators would receive equal weight; pool numerators and denominators for the overall rate/mean.
7. Vehicle status, eligibility, time boundaries, overlaps, shifts, and location rules determine whether recorded time represents true available capacity.
8. Mark percentage change not calculable; show counts and use another valid comparison if useful.
9. Many pickups can be served by many available vehicles; count alone says nothing about supply or unmet requests.
10. A complete eligible-request population and request outcomes including fulfillment and unfulfilled categories under approved definitions.
11. A measure that prevents an optimization from harming another important outcome; for example, maintain agreed geographic or accessible-service coverage.
12. Unknown can represent missing mapping, out-of-scope geography, or capture defects; show it and validate before exclusions.
13. It could increase average trips by serving already busy zones while reducing required coverage elsewhere.
14. Recorded trips by hour, weekday, pickup/drop-off zone, route endpoint pair, fare, distance, duration, and weekly changes are descriptive until joined to operational drivers.
15. Targets require a meaningful baseline, feasible operating levers, service commitments, risk tolerance, and an accountable approving stakeholder.

## E. Data Analyst Interview Preparation

These are professional practice answers, not claims that the project has conducted interviews or calculated results.

1. **How do you choose KPIs for an operations project?**  
   I start from the decision and objective, then identify one outcome, its drivers, and guardrails. I validate the definition, population, denominator, source, cadence, and owner before proposing it as a KPI.
2. **How do you distinguish demand from recorded activity?**  
   Recorded completed trips show realized service. Demand requires suitable request data and an agreed lifecycle that includes unfulfilled or cancelled requests where relevant. I label proxies explicitly.
3. **What would you use to measure taxi demand?**  
   I would first seek request-level records with timestamps, locations, service type, eligibility, and outcome. If those are unavailable, I would report completed-trip activity as a proxy and say what it cannot show.
4. **How would you define an average fare KPI?**  
   I would confirm the monetary concept and denominator, then define currency, included components, trip population, exclusions, and missing-value handling. I would report distribution and count as well as the mean.
5. **How do you guard against KPI gaming or unintended harm?**  
   Pair the primary outcome with guardrails such as coverage or accessibility, review by relevant segments, and agree on definitions and ownership before use.
6. **What do you do when a field needed for a KPI is missing?**  
   I do not substitute an unrelated field. I document the gap, use only a clearly labeled supported measure, and identify the source/owner needed to close it.
7. **How do you validate a KPI calculation?**  
   I check grain, definition, denominator, units, edge cases, source reconciliation, subgroup-to-total consistency, and reproducibility. Business and data owners validate meaning and lineage.
8. **Why avoid setting targets before profiling?**  
   Without a baseline, data quality, operating constraints, and target owner, a threshold is arbitrary and may reward harmful trade-offs.
9. **Which KPI might support capacity planning?**  
   A valid fulfillment or wait measure paired with eligible vehicle availability and coverage guardrails could support it. Completed trips alone cannot establish capacity need.
10. **How do you explain limitations to a senior stakeholder?**  
    I state what the metric measures, what it omits, and which decision it can safely inform. I offer the strongest narrower conclusion and the additional evidence needed for the broader claim.

## F. Practical Exercise: Define and Defend KPIs

Do not copy a completed definition from the catalogue. Choose three official Business Questions, including Capacity Planning, and independently propose a KPI for each. At least one must be a recorded-trip baseline metric and at least one must be a KPI requiring additional data. Explain why each matters to the business and what could make it misleading.

| KPI ID | Official Business Question | Business Objective | KPI name | Definition | Formula and variables | Required fields (names TBD) | Grain / unit | Leading or lagging; operational or strategic | Interpretation / decision | Visual | Limitation / guardrail | Validation plan / target owner |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Exercise 1 |  |  |  |  |  |  |  |  |  |  |  |  |
| Exercise 2 |  |  |  |  |  |  |  |  |  |  |  |  |
| Exercise 3 — Capacity Planning |  |  |  |  |  |  |  |  |  |  |  |  |

For each, add a short rationale: **Why does this KPI matter? What action could change if it moves? What evidence would be insufficient? What guardrail prevents a harmful interpretation? What must be validated before it is reported?**

## G. Task 5 Review Criteria

Task 5 remains incomplete until the user submits the exercise and the catalogue is reviewed. Review checks include:

- All candidate metrics requested by the task are addressed in docs/required_kpis.md.
- Each catalogue entry includes all required definition fields and a validation method.
- Formula variables, denominator, grain, unit, and limits are explicit.
- Additional-data KPIs are not presented as calculable from trip records alone.
- KPI categories distinguish descriptive baselines, supporting/exploratory measures, and operational KPIs blocked on additional data.
- The Task 4 wording discrepancy is resolved or clearly accepted by the user.
- No unsupported target, result, field, or stakeholder approval is claimed.
- The learner can justify the selected KPIs and guardrails.
- The user approves before Task 5 is marked complete.

## Study Sequence

1. Read KPI versus metric/measure/target, then leading/lagging and descriptive/diagnostic sections.
2. Study the catalogue’s formulas and denominator rules.
3. Compare the eight scenarios and identify which are answerable from trip-only evidence.
4. Complete the three-KPI exercise independently.
5. Answer the assessment and review the answer key.
6. Submit the exercise for review. Task 6 documentation does not mark Task 5 complete.
