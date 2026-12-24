# Stakeholder Analysis and Working Register

**Status: Draft for review — Task 3 is in progress. No stakeholder interviews or organization-specific validation have been documented.**

## Purpose

This register identifies stakeholders whose decisions, information, approvals, or operational experience may matter to NYC Taxi Analytics. It is limited to evidence in the project brief and current documentation. It does not describe a verified operator, company structure, named individual, fleet, dispatch workflow, or actual decision authority.

No dataset rows, schemas, or statistics were reviewed for this stakeholder task. The original dataset was not modified. This is a discovery aid, not evidence that a listed candidate exists or has agreed to participate.

## Evidence status

- **Confirmed project fact:** The brief names a Lead Dispatcher as the intended primary user.
- **Not confirmed:** A particular person, employer, reporting line, dispatch authority, workflow, fleet structure, shift pattern, source system, or organization chart.
- **Potential stakeholder:** Every additional role below is a hypothesis until validated by an appropriate source.
- **Internal/external:** Relative to the target operator, this remains TBD because the target organization has not been identified. An analyst could be internal or external.
- **Power and interest:** All estimates are provisional. No stakeholder interviews or organizational assessment have been conducted.

## Working stakeholder register

| Stakeholder / role | Evidence status | Internal or external | Primary or secondary | Potential decisions, responsibilities, or impact | Potential information needs | Provisional influence / interest | Validation questions and evidence needed | Status / next step |
|---|---|---|---|---|---|---|---|---|
| Lead Dispatcher | Confirmed as a project-defined target role by the user brief; no individual or organization verified | TBD relative to operator | Primary project role | May use analysis in dispatch or placement decisions; authority unknown | Decision-time view of activity, supply, coverage, constraints, exceptions; exact need unknown | Influence potentially meaningful to daily use; authority unknown. Interest presumed for project fit, to confirm. | Who represents this role? Which decisions are owned, recommended, shared, or escalated? What workflow, service rules, data, and success measures apply? Validate through interview or approved role documentation. | Open. Confirm representative, rights, definitions, and review process before recommendations. |
| Operations manager / dispatch supervisor | Potential — unvalidated | TBD | Secondary candidate | Could approve or govern priorities, staffing, workflow, or service outcomes | Service measures, constraints, cost, escalation and approval requirements | Unknown; estimate depends on actual approval rights | Does the role exist? What does it approve? What is its relation to the dispatcher? Interview or documented process. | Open. Confirm whether involvement is needed. |
| Fleet manager / vehicle coordinator | Potential — unvalidated | TBD | Secondary candidate | Could coordinate vehicle readiness, eligibility, maintenance, or assignment | Vehicle status, qualifications, availability timing, downtime and fleet constraints | Unknown | Who owns vehicle availability and eligibility definitions? What systems and constraints apply? | Open. Validate if supply-side analysis is in scope. |
| Drivers / driver representative | Potential — unvalidated group | TBD | Secondary candidate | May execute or be affected by instructions; can provide feasibility and workflow feedback | Instructions, shift and travel constraints, safety, service requirements and feedback route | Unknown; varies by representation and decisions | Who represents drivers? What constraints affect feasible repositioning? What consultation or safety process applies? | Open. Identify an appropriate engagement path if relevant. |
| Business owner / senior management / project sponsor | Potential — unvalidated | TBD | Secondary candidate | Could sponsor work and approve scope, resources, risk tolerance, or success targets | Business value, cost, outcomes, risk, evidence and limitations | Unknown; potentially high only if sponsor/approver | Who sponsors the work? Who approves objectives, targets, pilot, or adoption? | Open. Confirm sponsor and sign-off route. |
| Data owner / data steward / system administrator | Potential — unvalidated | TBD | Secondary candidate | Could govern definitions, access, refresh, lineage, retention, and permitted use | Source inventory, field definitions, quality, access controls, handling and refresh | Unknown; may influence access | Who owns each source? What are definitions, access approvals, permitted uses, and refresh constraints? | Open. Identify if operational sources are introduced. |
| Customer service / service-quality representative | Potential — unvalidated | TBD | Secondary candidate | Could classify customer issues or service exceptions | Complaint, cancellation, wait, feedback, and recovery definitions if recorded | Unknown | Does this function/data exist? Are records representative and permitted for this use? | Open. Validate whether feedback is in scope. |
| Accessibility / compliance representative | Potential — unvalidated | TBD | Secondary candidate | Could review service commitments, policies, or safeguards | Applicable requirements, service coverage, approved measures, evidence sources | Unknown; depends on obligations and formal role | Which obligations apply? Who is authoritative for interpretation and approval? What source supports the requirement? | Open. Do not infer requirements; obtain authoritative review if relevant. |
| Data analyst / analytics engineer | Potential delivery role; staffing is not organization-verified | Internal or external TBD | Secondary delivery role | May implement reproducible analysis within approved scope | Validated requirements, definitions, access, quality, acceptance and maintenance criteria | Technical influence over implementation; no business authority assumed | Who builds, reviews, maintains, and approves outputs? What access and release procedures apply? | Open. Confirm responsibilities and technical reviewer. |
| TLC / relevant public authority | TLC’s regulatory context is documented in Task 1; project-specific engagement is unconfirmed | External if engaged | Secondary context/source, not presumed operator decision maker | Potential source of regulation or public documentation; authority over a particular decision must be established from official sources | Applicable official rules, definitions, public records and guidance | Context-specific; not estimated for operator dispatch decisions | Which official sources and requirements apply? Is direct engagement needed? | Consult authoritative published sources as appropriate; do not presume involvement or approval. |

## Decision and information traceability

These are candidate needs until a stakeholder confirms them. Any KPI or target remains proposed until a business owner approves its definition and the data owner validates its source.

| Candidate need | Candidate business decision/question | Candidate analysis | Candidate measure | Potential deliverable | Main evidence gap |
|---|---|---|---|---|---|
| Understand historical service activity by place and time | Where should coverage or shift planning be reviewed? | Summarize validated completed pickups by time, area, and service type if supported | Realized pickups, explicitly not total demand | Time-and-area summary with definitions and caveats | Actual schema, service scope, request, supply and coverage data |
| Assess a proposed operating change | Did an approved change improve agreed outcomes while maintaining guardrails? | Establish baseline and an appropriate pilot/comparison design | Approved outcome and guardrail measures | Pilot scorecard and decision memo | Baseline, request/dispatch outcomes, availability, timing, owner and target |
| Check feasible vehicle placement | Which eligible vehicles can serve which requests or areas? | Join valid availability and eligibility information to decision-time needs | Eligible available supply; utilization only with valid numerator and denominator | Feasibility or exception view | Vehicle status, qualifications, timing, permissions and join keys |
| Protect service commitments | Could a proposed plan reduce service for a required group or area? | Evaluate approved outcomes by relevant category and geography | Coverage or service outcome if validly defined and available | Guardrail summary and review record | Applicable obligations, approved segmentation, source quality and reviewer |

Completed trip records, if their contents support the analysis, can represent realized trips. They do not alone establish all requests, unmet demand, wait time, available vehicles, or causal impact. See docs/business_problem_statement.md and docs/project_objectives.md for project framing and limitations.

## Open validation log

No validation evidence has yet been entered for Task 3. Add an item only after a source has actually been consulted.

| Date | Role/source consulted | Fact or decision confirmed | Remaining uncertainty | Evidence reference / follow-up | Owner |
|---|---|---|---|---|---|
| Not yet validated | — | — | Organization-specific roles, authority, workflow, and stakeholder needs remain open | Await user review and exercise; conduct interviews only if the organization and access are established | Project owner / analyst TBD |

## Review status

Task 3 is not complete. The stakeholder learning exercise and user review are pending. Do not mark Task 3 complete in docs/task_tracker.md or docs/project_checklist.md until the exercise is reviewed, the register is corrected as appropriate, and the user approves the final analysis. Do not begin Task 4 or dataset analysis as part of this task.
