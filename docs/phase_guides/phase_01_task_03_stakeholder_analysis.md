# Phase 1 – Task 3: Identify Stakeholders and Decision Makers

**Task status: In progress — documentation prepared; stakeholder assumptions and learner exercise await review.**  
**Scope:** Stakeholder analysis for the proposed NYC Taxi Analytics portfolio project. This guide does not claim to describe a verified taxi operator or its organization.

## Purpose and evidence boundary

This task identifies whose decisions the analysis is intended to support, what information those people may need, and how to validate the project’s stakeholder assumptions. The project brief names a Lead Dispatcher as the primary user role. It does not identify an employer, person, fleet, organization chart, reporting relationship, dispatch authority, or actual operational workflow. Accordingly, the Lead Dispatcher is a project-defined role; all specific authority and all other stakeholder roles below are candidates requiring validation.

No taxi trip records, schemas, or dataset statistics were examined for this task. The stakeholder register is a planning artifact, not evidence of interviews or organizational approval. See docs/stakeholder_analysis.md for the working register. Task 1’s description of TLC and taxi operating context is in docs/business_understanding.md. Task 2’s problem framing and candidate objectives are in docs/business_problem_statement.md and docs/project_objectives.md.

## 1. Stakeholder fundamentals

A **stakeholder** is a person or group that makes a decision the project may inform, supplies or governs relevant information, uses a project deliverable, is affected by a decision, or can approve, constrain, or challenge the work. Stakeholder analysis identifies those parties, clarifies their decisions and information needs, and validates their influence and involvement.

A **decision maker** has authority to choose or approve an action. A **decision user** may use analysis to make a recommendation without having final authority. A **data owner or steward** can explain data definitions, access, refresh, quality, and permitted use. A **delivery stakeholder** may build, review, or operate an analytical product. One person may fill several roles; several people may share a role. Ask rather than assume.

A stakeholder register should be a working record. Distinguish evidence from hypotheses, name the source and date of validation, track open questions, and revise it as interviews or approvals provide evidence. A plausible title is not proof that a role exists in the target organization.

Stakeholder analysis matters because a technically correct result can still be unusable if it answers the wrong decision, arrives too late, ignores a service obligation, or is presented to someone who cannot act on it. Early validation reduces rework and separates useful operational measures from convenient fields in a dataset.

### Evidence labels used in this task

- **Confirmed project fact:** stated in the user brief or approved project documentation.
- **Candidate stakeholder / hypothesis:** a role that may be relevant in a real operation, not confirmed for a specific operator.
- **To validate:** a question requiring confirmation from an appropriate stakeholder or documented source.
- **Illustrative only:** a hypothetical example used for learning; it is not a project finding.

## 2. Primary project role: Lead Dispatcher

### What is currently known

The project brief names a Lead Dispatcher as the primary decision-support user. This is the only stakeholder role explicitly established for this task. No individual, organization, reporting line, job description, or authority has been supplied. Actual responsibilities remain to validate.

### Decisions the role may make or inform

Depending on the operating model and delegated authority, a Lead Dispatcher may participate in decisions such as prioritizing requests, assigning or reassigning available vehicles, coordinating coverage, escalating disruptions, or communicating operational instructions. These are examples to investigate, not assertions about this project’s real dispatcher. Confirm which decisions the person owns, recommends, shares, or cannot make, and which rules or service commitments constrain them.

### Information the role may need

A dispatcher evaluating placement may need information current enough for the decision, tied to a clear geographic unit and time window, segmented by service type where relevant, and accompanied by operational context. Candidate information includes request levels and timing, realized pickups, available and appropriately qualified vehicles, estimated travel or repositioning time, service coverage, exceptions, and recent changes. Historical completed-trip records can describe realized activity after their scope and fields are validated; they do not by themselves establish live vehicle availability, every request, rejected or abandoned requests, or waiting time.

### Challenges to investigate

Potential challenges include time pressure, changing conditions, incomplete visibility of vehicles or requests, conflicting coverage and utilization goals, different service rules, accessibility commitments, traffic and event effects, data latency, and noisy alerts. These are discovery prompts. Do not state that any one occurs at the target operation until confirmed.

### Authority and workflow validation checklist

Ask the Lead Dispatcher and, where appropriate, their manager or process owner:

1. Which decisions do you personally make, recommend, approve, or escalate?
2. What is the dispatch unit: individual vehicle, service area, queue, shift, or another unit?
3. What does “available vehicle” mean operationally, and who records availability?
4. What are the normal dispatch and escalation workflows, including exceptions?
5. What service types, pickup restrictions, accessibility obligations, or geographic coverage rules constrain assignments?
6. What time horizon matters: immediate response, shift planning, daily planning, or longer-term capacity planning?
7. Which systems or reports are used today, and what are their known blind spots?
8. What would make an analytical recommendation actionable, safe, and trusted?
9. Who can approve a change to dispatch practice, and who must be consulted?
10. How should success and potential harm be measured, and who approves those definitions?

Capture answers with source, date, and status. If authority is shared or constrained by regulation, contract, policy, or service type, document the boundary and its source rather than reducing it to a single owner.

## 3. Candidate secondary stakeholders

These roles are plausible participants in a dispatch decision-support project. Their existence, names, internal or external status, responsibilities, influence, and interest are unvalidated for the target operator.

- **Operations manager or dispatch supervisor:** may set operating priorities, approve workflow changes, or review service performance.
- **Fleet manager or vehicle coordinator:** may provide vehicle availability, maintenance, capacity, or qualification context.
- **Drivers or driver representatives:** may explain how instructions are received, feasibility of repositioning, shift limits, and operational constraints.
- **Business owner or senior management:** may approve objectives, resources, risk tolerance, and success criteria.
- **Data owner, system administrator, or data steward:** may define source systems, access, refresh timing, field meaning, and permitted use.
- **Customer service or service-quality representative:** may hold complaints, wait-time feedback, cancellation, or service-recovery context.
- **Accessibility or compliance representative:** may advise on applicable commitments and safeguards; the role and obligations must be confirmed.
- **Data analyst or analytics engineer:** may build, validate, document, and maintain the analysis. This role could be internal or external.
- **TLC or another public authority:** may be an external source of published rules and records. This project does not presume the regulator is a decision owner for an operator’s dispatch choices; verify the relevant relationship and source.

Involve a stakeholder when they can clarify a decision, validate a measure, explain a constraint, provide or govern data, approve use, or be materially affected. A candidate list is not a requirement to interview every group.

## 4. Working stakeholder matrix

Every entry below is a planning hypothesis except the project-defined Lead Dispatcher role. Influence and interest estimates are provisional. Internal or external status is relative to an unidentified taxi operator and remains unknown.

| Stakeholder | Internal or External | Primary or Secondary | Role | Key Decisions | Information Needs | Expected Project Value | Influence | Interest | Validation Required |
|---|---|---|---|---|---|---|---|---|---|
| Lead Dispatcher | TBD relative to operator | Primary project role | Intended user of dispatch decision support | Which dispatch or placement decisions are owned, shared, or recommended is unknown | Timely view of relevant requests, trips, supply, coverage, constraints, and exceptions; exact needs to confirm | Grounds analysis in a real decision and tests usability | Potentially high for daily use; authority unknown | Presumed high for project fit; confirm | Representative, workflow, authority, decisions, time horizon, tools, definitions, guardrails, approval path |
| Operations manager / dispatch supervisor | Unknown; candidate | Secondary | Potential operating approver or manager | Could approve priorities, staffing, or operating changes | Service outcomes, constraints, cost, definitions | Aligns recommendations with operating policy | Unknown; provisional medium/high | Unknown | Whether role exists, decision rights, required sign-off, relation to dispatcher |
| Fleet manager / vehicle coordinator | Unknown; candidate | Secondary | Potential source of fleet and availability context | Could coordinate maintenance, vehicle assignment, or readiness | Vehicle status, capacity, qualifications, shift and downtime context | Distinguishes activity from feasible supply | Unknown; provisional medium | Unknown | Role, data ownership, definitions, service restrictions, decision rights |
| Drivers / driver representative | Unknown; candidate group | Secondary | Potentially affected users and source of feasibility context | May execute or raise concerns about instructions under applicable rules | Clear instructions, travel feasibility, shift limits, safety and service context | Tests whether recommendations can be implemented | Unknown; representation-dependent | Unknown | Representation, engagement method, workflow, constraints, impact and feedback channel |
| Business owner / senior management | Unknown; candidate | Secondary | Potential sponsor and outcome approver | Could approve objectives, investment, policy, or targets | Business value, risk, cost, outcomes, confidence and limitations | Aligns scope and success criteria with priorities | Unknown; potentially high if sponsor | Unknown | Sponsor identity, authority, objectives, approval process, risk tolerance |
| Data owner / steward / system administrator | Unknown; candidate | Secondary | Potential source-system and governance contact | Could approve access, definitions, refresh, and permitted use | Data inventory, lineage, definitions, quality, access, refresh | Establishes whether measures are computable and trustworthy | Unknown; potentially high for data access | Unknown | Systems, ownership, access approval, definitions and restrictions |
| Customer service / service-quality representative | Unknown; candidate | Secondary | Potential source of customer feedback and service exceptions | Could categorize or escalate complaints and recovery issues | Complaints, cancellations, feedback, service definitions | Adds context unavailable in completed-trip records | Unknown | Unknown | Whether role/data exist, definitions, representativeness, permitted use |
| Accessibility / compliance representative | Unknown; candidate | Secondary | Potential reviewer of obligations and safeguards | Could advise on service commitments and policy constraints | Applicable rules, coverage expectations, approved measures | Helps prevent harm to required service | Unknown; depends on constraints | Unknown | Applicable requirements, formal owner, evidence source, review duties |
| Data analyst / analytics engineer | Internal or external TBD | Secondary delivery role | Builds and validates the analytical product | Technical design within approved scope | Requirements, definitions, quality evidence, access, acceptance criteria | Produces reproducible, understandable decision support | Medium over implementation; business authority not assumed | High by project role; confirm | Responsibilities, reviewer, maintenance, access, release and sign-off |
| TLC / relevant public authority | External if engaged; engagement unconfirmed | Secondary context source, not presumed operator decision maker | Potential source of regulation, public documentation, or public data | Authority over applicable matters must be established from official sources; no operator dispatch authority assumed here | Applicable published rules, definitions, official records | Helps distinguish regulatory context from operator policy | Context-specific; do not estimate for private dispatch decisions | Unknown | Relevant jurisdiction, source, applicability, liaison need; consult official sources |

## 5. Hypothetical Power–Interest Grid

A Power–Interest Grid helps plan engagement by comparing a stakeholder’s ability to influence a decision with their interest in it. It is an engagement aid, not a substitute for confirming decision rights. Placements below are illustrative hypotheses only; no actual assessment has occurred.

| Provisional quadrant | Candidate roles for discussion | Engagement approach to validate |
|---|---|---|
| High influence / high interest | Lead Dispatcher as intended user; possibly operations manager or sponsor | Work closely on decision definition, measures, constraints, review cadence, and prototype feedback. Confirm influence and interest. |
| High influence / lower or unknown interest | Possible senior approver, data owner, or compliance reviewer | Keep informed with concise scope, risk, access, and approval questions; do not infer low interest from title. |
| Lower formal influence / high operational interest | Possible drivers, customer-service staff, or analyst users | Consult on feasibility, definitions, usability, and unintended impacts; establish a feedback path. |
| Influence and interest not yet known | Fleet coordinator, external authority, and any unverified role | Start with discovery questions; assign a quadrant only after learning their connection to the decision. |

A stakeholder can move quadrants as scope changes. A data owner may have high influence during access approval and less influence during business interpretation. Reassess by decision rather than assigning one permanent label to a person.

## 6. Trace stakeholder needs to analysis and deliverables

Make the chain explicit: **stakeholder → decision → business question → analytical question → validated measure → view or deliverable → action and review**. A dashboard supports a known use; it should not be selected before needs and data are validated.

| Candidate stakeholder need | Decision-oriented business question | Analytical question to validate | Candidate measure (not approved) | Possible deliverable | Required validation |
|---|---|---|---|---|---|
| Dispatcher wants to understand where completed activity occurs over a shift | Where should we review coverage before assigning or repositioning vehicles? | How do validated realized pickups vary by time and pickup area, service type, and comparable day? | Realized pickups by time/area; coverage only if coverage data exist | Time-and-area summary with date filters and caveats | Requests, supply/availability, service category, zone definitions, comparable periods |
| Operations manager wants responsiveness without neglecting efficiency | Are proposed changes improving agreed outcomes while maintaining guardrails? | What are baseline and post-change outcomes with a suitable comparison? | Fulfillment, wait, utilization, coverage, or repositioning only if validly defined | Agreed scorecard and pilot evaluation | Baseline, requests/dispatch outcomes, availability, intervention timing, guardrails, target owner |
| Fleet coordinator wants feasible placement | Which vehicle types can serve which locations or requests? | Can eligible supply be joined to request/dispatch records at the needed time grain? | Eligible available vehicles; utilization only with valid numerator and denominator | Feasibility view or exception table | Vehicle type, qualifications, availability timestamps, permissions, join keys |
| Drivers want workable instructions | Can a recommendation be executed within shift and travel constraints? | What repositioning would the proposed change require? | Repositioning time/distance or exception count if recorded | Scenario summary and limitations | Reliable location/time, traffic or travel estimates, schedules, safety/policy review |
| Accessibility or service representative wants obligations protected | Could a change reduce access or service for a required group or area? | Are outcomes measurable by relevant service type and area without unnecessary personal data? | Approved coverage or service outcome if data permit | Guardrail view and review notes | Applicable obligation, approved segmentation, privacy review, source quality |
| Sponsor wants confidence the work is worth adopting | What evidence is sufficient to approve a pilot or continued investment? | Are results reproducible, useful, and robust to assumptions? | Approved outcome and guardrail measures; no target until approved | Decision memo, metric dictionary, dashboard, or pilot evaluation | Baseline, target owner, data quality, cost and risk assumptions |

Candidate measures are not commitments. Completed pickups can describe realized activity but must not be relabeled “demand” or “fulfilled requests” unless request-level records and definitions support that interpretation. Task 2 documents candidate objectives and data limitations.

## 7. Stakeholder interview questions

Use semi-structured interviews: ask core questions consistently, then probe for examples and evidence. Record question, answer, source, date, confidence, fact-versus-interpretation status, follow-up, and owner. Avoid collecting personal or sensitive information that is unnecessary.

| # | Question | Why ask | Information to capture |
|---:|---|---|---|
| 1 | Describe a recent decision about allocating, holding, or repositioning a vehicle. | Grounds discussion in a workflow, not a job title. | Trigger, participants, time horizon, action, evidence, outcome, exceptions. |
| 2 | Which parts do you own, recommend, approve, or escalate? | Establishes decision rights. | Authority boundaries, approver, escalation, constraints. |
| 3 | What does “available vehicle” mean? | Availability may exclude off-shift, occupied, ineligible, inaccessible, or otherwise unavailable vehicles. | Definition, status codes, timing, owner, source, exceptions. |
| 4 | How do you define a request, completed service, cancellation, rejection, and no-show? | Separates demand and outcomes from completed trips. | Event definitions, lifecycle, source, recorder, known gaps. |
| 5 | Which geographies do you use to make decisions? | The analysis must map to an actionable operating unit. | Zone system, boundaries, dispatch areas, exceptions, versioning. |
| 6 | What time window and planning horizon are useful? | A monthly pattern may not support immediate action. | Cadence, lead time, intraday grain, acceptable latency. |
| 7 | What are the most important service outcomes, and how is each defined? | Prevents choosing a convenient but misleading metric. | Definition, numerator/denominator, exclusions, owner, target. |
| 8 | Which commitments or guardrails must not be violated? | Finds constraints that averages can hide. | Coverage, accessibility, eligibility, geography, time, safety, policy and source. |
| 9 | What tools, reports, maps, or messages do you use now? | Reveals current process and integration needs. | Systems, workflow, refresh, access, trusted or distrusted elements. |
| 10 | What data do you rely on that is missing or hard to obtain? | Finds requirements beyond trip files. | Request, supply, shift, vehicle status, wait, cancellation, event or traffic data; owner and access. |
| 11 | What makes a recommendation actionable during a busy period? | Clarifies usability and feasibility. | Specificity, lead time, format, thresholds, uncertainty, action owner. |
| 12 | What would make you reject or override a recommendation? | Surfaces constraints and trust issues. | Override triggers, data concerns, safety, policy, local context, documentation. |
| 13 | Which groups could be helped or harmed by a placement change? | Surfaces distributional effects and secondary stakeholders. | Areas, service types, customers, drivers, accessibility, safeguards. |
| 14 | How should an operational pilot be compared with normal operations? | Avoids treating a simple count change as impact. | Baseline, comparison, rollout timing, confounders, outcome owner. |
| 15 | Who must review or approve metrics, access, recommendations, and deployment? | Maps approvals before late-stage blockers. | Role, sign-off, sequence, evidence, turnaround. |
| 16 | What first deliverable would fit into a shift or planning meeting? | Tests whether the product fits work. | User, view, cadence, channel, detail, accessibility, feedback. |
| 17 | What counts as success, and who sets the target? | Separates proposed measures from approved thresholds. | Outcome, baseline, target owner, period, guardrails, approval evidence. |
| 18 | What assumptions in our framing seem wrong or incomplete? | Invites correction and reduces confirmation bias. | Corrections, evidence, disagreement, scope impact, follow-up. |

## 8. Hypothetical stakeholder-conflict scenarios

These are fictional exercises, not reports about an operator. Make trade-offs visible and route decisions to the authorized owner instead of choosing a side on the business’s behalf.

1. **Utilization versus coverage:** A manager asks to concentrate vehicles in historically busy zones; a service representative worries other areas will lose minimum coverage. Clarify the commitment, define a guardrail with its owner, show distributional effects, and present options. Do not optimize an aggregate utilization measure alone.
2. **Dispatcher judgment versus historical pattern:** The dispatcher says an event or closure makes last month irrelevant; the analyst sees a recurring peak. Verify event and traffic context, show the history with uncertainty, and let the operational owner decide whether context warrants an override. Record the reasoning.
3. **Fast dashboard versus trusted definitions:** An executive requests a “demand” dashboard, while data owners say files record completed trips only. Explain the distinction, offer a clearly labeled realized-trip view if supported, and request request/outcome data before claiming demand or fulfillment.
4. **Driver feasibility versus repositioning target:** A plan appears to reduce empty time but may require impractical repositioning or conflict with shifts. Validate with drivers and fleet operations, model only supported travel assumptions, and obtain operational/safety review before a pilot.
5. **Accessibility safeguard versus aggregate optimization:** A plan may improve an overall metric while reducing accessible-vehicle availability in some areas. Identify the applicable obligation and reviewer, define a guardrail with approved data, and do not recommend deployment until the authorized owner assesses the trade-off.

## 9. Knowledge assessment

Answer before checking the key. Short answers are acceptable if they distinguish evidence from hypotheses.

1. What stakeholder role is confirmed by the project brief, and what remains unknown?
2. Explain the difference between a decision maker, decision user, data owner, and affected stakeholder.
3. Why is it unsafe to assume a Lead Dispatcher can approve every fleet or service decision?
4. Give two examples of information completed-trip records cannot establish on their own.
5. Why record evidence status and validation source in a register?
6. Why might a Power–Interest Grid quadrant change during a project?
7. Trace one stakeholder need to a decision question, analytical question, measure, and deliverable.
8. Why validate a proposed KPI with a stakeholder and data owner before using it for success?
9. Name one way to handle conflict between aggregate utilization and coverage.
10. What should an analyst do if the business asks for “demand” but only completed trips are known to be available?
11. What should be captured after an interview to make results auditable?
12. Why are this guide’s scenarios not evidence of actual operating conditions?

### Answer key

1. The brief names Lead Dispatcher as the intended primary user. Person, employer, decisions, authority, workflow, tools, constraints, and approval path remain unknown.
2. A decision maker can approve or choose; a decision user uses evidence to decide or recommend; a data owner/steward explains or governs sources and access; an affected stakeholder experiences consequences. A person can fill multiple roles.
3. Authority may be shared, delegated, constrained by policy or rules, or held by a manager or other role. The brief does not establish decision rights.
4. Examples include unrecorded/rejected requests, unmet demand, live vehicle availability, wait time, shifts, or a link between a request and a completed trip, unless additional data and definitions exist.
5. It distinguishes evidence from assumptions, traces how a claim was established, exposes open questions, and helps prioritize validation.
6. Influence depends on the decision and approval stage; interest and involvement can change during discovery, access, design, or deployment.
7. Example: dispatcher wants to know where activity occurs → “Where should coverage be reviewed?” → compare validated realized pickups by time and area → realized pickups by hour/zone, not demand → a time-area summary with caveats. KPI approval remains pending.
8. A measure can be computable but irrelevant, use the wrong definition, or miss a guardrail. The stakeholder confirms business meaning; the data owner confirms source meaning and limits.
9. Make the trade-off explicit, define an approved coverage/accessibility guardrail, show results by relevant group and area, and route the decision to its authorized owner.
10. Label a supported measure as completed/realized trips, explain it is not total demand, and seek request-level outcomes before claiming demand, fulfillment, or unmet need.
11. Capture question, answer, role/source as permitted, date, evidence, fact-versus-interpretation status, confidence, open issue, and follow-up owner.
12. They are expressly hypothetical learning examples. No interview, observation, or dataset analysis established that they happened.

## 10. Practical exercise: build and defend a stakeholder register

Complete this exercise before Task 3 can be reviewed for completion. Do not invent names or company facts. Use role labels and mark unverified items as assumptions.

Your response should include:

1. **Primary stakeholder:** Lead Dispatcher. Describe the project decision this role might use. Separate brief facts from hypotheses.
2. **At least four secondary stakeholders:** choose from operations manager/supervisor, fleet manager/coordinator, drivers or representative, sponsor, data owner/steward, customer service, accessibility/compliance, analyst/engineer, or another justified candidate. Mark each unvalidated unless you have evidence.
3. For the primary role and every secondary role, identify: internal/external/TBD; primary/secondary classification; decisions owned, influenced, or affected; information needs; expected value; provisional influence and interest; evidence source; validation question; follow-up.
4. Write at least five business questions tied to stakeholder decisions. Do not use chart requests as business questions.
5. For two business questions, propose analytical questions, candidate measures, required data, deliverable, and limitation. Label measures proposed until approved.
6. State at least five assumptions and how each would be validated.
7. Identify a likely stakeholder conflict and explain how to expose the trade-off and route the decision.
8. Add an engagement plan: whom to speak with first, why, and what approval or evidence is needed before building a recommendation.

### Response template

| Role (no invented names) | Confirmed fact or assumption | Internal/external/TBD | Decisions owned, influenced, or affected | Information needed | Business questions | Provisional influence/interest | Evidence and validation question | Follow-up |
|---|---|---|---|---|---|---|---|---|
| Lead Dispatcher (primary project role) |  |  |  |  |  |  |  |  |
| Secondary 1 |  |  |  |  |  |  |  |  |
| Secondary 2 |  |  |  |  |  |  |  |  |
| Secondary 3 |  |  |  |  |  |  |  |  |
| Secondary 4 |  |  |  |  |  |  |  |  |

**Business question 1:**  
**Analytical question / proposed measure / required data / deliverable / limitation:**

**Business question 2:**  
**Analytical question / proposed measure / required data / deliverable / limitation:**

**Assumptions and validation plan:**

**Conflict and decision route:**

**Engagement sequence and approvals needed:**

## 11. Data Analyst interview questions and sample answers

These are practice answers grounded in the project evidence boundary. They are not claims that interviews occurred or that the learner has unprovided experience.

1. **How do you identify stakeholders for an operational analytics project?**  
   I start from the decision the project should inform, then identify who makes, approves, informs, supplies data for, or is affected by it. I record evidence and assumptions separately and validate decision rights before treating a role as confirmed.
2. **Why is the Lead Dispatcher primary here?**  
   The brief explicitly names that role as the intended user. It does not establish a person, employer, workflow, or authority. I would validate those before recommending an operational change.
3. **How do you discover the real decision behind a dashboard request?**  
   I ask for a recent example: trigger, participants, information, constraints, and outcome. I restate the decision and ask the stakeholder to confirm it before designing measures or screens.
4. **How do you distinguish facts from assumptions?**  
   I label claims with source and validation status. A brief, authoritative documentation, or stakeholder evidence can support a fact; a plausible role or workflow stays a hypothesis until confirmed. I record date and follow-up.
5. **What if stakeholders disagree on the success metric?**  
   I clarify the decision and consequences of each measure, check definitions with the data owner, and expose trade-offs and guardrails. The authorized business owner should approve the metric and target; I document unresolved disagreement.
6. **Can completed taxi trips measure demand?**  
   They can describe realized trips if fields and scope are validated. They cannot establish every requested, rejected, cancelled, or unserved trip. I would label the measure precisely and request request-level outcomes before claiming demand or fulfillment.
7. **How do you handle an unsupported KPI request from a powerful stakeholder?**  
   I explain the gap, show what current data can support, and offer a labeled alternative or a data requirement. I document limitations so the product does not imply evidence the data cannot provide.
8. **How do you ensure operational feasibility?**  
   I involve people who execute or govern the process, validate vehicle eligibility, availability, shifts, travel assumptions, and service constraints, and test an approved limited pilot if appropriate. I define guardrails and override paths before evaluating outcomes.
9. **How do you evaluate a pilot without overstating impact?**  
   I agree on baseline, comparison approach, measures, guardrails, timing, and decision owner first. I check for events, supply, or policy changes, report uncertainty, and do not attribute a simple before/after difference to the intervention without a credible design.
10. **What makes a stakeholder register useful after discovery?**  
    It stays linked to decisions and evidence. It records involvement, decision rights, needs, assumptions, approvals, and next action, and is revisited when scope or authority changes.

## 12. Task 3 completion and review criteria

Task 3 remains incomplete until the user has reviewed this documentation and completed the exercise. Before proposing completion, validate that:

- The Lead Dispatcher is the primary project role without unverified authority or organization claims.
- At least four secondary roles are considered and marked as candidates unless evidence confirms them.
- The register separates facts, assumptions, evidence, validation questions, and next steps.
- Decision rights, information needs, business questions, proposed measures, and deliverables are linked.
- Power–Interest placements are provisional until validated.
- Interview prompts cover decisions, data, constraints, approvals, outcomes, and affected groups.
- The user's exercise is reviewed; corrections and unresolved assumptions are recorded.
- The user approves the stakeholder analysis before Task 3 is marked complete.

No dataset analysis, cleaning, transformation, or Task 4 work is part of this task. Do not check Task 3 or advance the task count until review and approval.

## References and continuity

- Task 1 role and regulatory context: docs/business_understanding.md, which contains official TLC references and distinguishes regulator context from operator-level dispatch activity.
- Task 2 framing and candidate objectives: docs/business_problem_statement.md and docs/project_objectives.md.
- Current Task 3 register: docs/stakeholder_analysis.md.
- Assumptions and data limitations: docs/project_objectives.md and the Task 2 section of docs/phase_guides/phase_01_business_understanding.md.
