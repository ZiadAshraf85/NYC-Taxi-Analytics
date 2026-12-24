# Phase 1 — Business Understanding

## Phase purpose

Phase 1 defines the business decision, stakeholder needs, questions, KPIs, scope, and success criteria before technical analysis begins.

## Task 1 reference

Task 1 is documented in docs/business_understanding.md. Its key context for Task 2 is that TLC regulates the taxi and for-hire industry, while operators and licensed bases run service and dispatch. Historical trip records describe reported trips and should not be treated as a complete measure of requests, vehicle supply, or unmet demand.

## Task 2 — Define the Business Problem and Analysis Objectives

### Business problem statement

NYC taxi operators must allocate a finite supply of drivers and vehicles across changing time periods and locations while complying with different service rules and maintaining safe, accessible coverage. The Lead Dispatcher needs a reliable evidence base to plan where and when available vehicles may be most useful.

The project problem is a decision-support gap to validate with the stakeholder: how can historical trip activity, together with operational supply and service-outcome data where available, help the dispatcher make better-informed vehicle placement decisions? The project does not assume that the current operator has poor allocation, nor that trip counts alone identify unmet demand.

See docs/business_problem_statement.md for the full statement, operational challenges, assumptions, and boundaries.

### Objective framework

Keep three concepts separate:

- **Business problem:** the decision challenge or business condition that needs attention.
- **Business objective:** the operational outcome the organization wants to improve, such as responsive coverage or effective vehicle use.
- **Analytical objective:** the evidence, measure, model, or deliverable needed to inform a business decision. Completing an analysis does not by itself prove the business outcome improved.

The objectives in docs/project_objectives.md distinguish these levels and define the business value, analytical approach, required data, deliverable, and success evaluation for each.

### Current dataset boundary

The existing inventory lists year-named taxi trip CSV files for 2017–2020, a calendar file, a data dictionary, a taxi-zone lookup, and map files. This is a file inventory only. The actual schema, service-type coverage, and field completeness have not been checked for Task 2.

If the local trip files contain reliable pickup timestamps and zone identifiers, they can support a historical baseline of recorded pickups by time and place. If they contain validated fare, distance, drop-off, and payment fields, they may also support trip-performance and route summaries. These are conditional capabilities to verify during Task 3, not findings from the data.

The inventory does not show separate request, cancellation, vehicle-availability, driver-shift, wait-time, or dispatch-status files. Unless those fields are present and verified, the trip records alone cannot measure unmet demand, response time, idle supply, fleet utilization, or the causal impact of a dispatch change.

### Planning principles

- Describe trip counts as observed completed trips or realized pickups until a defensible demand measure is established.
- Segment by service type and geography when the fields and coverage support it.
- Define candidate success measures, but set numeric targets only after the dispatcher approves a baseline and operating thresholds.
- Distinguish a reproducible analytical deliverable from an operational improvement.
- Treat examples in this guide as hypothetical scenarios, not dataset results.
- Do not begin Task 3, data profiling, data cleaning, or other dataset analysis until approved.

## 1. Ten important questions and detailed answers

1. **What is the business problem in this project?**  
   The business problem is the allocation decision: the Lead Dispatcher needs to decide where and when a finite fleet should be positioned while meeting service, geographic, safety, and accessibility constraints. This is a problem statement to validate with the dispatcher; it does not assert that the current operation is failing.

2. **Why does this matter to taxi operators?**  
   Too few available vehicles in a place or period can contribute to longer waits or unserved requests, while too many vehicles can create idle time or unnecessary repositioning. These are plausible operational costs, not confirmed conditions for this operator. The analysis should establish a baseline and use dispatch outcomes before claiming either problem exists.

3. **What operational challenges make allocation difficult?**  
   Trip activity changes by time and place; drivers and vehicles are not always available; repositioning takes time; and service categories can have different pickup rights and dispatch channels. Traffic, events, shift limits, accessibility coverage, and incomplete trip records also affect whether a historical pattern can be acted on.

4. **What is the difference between a business problem and a business objective?**  
   The problem states the decision challenge. A business objective states the desired operational outcome, such as improving how well available vehicles align with service need while maintaining coverage. An objective should describe an outcome that matters to the operator, not simply a report or chart.

5. **What is an analytical objective?**  
   It is the evidence-building work that supports a business objective. For example, calculating validated realized pickups by hour and pickup zone is an analytical objective; it may inform vehicle placement, but it is not itself proof that placement improved service.

6. **How can historical trip records help?**  
   Once their scope and fields are validated, they can show when and where recorded trips began, how trip patterns vary across periods, and potentially how distance, fares, duration, or routes vary. They provide a historical baseline and hypotheses for planning; they do not provide a live view of available supply.

7. **Why can trip counts not directly measure total demand?**  
   Trip records represent trips made. A record of a completed trip does not reveal every request that was rejected, cancelled, abandoned, or never made because service was unavailable. To measure unmet demand or response time, the analyst needs relevant request and dispatch outcomes in addition to completed-trip records.

8. **What can the current project dataset answer?**  
   The inventory confirms year-named trip files and calendar, zone lookup, dictionary, and map assets. If corresponding fields exist and are valid, these assets may support historical time, pickup-zone, route, and trip-performance summaries. Task 3 must verify the actual schema and service coverage before these capabilities are treated as confirmed.

9. **What cannot the current inventory establish?**  
   Filenames alone cannot establish exact columns, record grain, accuracy, missingness, representativeness, service type, or whether request and supply fields are embedded in the files. The inventory also does not establish wait times, available vehicles, driver hours, cancellations, unmet demand, or causal impact.

10. **How should project success be evaluated?**  
    First, the dispatcher should approve the business measures and targets. The analytical work can be evaluated by reproducible definitions, validated data scope, reconciled outputs, and stakeholder usability. Any operational improvement should be evaluated using an agreed baseline and pilot measures—such as wait time, fulfilled-request rate, coverage, and utilization—without inventing thresholds before the baseline is known.

## 2. Five realistic business scenarios

All scenarios are hypothetical. They demonstrate decision framing and do not describe observed dataset results.

1. **Shift planning for a recurring evening period:** A dispatcher believes a set of pickup areas needs more cars on weekday evenings. The analyst first checks whether validated completed pickups show a repeatable pattern, then asks for available-car counts, requests, wait times, and shift data. The deliverable should distinguish an observed-trip pattern from evidence of unmet need.

2. **Low recorded activity in an outer borough:** A manager proposes reducing coverage because completed trip counts are lower than in central Manhattan. The analyst challenges the assumption that lower trips mean lower need and requests coverage, request, cancellation, and accessibility measures. The decision should account for service obligations and the cost of leaving an area without reliable service.

3. **A vehicle-mix decision across service zones:** A dispatcher considers moving yellow, green, and prearranged vehicles toward the same zone. The analyst segments the operating models and checks applicable pickup rights before comparing demand patterns. The recommendation must only allocate service types that can legally and operationally serve the intended trips.

4. **A special event creates a temporary spike:** A venue reports a surge in requests after an event. Historical trip records may show a change in completed pickups, but the analyst checks comparable dates, supply, traffic, and event timing before attributing the change. If the operator pilots a new staging plan, evaluate it with service outcomes rather than trip counts alone.

5. **Protecting accessible service while improving utilization:** An allocation proposal concentrates most available vehicles in high-volume zones. The dispatcher asks whether this could leave too few accessible vehicles in other areas. The analyst frames an explicit accessibility and coverage guardrail and requests the operational data needed to monitor it alongside utilization.

## 3. Five questions to test your understanding

Answer these without looking at the answers above:

1. State the business problem in one sentence without claiming that the operator is currently underperforming.
2. Give one business objective and one analytical objective that supports it. Explain why they are different.
3. Name two conclusions the local trip files might support after schema validation and two conclusions they cannot support without additional operational data.
4. What evidence would you ask for before claiming that a zone is underserved?
5. How would you evaluate a proposed vehicle-placement pilot without confusing correlation with causation?

## 4. Practical exercise

Write a one-paragraph business problem statement and define two objectives: one business objective and one analytical objective. For each objective, specify its business value, approach, required data, deliverable, and success evaluation. Include one assumption and one limitation. Do not invent numeric targets or dataset findings.

Use this response outline:

- **Business problem statement:**
- **Business objective and why it matters:**
- **Analytical objective and how it supports the business objective:**
- **Required data:**
- **Expected deliverable:**
- **Success evaluation and target owner:**
- **Assumption:**
- **Limitation:**

The exercise remains open for your review. You subsequently initiated Task 3, so its discovery documentation is now in progress. The open Task 2 learning exercise does not establish Task 3 completion.

## 5. Data Analyst interview questions and answers

1. **How did you frame the business problem?**  
   I framed it as a vehicle-allocation decision for a Lead Dispatcher: how to use evidence about where and when service is being delivered to inform placement of available vehicles. I treated this as a problem to validate with the operator and did not assume the existing operation is failing.

2. **How do you distinguish business objectives from analytical objectives?**  
   A business objective describes the operational outcome, such as responsive coverage while using fleet capacity effectively. An analytical objective describes the evidence needed to support that outcome, such as a validated time-and-location baseline. Producing the analysis does not prove the operational outcome changed.

3. **What can the current dataset contribute, and what are its limits?**  
   The inventory shows year-named trip files and calendar and taxi-zone reference assets. After schema validation, trip fields may describe realized activity by time and place. The inventory does not establish requests, unserved demand, vehicle availability, waiting time, or the effect of dispatch decisions.

4. **How would you evaluate whether an allocation recommendation worked?**  
   I would agree on a baseline, outcome measures, comparison period or pilot design, and service guardrails with the dispatcher before implementation. Candidate measures include request fulfillment, wait time, coverage, repositioning, and utilization if those data are available. I would report the limits and avoid claiming causality from a simple before-and-after difference alone.

5. **How do you avoid inventing success targets?**  
   I separate proposed measures from approved targets. I would first validate the data and establish a baseline, then ask the operational stakeholder to set acceptable target values and guardrails based on the fleet, service commitments, and current performance.

## References and continuity

Task 1’s TLC role, service-type distinctions, data provenance, and trip-record limitations are documented with official sources in docs/business_understanding.md. No new dataset facts or statistics are asserted here.



## Task 3 — Identify Stakeholders and Decision Makers

The Task 3 guide and learning materials are in [phase_01_task_03_stakeholder_analysis.md](phase_01_task_03_stakeholder_analysis.md). The current working register is in [stakeholder_analysis.md](../stakeholder_analysis.md). The project brief confirms the Lead Dispatcher only as the intended primary user role; individual identity, authority, workflow, and secondary stakeholders remain to validate. Task 3 is in progress and remains unchecked pending review of the practical exercise and approval. No dataset analysis was performed.

