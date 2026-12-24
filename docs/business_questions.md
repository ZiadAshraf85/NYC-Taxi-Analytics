# NYC Taxi Analytics — Business Questions Catalogue

**Status: Draft for review — Task 4 is in progress. KPI definitions and data requirements are proposed; the exercise and approval are pending.**

## Purpose and evidence boundary

This catalogue preserves the seven official Business Questions. They connect the Task 2 decision-support problem—vehicle placement and service coverage—to future analysis. They are not findings, approved KPIs, or evidence that the local files contain the necessary fields.

The project brief names the Lead Dispatcher as the primary project-defined stakeholder. Operations Manager, Fleet Manager, Business Management, and Drivers are potential roles only; their existence, needs, and authority are unvalidated. Actual schema, field names, record grain, and source coverage have not been inspected for this task.

Required data below are stated as business concepts. Validate the actual fields and definitions in the later data-understanding task. A completed trip represents realized service; it does not automatically represent total demand, an unmet request, live vehicle supply, or a capacity gap.

## Official Project Business Questions

The wording and order below are preserved exactly from the project instructions.

### 1. When is demand highest? — Peak Hours.

- **Business context:** The Lead Dispatcher may need to know which periods merit coverage review.
- **Why it matters:** A recurring time pattern may inform shift or planning discussions.
- **Decision supported:** Which periods should receive closer placement or coverage review?
- **Analytical question:** How do validated realized pickups vary by approved time interval and comparable date, and can requests and eligible supply be compared if available?
- **Candidate KPI:** Realized pickups by interval and share of period total; “peak” and its time bucket need stakeholder agreement.
- **Required data:** Validated trip grain, pickup date/time, comparable-date calendar, optional service type; request time and eligible supply if available.
- **Expected output:** Time-of-day/day-type baseline with definitions and period coverage visible.
- **Limitations:** Trips are not total demand or live supply. Seasonality, events, reporting gaps, and service mix may affect patterns.

### 2. Which day is the busiest? — Weekday Analysis.

- **Business context:** A planning stakeholder may compare weekdays and weekends.
- **Why it matters:** Fair comparisons may inform recurring schedule review.
- **Decision supported:** Which day types warrant planning or coverage review?
- **Analytical question:** What are total and average realized pickups per observed weekday under comparable date coverage?
- **Candidate KPI:** Average realized pickups per observed day of week; show total and represented-day counts.
- **Required data:** Validated pickup date/time and date coverage; holiday/event context and service type if relevant.
- **Expected output:** Weekday comparison with represented-day counts and variability context.
- **Limitations:** Raw totals can be biased by unequal weekday counts, missing dates, holidays, or unusual events. Realized trips do not establish unmet need.

### 3. What is the average trip value? — Average Fare.

- **Business context:** Fare records may describe a financial characteristic of trips; decision purpose is unvalidated.
- **Why it matters:** Monetary components and trip mix vary; a single average can hide skew.
- **Decision supported:** Whether a defined fare pattern merits further business review.
- **Analytical question:** What are the mean and median of the approved monetary amount per eligible trip?
- **Candidate KPI:** Mean recorded fare per eligible completed trip, with median and trip count. Define base fare, total passenger payment, or other intended amount.
- **Required data:** Validated trip grain, actual monetary field(s), currency/units, inclusion and payment definitions; field names TBD until schema review.
- **Expected output:** Fare distribution and segment comparison with metric definition.
- **Limitations:** Recorded fare is not automatically passenger total, operator revenue, driver income, or profit. Do not combine tips, tolls, taxes, or surcharges without an approved definition.

### 4. Which pickup areas have the highest activity? — Pickup Zone Analysis.

- **Business context:** Spatial patterns may guide which areas to review for coverage.
- **Why it matters:** Citywide totals can hide local variation.
- **Decision supported:** Which pickup areas merit further review?
- **Analytical question:** How many validated realized pickups occur in each approved zone during comparable periods?
- **Candidate KPI:** Realized pickup count and share by zone; rate only if its denominator is valid.
- **Required data:** Validated pickup identifier, zone reference, pickup time, inclusion rules, optional service type; request/supply/coverage data for need claims.
- **Expected output:** Ranked zone summary and map with period filters.
- **Limitations:** High activity does not prove shortage; low activity does not prove low need. Zone size, eligibility, supply, and completeness can differ.

### 5. Which routes are most frequently used? — Route Analysis.

- **Business context:** Origin-destination patterns can describe recurring trip flows.
- **Why it matters:** Pickup-only analysis omits destinations.
- **Decision supported:** Which recurring zone-to-zone flows merit further investigation?
- **Analytical question:** Which validated pickup-zone/drop-off-zone pairs have the most completed trips in the period?
- **Candidate KPI:** Realized trips by origin-destination zone pair and share.
- **Required data:** Validated pickup and drop-off identifiers, zone reference, trip grain, date range, service type if relevant.
- **Expected output:** Ranked OD table, matrix, or endpoint flow view.
- **Limitations:** Zone endpoints do not reveal actual roads, route, travel time, or efficiency. Counts do not prove need.

### 6. Is activity increasing or decreasing? — Weekly Growth.

- **Business context:** Stakeholders may want to know whether recorded activity is changing.
- **Why it matters:** A sustained shift may prompt a planning review.
- **Decision supported:** Should the organization investigate a trend or retain assumptions?
- **Analytical question:** How does realized-trip volume vary across complete comparable weeks?
- **Candidate KPI:** Weekly realized-trip count and week-over-week change with coverage and context.
- **Required data:** Validated trip date/time, continuous coverage, week boundaries, inclusion rules, optional service/area data, material context.
- **Expected output:** Weekly trend with incomplete periods marked.
- **Limitations:** This is not necessarily demand growth. Gaps, partial weeks, seasonality, events, service mix, and reporting changes may mislead; correlation is not causation.

### 7. Where might additional vehicles be needed? — Capacity Planning.

- **Business context:** Core placement question; “needed” must mean an operator-defined capacity or service gap, not just high trip counts.
- **Why it matters:** Capacity decisions affect responsiveness, coverage, and cost.
- **Decision supported:** Where and when should an authorized operator review adding, repositioning, or protecting eligible capacity?
- **Analytical question:** Where/when do valid requests or service obligations exceed eligible available capacity or an approved threshold?
- **Candidate KPI:** Capacity gap or service-level measure only with valid request, outcome, availability, eligibility, and time/location definitions. Realized trips are context, not a capacity-gap KPI.
- **Required data:** Request events/outcomes; timestamps and locations; eligible vehicle availability; driver/vehicle shifts; service rules; wait/response time; coverage requirements. The inventory does not confirm these sources.
- **Expected output:** Time-area evidence separating requests, eligible supply, outcomes, and guardrails; perhaps an approved pilot evaluation.
- **Limitations:** Trip files alone cannot establish unmet demand, live supply, a capacity gap, or causal benefit from added vehicles.

## Provisional Prioritization

These planning judgments are assumptions, not measured results or schema findings.

| Official question | Provisional priority | Reason / gate |
|---|---|---|
| When is demand highest? — Peak Hours. | Early descriptive baseline | Relevant to placement timing if timestamp and date coverage validate; call trips realized activity unless request data exist. |
| Which day is the busiest? — Weekday Analysis. | Early descriptive baseline | Supports schedule review if dates are comparable and average-per-day is defined. |
| What is the average trip value? — Average Fare. | Secondary, decision-dependent | Confirm business purpose and fare definition; not automatically a dispatch measure. |
| Which pickup areas have the highest activity? — Pickup Zone Analysis. | Early descriptive baseline | Useful for geographic review if locations validate; not proof of shortage. |
| Which routes are most frequently used? — Route Analysis. | Supporting | Requires validated endpoints; zone pairs are not street paths. |
| Is activity increasing or decreasing? — Weekly Growth. | After date-coverage checks | Needs complete comparable weeks and context. |
| Where might additional vehicles be needed? — Capacity Planning. | Highest strategic relevance; analysis gated | Discover required data now; conclusions need requests, eligible supply, outcomes, and guardrails. |

## Supporting Questions

The seven official questions remain the core catalogue. These optional additions are separate and should be retained only if they affect a decision:

1. **How do realized trip patterns differ by service type?** Helps avoid treating service models and eligibility rules as interchangeable; needs validated service definitions.
2. **Do weekday and peak-hour patterns differ by pickup area?** Reveals whether citywide averages hide local timing; needs adequate timestamp and location coverage.
3. **Where request and supply data exist, how do trips compare with requests and eligible availability?** Adds responsiveness context; requires aligned records and does not establish causality by itself.

These questions do not modify the official checklist or add tasks.

## Data and Interpretation Rules

- Call trip counts completed or realized trips unless a validated source supports another definition.
- Do not call them total demand, unmet demand, fulfilled requests, or available capacity without the matching operational evidence.
- Do not infer a zone needs more vehicles from trips alone.
- Historical trips do not show current availability.
- Correlated or before/after changes do not establish causality without a credible evaluation design.
- Average fare, busiest weekday, peak period, and weekly growth require explicit populations, definitions, periods, denominators, and coverage checks.
- KPIs remain candidates until the business owner approves meaning and the data owner validates source data.

## Review Status

Task 4 is a draft. The catalogue exercise must be submitted and reviewed before completion. Task 3 remains unchecked pending its review and exercise. The checklist and tracker are unchanged. No dataset rows or schemas were inspected, and no cleaning, transformation, or analysis was performed.
