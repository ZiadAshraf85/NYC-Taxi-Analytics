# Phase 1 – Task 4: Define Business Questions

**Status: In progress — learning guide drafted; catalogue exercise and user review pending.**  
**Scope:** Requirements and learning documentation only. No taxi dataset rows, schemas, or statistics were examined.

## Project context and evidence boundary

The official project instructions contain seven core Business Questions. They are preserved verbatim here and in docs/business_questions.md. Task 2 frames this work as decision support for vehicle placement and service coverage; it does not establish that current operations are failing. Task 3 names the Lead Dispatcher as the primary project-defined role. Operations Manager, Fleet Manager, Business Management, and Drivers are potential stakeholders only; their needs and authority are unvalidated.

The local file inventory is not a schema inspection. Data requirements below are described by business meaning, not assumed column names. Validate actual field names, definitions, record grain, completeness, and sources in the appropriate later task. Every KPI below is a candidate until its definition, source, owner, and decision use are approved.

## A. Business Questions Fundamentals

### What is a Business Question?

A Business Question states what a decision-maker needs to understand to choose an action, set a priority, monitor an outcome, or manage a risk. It expresses the business concern in operational language. “When is demand highest?” asks about timing; it does not prescribe a chart, query, or column.

A useful question identifies an audience and decision context. Its answer should be capable of changing, confirming, or ruling out an action. If no plausible action follows from the answer, it may be interesting but is not yet a business requirement.

### Why Business Questions matter

Business Questions keep analytics connected to decisions. They align scope before data and visual design are selected, show what evidence would be adequate, distinguish a decision need from a display request, and reveal when the available data cannot support the intended conclusion. They create traceability from a stakeholder need through analysis to a deliverable.

Without that trace, a project can produce attractive charts that answer a different question, use a misleading denominator, or imply conclusions that the evidence does not support. A clear question lets an analyst explain both what can be answered and what further evidence is needed.

### What makes a question useful?

A useful Business Question:

- names a real or explicitly proposed decision and intended user;
- defines subject, population, period, and geography as far as known;
- can be translated into analytical questions and data requirements;
- has an outcome or comparison that can be defined and validated;
- matters to an action the stakeholder can take or influence;
- acknowledges operational constraints and possible guardrails;
- can be answered with available or requestable data;
- states uncertainty when data are incomplete or only a proxy;
- avoids embedding an untested conclusion.

“Which zone needs more cars?” presupposes a shortage. A more careful question is “Where and when should the dispatcher review vehicle coverage?” Analysis may describe patterns and evidence gaps; an authorized operating stakeholder confirms need and feasibility.

### Business, analytical, and technical questions

| Type | Purpose | NYC Taxi example |
|---|---|---|
| Business Question | States the decision concern | When is demand highest? |
| Analytical Question | Specifies evidence and comparisons to answer it | How do validated realized pickups vary by hour across comparable dates, and how does the pattern compare with requests and eligible vehicle availability if those data exist? |
| Technical Question | Specifies implementation details | Which timestamp and time zone apply, how should incomplete weeks be handled, and what SQL grouping and refresh process is appropriate? |

Start with the decision, translate it into evidence, then select technical implementation. An analytical question may be unanswerable using current data even when the business need is valid. A technical solution cannot make an invalid metric meaningful.

### Business Question versus dashboard requirement

A dashboard requirement describes presentation or interaction, such as “show a weekly line chart with a borough filter.” A Business Question explains why the view is needed, such as “Is recorded activity changing, and should planning assumptions be reviewed?” Keep a display feature only if it helps an identified user answer a validated question. “Build a heatmap” is not a business objective.

## B. From Stakeholder Needs to Business Questions

Use this derivation sequence:

1. Identify the stakeholder and label confirmed facts separately from hypotheses.
2. Ask about a recent decision, trigger, time horizon, constraints, and current information.
3. State the underlying need without presuming a cause or prescribing a chart.
4. Write the Business Question in plain language.
5. Translate it into analytical questions, comparison population, candidate measure, and data needs.
6. Validate data availability and meaning during schema and source review.
7. Confirm how the answer would be interpreted and what action it could support.
8. Record limitations, assumptions, priority, and approval status.

The examples below are hypothetical prompts from role titles, not interview findings.

| Stakeholder | Status | Hypothetical need to validate | Example Business Question |
|---|---|---|---|
| Lead Dispatcher | Primary project-defined role; identity, authority, and workflow unvalidated | Understand when and where to review placement of eligible vehicles without weakening coverage | When is demand highest? Where might additional vehicles be needed? |
| Operations Manager | Potential, unvalidated | Review whether plans support responsive service and agreed safeguards | Is recorded activity changing, and what evidence is needed before changing the plan? |
| Fleet Manager | Potential, unvalidated | Understand whether vehicles are available and eligible for a proposed placement | Where and when is eligible capacity constrained relative to validated requests? |
| Business Management | Potential, unvalidated | Understand whether patterns or outcomes warrant review or investment | What do changes in recorded activity imply for planning, and what evidence is needed before committing resources? |
| Drivers or driver representatives | Potential group, unvalidated | Ensure recommendations are feasible and clear within shift, travel, and service constraints | Which placement options are operationally feasible for drivers and service types? |

Do not imply these roles exist at the same organization, report to one another, or possess specific authority. Validate role, decision rights, definitions, and approval path with appropriate sources.

## C. Official Project Business Questions

The following wording and order are the official core set supplied in the project instructions. The explanations show possible investigation paths and do not claim that data are available.

### 1. When is demand highest? — Peak Hours.

- **Business context:** The Lead Dispatcher may need to know which periods deserve closer coverage review. The brief establishes the role as intended user, not an actual workflow.
- **Why it matters:** A recurring time pattern may inform shift or placement discussions.
- **Decision:** Which periods should the dispatcher review for coverage or a controlled placement change?
- **Analytical question:** How do validated realized pickups vary by approved time interval across comparable dates, and how does that compare with requests and supply if those records exist?
- **Candidate KPI:** Realized pickups by interval and share of period total; define “peak” and the time bucket with the stakeholder.
- **Required data:** Validated trip grain, pickup date/time, comparable-date calendar, and service type if needed. Request timestamps and eligible vehicle availability are additional data, not assumed fields.
- **Visualization:** Hour-by-day heatmap or time series with the observation period and coverage visible.
- **Limitations:** Pickup patterns reflect realized service, not every request or live supply; seasonality, events, reporting gaps, and service mix may affect results.
- **Business value:** A baseline for deciding when to investigate coverage, not an automatic instruction to add vehicles.

### 2. Which day is the busiest? — Weekday Analysis.

- **Business context:** An operator may compare planning across weekdays and weekends.
- **Why it matters:** Comparable day patterns may inform recurring schedule review.
- **Decision:** Which day types warrant deeper planning or coverage review?
- **Analytical question:** What are the total and average daily validated realized pickups for each weekday under comparable observation coverage?
- **Candidate KPI:** Average realized pickups per observed day of week; show total and number of represented days.
- **Required data:** Validated pickup date/time and date coverage; holiday/event context and service type if relevant and available.
- **Visualization:** Bar chart of average daily pickups with represented-day counts or a distribution view.
- **Limitations:** Raw totals can mislead if weekdays occur a different number of times, dates are missing, or holidays/events differ. Busiest realized-trip day is not necessarily the day with greatest unmet need.
- **Business value:** A fairer recurring-day comparison, with coverage and definitions visible.

### 3. What is the average trip value? — Average Fare.

- **Business context:** Fare records may describe a financial characteristic of completed trips. The intended decision and meaning of “value” need confirmation.
- **Why it matters:** Fare components and trip mix vary; a single average can hide skew.
- **Decision:** Whether a defined fare pattern should be reviewed by time, service, or trip segment. This alone does not establish profitability.
- **Analytical question:** What is the average of the stakeholder-approved monetary amount per eligible completed trip, and how does it compare across relevant segments?
- **Candidate KPI:** Mean recorded fare per eligible trip, accompanied by median and trip count. Confirm whether “fare” means base fare, total passenger payment, or another defined amount.
- **Required data:** Validated trip grain and monetary field(s), currency/units, inclusion/exclusion and payment definitions; actual field names remain unknown until schema review.
- **Visualization:** Distribution/box plot or segment comparison with the definition and period shown.
- **Limitations:** Recorded fare is not automatically net revenue, margin, driver income, or total passenger payment. Do not silently combine tips, tolls, taxes, or surcharges.
- **Business value:** Describes a defined monetary characteristic and may prompt a targeted review; it is not inherently a dispatch-performance KPI.

### 4. Which pickup areas have the highest activity? — Pickup Zone Analysis.

- **Business context:** Spatial patterns can guide which areas to review for service coverage.
- **Why it matters:** Citywide totals can hide local variation.
- **Decision:** Which pickup zones should be reviewed for a coverage or placement question?
- **Analytical question:** How many validated realized pickups are associated with each approved zone during comparable periods, and how does the pattern vary by time or service type?
- **Candidate KPI:** Realized pickup count and share by zone; a rate per operating period only if its denominator is valid.
- **Required data:** Validated pickup location identifier, maintained zone lookup, pickup time, record rules, and service type if relevant. Requests, eligible supply, and coverage evidence are needed to infer adequacy.
- **Visualization:** Ranked bar chart and zone map with time filters and definitions.
- **Limitations:** High completed-trip volume does not prove shortage; low volume does not prove low need. Zone size, eligibility, data completeness, and supply can differ.
- **Business value:** Shows where recorded service is concentrated and helps prioritize questions; it does not prescribe vehicle placement.

### 5. Which routes are most frequently used? — Route Analysis.

- **Business context:** Origin-destination patterns can describe recurring trip flows.
- **Why it matters:** Pickup-only analysis omits where trips go.
- **Decision:** Which recurring origin-destination pairs merit further review?
- **Analytical question:** Which validated pickup-zone and drop-off-zone pairs have the most recorded completed trips in the defined period and scope?
- **Candidate KPI:** Count and share of realized trips by origin-destination zone pair. This is not a street-route measure.
- **Required data:** Validated pickup and drop-off identifiers, zone reference, trip grain, date range, and service type if useful.
- **Visualization:** Origin-destination matrix, ranked pairs, or endpoint flow map.
- **Limitations:** Zone endpoints do not reveal actual roads, route, or travel time. Pair counts do not establish unmet need or efficiency; sparse pairs can create unstable rankings.
- **Business value:** Describes common recorded flows for targeted review, without claiming an optimal route or vehicle need.

### 6. Is activity increasing or decreasing? — Weekly Growth.

- **Business context:** A stakeholder may need to know whether recorded activity is changing.
- **Why it matters:** A sustained shift may prompt a review of planning assumptions.
- **Decision:** Should the organization investigate a trend or retain current assumptions?
- **Analytical question:** How does validated realized-trip volume change across complete comparable weeks, and does it differ by area or service type?
- **Candidate KPI:** Weekly realized-trip count and week-over-week change, with period coverage and longer-term context.
- **Required data:** Validated trip date/time, sufficiently continuous observation periods, defined week boundaries, inclusion rules, and optional area/service data. Events or policy context may help interpretation.
- **Visualization:** Weekly line chart with incomplete periods clearly marked.
- **Limitations:** Partial weeks, gaps, seasonality, holidays, events, reporting changes, and service mix can create apparent growth or decline. Association does not prove cause.
- **Business value:** Signals when assumptions may need review and supports further investigation, not causal attribution.

### 7. Where might additional vehicles be needed? — Capacity Planning.

- **Business context:** This is central to vehicle placement, but “needed” must mean an operator-defined service or capacity gap, not simply many recorded trips.
- **Why it matters:** Capacity decisions affect responsiveness, coverage, and cost.
- **Decision:** Where and when should an authorized operator review adding, repositioning, or protecting eligible vehicle capacity?
- **Analytical question:** Where and when do valid requests or service obligations exceed eligible available capacity or an approved service standard?
- **Candidate KPI:** Capacity gap or service-level measure only if request, outcome, availability, eligibility, time, and location data are valid. Realized pickups are context, not a capacity-gap KPI.
- **Required data:** Request events/outcomes; request and pickup times/locations; eligible vehicle availability; driver/vehicle shifts; service type and restrictions; wait/response time; coverage rules. The inventory does not confirm these sources.
- **Visualization:** Time-area view separating requests, eligible supply, service outcomes, and guardrails. A trip-count map alone is not a capacity map.
- **Limitations:** Trip records alone cannot establish unmet demand, live supply, a capacity gap, or causal benefit from added vehicles. Without compatible request and supply data the question remains unanswered.
- **Business value:** Identifies when an operational review or data request is warranted and, if evidence permits, supports a pilot evaluation.

## D. Additional Supporting Questions

The seven official questions remain the core set. These supporting questions may help only when they change a decision and data support them:

1. **How do realized trip patterns differ by service type?** Helps avoid treating service models with different eligibility rules as interchangeable; requires a validated service-type definition.
2. **Do weekday and peak-hour patterns differ by pickup area?** Shows whether citywide averages hide local timing variation; requires adequate timestamp and location coverage.
3. **Where request and supply data exist, how do recorded trips compare with requests and eligible availability?** Adds service context; requires aligned operational records and does not by itself prove causality.

These do not change the official checklist or add tasks.

## E. Business Question Prioritization

The matrix uses qualitative assumptions, not measurements. The target operator, approved outcomes, and actual schema are unvalidated. Data availability means the data needed relative to the file inventory, not that a field has been confirmed.

| Official question | Business impact | Stakeholder importance | Data availability | Feasibility | Decision relevance | Misleading-risk | Provisional priority and reason |
|---|---|---|---|---|---|---|---|
| When is demand highest? — Peak Hours. | High potential | High for dispatcher | Unknown; trip time must validate, requests unconfirmed | Moderate if comparable periods exist | High for timing review | High if trips are called demand | Early realized-activity baseline, clearly labeled unless requests exist |
| Which day is the busiest? — Weekday Analysis. | Medium–high potential | High for planning users | Unknown; date coverage to validate | Moderate with complete comparable dates | High for schedule review | Medium if raw totals ignore coverage | Early baseline after per-day definition and coverage check |
| What is the average trip value? — Average Fare. | Medium, decision-dependent | Unknown | Unknown; amount fields/definitions to validate | Moderate after metric definition | Medium for business context | High if called revenue or profit | Secondary until purpose and fare meaning are approved |
| Which pickup areas have the highest activity? — Pickup Zone Analysis. | High potential | High for dispatcher | Unknown; location mapping to validate | Moderate if identifiers map reliably | High for coverage review | High if activity is treated as shortage | Early descriptive baseline; require ops evidence before action |
| Which routes are most frequently used? — Route Analysis. | Medium | Medium; confirm user | Unknown; both endpoints needed | Moderate for zone pairs; low for road paths without route data | Medium for flow review | High if zone pairs are called paths | Supporting after endpoint meaning and use are confirmed |
| Is activity increasing or decreasing? — Weekly Growth. | Medium–high potential | High for planning review | Unknown; continuous coverage to validate | Moderate with complete comparable weeks | High for reviewing assumptions | High if gaps or external events are ignored | Prioritize after date coverage and comparison rules are approved |
| Where might additional vehicles be needed? — Capacity Planning. | High strategic potential | High for dispatcher, subject to validation | Low/unknown; requests and supply unconfirmed | Low with trip files alone | Very high to placement | Very high if trips alone imply need | Prioritize requirements discovery now; gate conclusions on operational evidence |

A reasonable initial analytical sequence after authorized data understanding is to validate time, date, pickup geography, record grain, and scope; build accurately labeled realized-trip baselines; then assess weekly and route/financial definitions. Capacity Planning is strategically central but must not be answered from trip counts alone. If operational data are unavailable, document the gap instead of estimating capacity.

## F. Mapping Business Questions to Analysis

Data are described by meaning, not assumed column names. Validate field names, definitions, grain, valid values, and joins in the later data-understanding task.

| Business Question | Analytical Question | Candidate KPI | Required Data | SQL Analysis | Power BI Visualization | Limitations |
|---|---|---|---|---|---|---|
| When is demand highest? — Peak Hours. | How do realized pickups vary by approved interval and comparable period; can requests/supply be compared? | Realized pickups by interval; request count only if request data exist | Trip grain, pickup date/time, comparable dates; request time and eligible supply if available | Validate coverage; group valid trips by approved interval, day type, and service segment; compare aligned sources only | Hour-by-day heatmap or time series | Trips are not total demand; historical patterns are not live supply |
| Which day is the busiest? — Weekday Analysis. | What is total and average realized activity per observed weekday? | Average pickups per observed weekday, with totals and observed-day counts | Pickup date/time, complete coverage; holiday/event and service context if relevant | Derive weekday from validated date; count by day then summarize by weekday; check unequal coverage | Average-by-weekday bar with day counts | Raw totals may reflect unequal days, gaps, holidays |
| What is the average trip value? — Average Fare. | What are mean and median approved monetary amount per eligible trip? | Mean recorded fare, with median and trip count | Trip grain, monetary fields/definitions, currency, exclusions, optional segments | Validate amounts and denominator; calculate agreed mean/median and compare compatible groups | Distribution/box plot or segment bars | Recorded fare is not automatically revenue, income, or profit |
| Which pickup areas have the highest activity? — Pickup Zone Analysis. | Which zones have highest realized pickup counts in comparable periods? | Count/share per pickup zone; rate only with valid denominator | Pickup identifier, zone lookup, timestamp, inclusion rules; requests/supply for need | Validate mapping; group by zone and period; reconcile unknown codes | Ranked zone bar and map | Volume alone does not prove need; zone size, supply, eligibility differ |
| Which routes are most frequently used? — Route Analysis. | Which pickup-to-drop-off zone pairs have highest trip counts? | Realized trips by origin-destination pair | Pickup/drop-off identifiers, zone lookup, period, trip grain | Validate endpoints and unknowns; group and rank pairs | OD matrix, ranked pairs, endpoint-flow view | Endpoints are not road routes, time, or efficiency |
| Is activity increasing or decreasing? — Weekly Growth. | How does realized volume change across complete comparable weeks? | Weekly realized trips and week-over-week change | Validated trip date/time, continuous coverage, week definition, optional segments | Build calendar weeks; flag partial weeks; aggregate and compare valid periods | Weekly line with completeness flags | Not necessarily demand growth; gaps, seasonality, events can mislead |
| Where might additional vehicles be needed? — Capacity Planning. | Where/when do valid requests or obligations exceed eligible capacity or approved service threshold? | Capacity gap/service outcome only with valid operational data | Request outcomes, time/location, eligible availability, shifts, service rules, wait/coverage standards | Align request, outcome, supply intervals; validate eligibility and denominator; compare with approved thresholds | Time-area view separating demand proxy, eligible supply, outcomes, guardrails | Trips alone cannot calculate unmet demand, live supply, capacity gap, or causal impact |

## G. Data Limitations and Responsible Interpretation

- **Completed trips versus total demand:** Completed trips represent realized service, subject to reporting and scope. Total demand needs request records, including relevant unfulfilled, cancelled, or rejected requests. Do not use “demand” as a synonym for completed trips without an approved definition and source.
- **Recorded pickups versus unmet demand:** Pickup location records where a trip began; it does not count passengers who could not obtain service. Low volume may mean lower need, restricted eligibility, unavailable supply, another service channel, or data gaps.
- **Trip counts do not prove a zone needs more vehicles:** High pickups may occur because supply is already ample; low pickups may reflect no eligible supply. Compare requests and outcomes with eligible availability, travel/shift constraints, and coverage obligations.
- **Historical patterns are not live availability:** Past trips do not show current vehicle or driver status. A live operational display would require appropriately refreshed supply and dispatch data with acceptable latency.
- **Correlation is not causation:** Trip changes near a placement change may also reflect weather, events, traffic, seasonality, supply, policy, or reporting. Agree on baseline, comparison, outcomes, timing, and guardrails before any pilot.
- **Capacity requires operational context:** Eligible vehicles/drivers, availability by time/place, request outcomes, shifts, service rules, repositioning feasibility, and coverage commitments all matter. The file inventory does not confirm those sources. If unavailable, describe realized activity and say capacity need remains unanswered.
- **Rates and averages need valid denominators:** Define fare population/components, weekday day counts, and complete weeks. Show coverage/counts alongside rates when they affect interpretation.

## H. Five Hypothetical Business Scenarios

All are illustrative, not project findings or verified operations.

1. **Recurring evening review**
   - Stakeholder: Lead Dispatcher; actual workflow unvalidated.
   - Business problem: Wants to review if a recurring evening period warrants coverage discussion.
   - Business Question: When is demand highest? — Peak Hours.
   - Analytical question: Do validated realized pickups show a consistent pattern across comparable evenings, and are request and eligible supply data available?
   - Required evidence: Complete timestamps, comparable dates, service type if relevant, request/availability/outcome data for demand or capacity claims.
   - Potential decision: Review shifts or an approved limited placement pilot.
   - Limitation: Trip counts alone show realized pickups, not requests or shortage.

2. **Weekday planning**
   - Stakeholder: Operations Manager, a potential unvalidated role.
   - Business problem: Wants to know whether weekday patterns warrant different planning assumptions.
   - Business Question: Which day is the busiest? — Weekday Analysis.
   - Analytical question: Which weekdays have the highest average realized pickups per observed day, and how variable are they?
   - Required evidence: Validated dates, complete coverage, period definition, and relevant holiday/event context.
   - Potential decision: Review schedule assumptions or seek more operational evidence.
   - Limitation: Raw totals can rank a weekday higher because more such days were observed.

3. **Vehicle eligibility and spatial placement**
   - Stakeholder: Fleet Manager, potential and unvalidated.
   - Business problem: Wants to know if vehicles considered for movement can serve a destination and service type.
   - Business Question: Which pickup areas have the highest activity? — Pickup Zone Analysis; possibly Where might additional vehicles be needed? — Capacity Planning.
   - Analytical question: How does realized activity compare with requests, eligible supply, and service constraints?
   - Required evidence: Location map, requests/outcomes, vehicle type/eligibility, availability by time/place, operating rules.
   - Potential decision: Select an area for review or a feasible pilot.
   - Limitation: High activity is not proof of a gap; eligibility cannot be assumed.

4. **Fare review**
   - Stakeholder: Business Management, potential and unvalidated.
   - Business problem: Wants a consistent view of monetary values recorded for trips.
   - Business Question: What is the average trip value? — Average Fare.
   - Analytical question: What are mean and median amounts per eligible trip under an approved definition?
   - Required evidence: Monetary field definitions, trip grain, currency, inclusions/exclusions, business purpose.
   - Potential decision: Investigate fare mix or reporting further.
   - Limitation: Recorded fare is not necessarily revenue, profit, income, or full passenger payment.

5. **Weekly change and driver impact**
   - Stakeholder: Drivers/representatives, potential group, with possible manager.
   - Business problem: A reported weekly change raises questions about schedules and persistence.
   - Business Question: Is activity increasing or decreasing? — Weekly Growth.
   - Analytical question: Does the change remain across complete comparable weeks and relevant service segments?
   - Required evidence: Continuous date coverage, week rules, service segments if valid, material event/policy context.
   - Potential decision: Retain assumptions or investigate with authorized manager.
   - Limitation: A short-term change or event correlation does not establish durable trend or cause.

## I. Knowledge Assessment

Answer before reviewing the separate key. Questions cover concepts, scenarios, feasibility, and data limits.

1. What decision should a Business Question help someone make?
2. How is an Analytical Question different? Give an example for Peak Hours.
3. Why is “build a zone heatmap” a dashboard requirement, not a Business Question?
4. Which stakeholder role is confirmed and what remains unknown?
5. Why not label completed-trip counts as total demand?
6. What denominator improves weekday comparison over raw totals?
7. Why define monetary amount and eligible trips for average fare?
8. Do pickup/drop-off zones reveal the street path? Why?
9. What must be checked before interpreting weekly growth?
10. A zone has the most recorded pickups. Is that sufficient to recommend more vehicles?
11. Name two operational data types needed to estimate a capacity gap.
12. Why does a rise after a placement change not prove causality?
13. How should Capacity Planning be prioritized when data are unconfirmed?
14. Why compare average per observed weekday as well as totals?
15. What should the analyst do when “average trip value” is ambiguous?

### Answer Key

1. Choose, prioritize, monitor, or investigate an action within the stakeholder’s authority or influence.
2. Business wording states the concern; analytical wording specifies evidence and comparison. Example: compare realized pickups by approved time bucket across comparable dates and compare with requests only if request data exist.
3. The heatmap prescribes presentation; the business need and decision explain why any view is needed.
4. Lead Dispatcher is the project-defined primary role; person, employer, authority, workflow, decisions, needs, and approvals remain unvalidated.
5. Completed trips are realized service and omit requests that did not become completed trips.
6. Average realized trips per observed day of each weekday, after checking comparable coverage and holidays/gaps.
7. Components and trip inclusion rules change the value; recorded fare may not mean total payment, revenue, or profit.
8. No. Endpoints show an origin-destination pair, not roads, path, or travel time.
9. Complete comparable weeks, gaps, partial periods, week boundaries, seasonality, events, service mix, and reporting changes.
10. No. Compare requests/outcomes with eligible supply, constraints, and coverage; high activity may already be served by ample vehicles.
11. Request events/outcomes and eligible vehicle availability by time/location; shifts, waits, and coverage are other examples.
12. Events, supply, seasonality, traffic, policy, or reporting may explain the change; a comparison design is needed.
13. Treat it as strategically important and prioritize requirements discovery, but gate a capacity conclusion on request, eligible supply, outcomes, and guardrails.
14. Totals depend on how many days of each weekday occur in the period. Per-day average improves comparability but still needs valid coverage.
15. Ask whether the stakeholder means base fare, total payment, revenue, or another concept and which decision it supports; confirm source definitions.

## J. Practical Exercise: Business Questions Catalogue

Complete the catalogue for all seven official questions using their exact wording. For each, explain why it matters to the business. Include business context, stakeholder/status, decision, analytical question, proposed KPI and definition, required data by meaning, expected output, limitations, priority, and a reason for that priority. Label unknown schema elements as requiring later validation. Do not invent fields, results, or findings.

| Official Business Question (preserve wording) | Business context and why it matters | Stakeholder and status | Decision supported | Analytical Question | Candidate KPI and proposed definition | Required data (field names TBD) | Expected output | Limitations / evidence gaps | Priority and rationale |
|---|---|---|---|---|---|---|---|---|---|
| When is demand highest? — Peak Hours. |  | Lead Dispatcher — project-defined role; authority unvalidated |  |  |  |  |  |  |  |
| Which day is the busiest? — Weekday Analysis. |  | Lead Dispatcher / Operations Manager — latter potential |  |  |  |  |  |  |  |
| What is the average trip value? — Average Fare. |  | Business Management — potential |  |  |  |  |  |  |  |
| Which pickup areas have the highest activity? — Pickup Zone Analysis. |  | Lead Dispatcher — project-defined role; authority unvalidated |  |  |  |  |  |  |  |
| Which routes are most frequently used? — Route Analysis. |  | Lead Dispatcher / Operations Manager — decision owner to validate |  |  |  |  |  |  |  |
| Is activity increasing or decreasing? — Weekly Growth. |  | Operations Manager / Business Management — potential |  |  |  |  |  |  |  |
| Where might additional vehicles be needed? — Capacity Planning. |  | Lead Dispatcher — project-defined role; authority unvalidated |  |  |  |  |  |  |  |

**Assumptions to validate:**  
**Supporting questions and their decision value, if any:**  
**Questions blocked by missing data and evidence needed:**  
**How the intended decision owner reviewed the catalogue:**

## K. Data Analyst Interview Preparation

These are sample answers to adapt. They do not claim interviews or data analysis have occurred.

1. **How do you turn a business need into an analytical question?**  
   I clarify the decision, audience, action, time horizon, and constraints, then define the evidence and comparison that could support it. I record data limits and distinguish what is measurable from what the business wants to know.
2. **How is a business question different from a report request?**  
   A business question describes what someone needs to decide or understand; a report request suggests a display. I ask what action the requested report should inform.
3. **How do you handle “What is trip value?”**  
   I clarify whether it means a fare component, total passenger payment, revenue, or another measure, identify the decision, and validate the data definition before selecting fields.
4. **How do you communicate with stakeholders whose needs are unconfirmed?**  
   I label roles and needs as hypotheses, ask for a recent decision example, and document authority and constraints only after validation. A title alone does not confirm decision rights.
5. **How do you check feasibility before committing?**  
   I list required concepts and grain, identify candidate sources, and keep fields unknown until schema and quality review. If evidence is missing, I narrow the claim or request data.
6. **How do you choose a KPI?**  
   I start from the decision and define population, numerator, denominator, period, segments, exclusions, and owner. I check that the source measures the concept and add guardrails where needed.
7. **What if a required data element is missing?**  
   I explain which part cannot be answered, offer an accurately labeled narrower measure, and identify the source and owner needed. I do not fill the gap with assumptions.
8. **How do you avoid misleading taxi-trip conclusions?**  
   I label counts as recorded completed or realized trips, show coverage and definitions, and avoid calling them total demand, unmet requests, supply, or capacity without relevant operational data.
9. **How would you prioritize these questions?**  
   I compare decision impact, stakeholder importance, readiness, feasibility, and misleading risk. Descriptive baselines may proceed after schema validation; capacity conclusions require requests, supply, outcomes, and guardrails.
10. **How would you answer whether a new plan caused trip growth?**  
    I would not infer causality from before/after counts. I would agree on baseline, comparison, measures, timing, confounders, and guardrails and report uncertainty.
11. **How do you keep requirements traceable?**  
    I link stakeholder need to Business Question, Analytical Question, KPI, data, output, limitation, decision owner, and approval status.
12. **When should you delay a dashboard?**  
    When the decision, metric, user, source meaning, or action path is unresolved. A dashboard cannot fix an undefined question or unsupported measure.

## L. Completion Criteria and Review Gate

Task 4 is incomplete until the user submits the catalogue exercise and it is reviewed. Verify that:

1. All seven official questions appear in the supplied wording and order; none is added, removed, merged, or renamed.
2. Every catalogue row includes business context, why it matters, stakeholder/status, decision, analytical question, KPI definition, required data, output, limitation, priority, and rationale.
3. Secondary stakeholder roles remain labeled potential and unvalidated unless evidence is supplied.
4. No uninspected schema field is claimed to exist.
5. Realized trips are not mislabeled as total demand, unmet need, live supply, or capacity.
6. Priorities state assumptions and address impact, stakeholder importance, availability, feasibility, decision relevance, and misleading risk.
7. The user can explain how each question could change a decision and what evidence would be insufficient.
8. Supporting questions are separate and justified.
9. Corrections and open evidence gaps are documented.
10. The user approves the revised catalogue.

Do not mark Task 4 complete, check its tracker item, or start Task 5 before review and approval. No dataset analysis, cleaning, or transformation is part of this task.

## Recommended Study Sequence

1. Read Sections A and B; explain the distinction among business, analytical, and technical questions.
2. Study the seven questions in Section C, focusing on decision and limitation.
3. Review prioritization and the mapping/limitations sections.
4. Compare the five scenarios.
5. Complete the catalogue in Section J.
6. Answer the knowledge assessment before checking the key.
7. Submit the catalogue for review. Task 5 will not begin automatically.
