# NYC Taxi Analytics — Project Objectives

## Status and measurement policy

These objectives translate the business problem into operational outcomes and analytical deliverables. They are proposed for stakeholder review; they are not approved performance targets. No numeric target has been invented. The Lead Dispatcher must approve metric definitions, baselines, target values, and service guardrails before operational evaluation.

The local files have not been schema-checked or analyzed for Task 2. Data requirements below are conditional until Task 3 validates actual fields and coverage.

## Business objectives

### BO1 — Improve evidence for time-and-place vehicle placement

- **Objective description:** Help the Lead Dispatcher decide which time periods and locations warrant review for vehicle positioning, using validated historical activity and operational supply/outcome data where available.
- **Business value:** Better alignment may support responsive service and reduce avoidable imbalance between vehicle supply and requests. No current imbalance is asserted.
- **Analytical approach:** Establish time-and-pickup-area patterns for recorded trips; compare them with requests, available vehicles, wait times, and driver/vehicle hours where those data exist. Treat trip-only conclusions as realized activity, not unmet demand.
- **Required data:** Validated pickup timestamps and location IDs; calendar and zone references; service type; ideally request/cancellation events, vehicle availability/status, driver shifts, wait time, and repositioning data.
- **Expected deliverable:** Dispatcher-focused time-and-location planning view plus a short evidence-based review of candidate periods and areas.
- **Success evaluation:** Dispatcher confirms the views address a real placement decision; baseline calculations reproduce from documented inputs; any operational pilot uses stakeholder-approved measures such as fulfillment, wait time, utilization, and coverage, with targets set after baseline review.

### BO2 — Maintain geographic and accessible service coverage

- **Objective description:** Ensure proposed allocation options consider coverage across zones and accessible service, rather than optimizing only for total completed trips.
- **Business value:** Helps preserve reliable service for communities and passengers whose needs may not appear in the highest-volume trip areas.
- **Analytical approach:** Segment historical activity by validated geography and service type, then compare candidate placements against operator-defined coverage and accessibility guardrails.
- **Required data:** Pickup zones and lookup/map data; vehicle/service eligibility; accessible-vehicle availability and accessible requests or service coverage; operator-defined minimum coverage rules.
- **Expected deliverable:** Coverage view and allocation guardrails that identify where total-trip optimization could reduce service access.
- **Success evaluation:** Lead Dispatcher and relevant operations stakeholders approve the coverage definitions and guardrails; pilot monitoring reports coverage and accessible-service outcomes alongside utilization.

### BO3 — Establish a repeatable planning process

- **Objective description:** Provide a consistent, explainable process for reviewing demand patterns and evaluating allocation changes.
- **Business value:** Reduces reliance on ad hoc observations and makes operational planning easier to reproduce and communicate.
- **Analytical approach:** Define data scope, time and location grain, metric definitions, refresh cadence, reconciliation checks, and a review workflow with the dispatcher.
- **Required data:** Approved trip and reference data, documented source/version, business definitions, and agreed operational outcome measures.
- **Expected deliverable:** Documented planning dashboard or report, metric definitions, and a review/evaluation checklist.
- **Success evaluation:** A second analyst can reproduce key views from the documented definitions; figures reconcile to validated source scope; the Lead Dispatcher can answer the agreed questions and confirms the review cadence is useful.

## Analytical objectives

### AO1 — Establish what the available data can support

- **Objective description:** Confirm source provenance, record grain, date coverage, service type, fields, and data-quality limitations before analysis.
- **Business value:** Prevents recommendations based on misinterpreted or incomplete records.
- **Analytical approach:** Review data dictionaries, schemas, metadata, row counts, completeness, and relationships in the authorized Data Understanding tasks.
- **Required data:** Original files, data dictionary, source documentation, and zone references.
- **Expected deliverable:** Validated source inventory, data dictionary, grain statement, and documented limitations.
- **Success evaluation:** Required dimensions and measures are supported by verified fields; assumptions and gaps are recorded; no unsupported measure is used.

### AO2 — Describe realized trip activity by time and location

- **Objective description:** Identify repeatable temporal and geographic patterns in recorded pickups.
- **Business value:** Gives the dispatcher a baseline for deciding which areas and periods merit operational review.
- **Analytical approach:** After validation, summarize trips by pickup date, hour, weekday/week, and pickup zone; use comparable, complete periods and distinguish service types when available.
- **Required data:** Valid pickup timestamp, pickup zone, calendar fields, zone lookup, service type, and a validated trip-counting rule.
- **Expected deliverable:** Time-period and pickup-area summaries and visualizations with definitions and coverage notes.
- **Success evaluation:** Aggregations reconcile to the approved analysis scope; period and zone definitions are documented; identified patterns are reproducible and reviewed with the stakeholder.

### AO3 — Describe trip performance and fare patterns

- **Objective description:** Characterize fare, distance, and duration distributions where fields are present and reliable.
- **Business value:** Helps the dispatcher and business stakeholders understand how trip types and operating periods differ, without conflating average fare with service demand.
- **Analytical approach:** Validate measures and units; report distributions and robust summaries by appropriate time, zone, or service segments; document exclusions and missingness only under approved later cleaning rules.
- **Required data:** Verified fare, trip-distance, pickup/drop-off timestamps, payment/rate type, service type, and documented units.
- **Expected deliverable:** Metric tables and report views with clear definitions and data limitations.
- **Success evaluation:** Calculations reconcile to the validated source; measures use the correct grain and units; stakeholder review confirms interpretation is not misleading.

### AO4 — Identify recurring route and weekly patterns

- **Objective description:** Describe frequent origin-destination pairs and week-over-week changes in recorded trips.
- **Business value:** May reveal recurring flows or changes that merit dispatch planning review.
- **Analytical approach:** Group validated trips by pickup/drop-off zone pair and comparable calendar week; distinguish seasonality, incomplete periods, and major disruptions from sustained changes.
- **Required data:** Verified pickup and drop-off zone IDs, timestamps, zone reference, complete-period calendar, and service-type field if available.
- **Expected deliverable:** Route summaries and weekly trend views with comparability notes.
- **Success evaluation:** Route and trend calculations reconcile; the time window and denominator are explicit; the stakeholder can interpret changes without treating correlation as cause.

### AO5 — Produce cautious, testable allocation recommendations

- **Objective description:** Convert validated patterns into a short list of options for dispatcher review, with evidence, constraints, uncertainty, and a proposed evaluation plan.
- **Business value:** Makes analysis actionable while protecting service quality and avoiding unsupported fleet moves.
- **Analytical approach:** Combine trip patterns with operational supply and service outcomes where available; assess legal/service-type eligibility, accessibility, coverage, driver shifts, and repositioning. If these inputs are missing, present hypotheses and data gaps instead of an optimized allocation.
- **Required data:** Validated trip and zone data plus, for operational evaluation, requests, cancellations, available vehicles, driver hours, wait times, repositioning, and accessibility/coverage data.
- **Expected deliverable:** Dispatcher briefing and monitored-pilot design with approved outcome measures and guardrails.
- **Success evaluation:** Recommendations are traceable to validated evidence; missing data and assumptions are explicit; the dispatcher approves the pilot measures and target values before implementation.

## Candidate operational measures

These measures require stakeholder definition and data feasibility confirmation; they are not final KPIs:

- Request fulfillment rate: completed eligible requests divided by eligible requests.
- Wait time: request-to-pickup duration, with median and upper-percentile reporting.
- Vehicle utilization: occupied or productive time divided by available vehicle time, using an agreed definition.
- Coverage: eligible available vehicles or service capacity by zone and time.
- Repositioning: time or distance spent moving without a passenger, if captured.
- Accessible-service coverage: accessible vehicles or fulfilled accessible requests by area and period.

For each measure, define event boundaries, exclusions, denominator, grain, time zone, and target owner before reporting it.

## Target-setting and approval

Numeric targets are intentionally left open. The Lead Dispatcher should approve the baseline period, target values, guardrails, and review window after data scope is validated and operational context is understood. Technical completion of an analysis is not proof of operational success.
