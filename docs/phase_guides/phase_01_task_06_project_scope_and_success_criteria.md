# Phase 1 – Task 6: Project Scope and Success Criteria

**Status: In progress — scope document drafted; learner exercise and user review pending.**  
**Companion:** docs/project_scope_and_success_criteria.md. No data analysis or implementation is performed in this guide.

## A. Scope Fundamentals

### What project scope does

Project scope states the purpose, users, objectives, boundaries, inputs, activities, outputs, assumptions, constraints, and acceptance conditions for a project. It gives the team a shared agreement about what work belongs here, what does not, and what evidence is needed before a conclusion is accepted.

Scope protects analytical quality as well as time. Without a defined boundary, exploratory analysis can expand indefinitely, dashboard requests can replace business needs, and unsupported capabilities can be implied. Scope is revisited when new evidence or a valid change request appears; it is not a reason to hide a material data limitation.

### Deliverable, activity, exclusion, assumption, and constraint

- A **deliverable** is a reviewable artifact or result, such as a validated source inventory, a documented KPI catalogue, or an approved dashboard.
- An **activity** is work used to produce a deliverable, such as schema profiling or SQL analysis.
- An **exclusion** states what the current project will not deliver, such as live dispatch control. It can be reconsidered only through an approved scope change.
- An **assumption** is an unverified belief used for planning. It needs an owner and a validation action.
- A **constraint** is a real limitation on choices, such as data access, licensing, service rules, time, or safety. Do not confuse a guess about a constraint with a confirmed constraint.
- A **success criterion** is observable evidence that a deliverable meets an agreed quality or acceptance condition.
- A **target** is a desired numerical value or threshold. A target is not necessary for every delivery criterion and should not be invented where a baseline or owner is missing.

### Project delivery success versus business impact

Delivery success asks whether sources, models, calculations, dashboards, and documentation meet defined quality requirements. Business impact asks whether a service outcome changed because people used a recommendation. A delivered dashboard can be accurate and useful without yet proving lower wait times or better utilization. Impact requires an operational intervention, approved outcomes, baseline/comparison, and a credible evaluation design.

### Why assumptions and constraints are separate

An assumption may later be confirmed or rejected—for example, that pickup zones are useful planning units. A constraint limits feasible work—for example, an approved rule may prohibit a vehicle type from serving a location. Record the evidence, owner, and consequence for each. Never promote an assumption to a fact merely because it appears in a project document.

## B. Applying Scope to NYC Taxi Analytics

### Purpose and problem

The project builds a reproducible historical analytics workflow to support review of time-and-place service activity and, when validated operational data exist, inform vehicle-placement discussions. The problem is a decision-support need, not a finding that current dispatch is failing.

### Users and objectives

The project-defined primary role is the Lead Dispatcher. Operations Manager, Fleet Manager, Business Management, drivers, data owners, and accessibility/compliance reviewers remain potential roles until validated.

Use the approved wording in docs/project_objectives.md:
- BO1 — Improve evidence for time-and-place vehicle placement.
- BO2 — Maintain geographic and accessible service coverage.
- BO3 — Establish a repeatable planning process.
- AO1 — Establish what the available data can support.
- AO2 — Describe realized trip activity by time and location.
- AO3 — Describe trip performance and fare patterns.
- AO4 — Identify recurring route and weekly patterns.
- AO5 — Produce cautious, testable allocation recommendations.

These objectives are proposed for stakeholder validation; no numeric operating targets are approved.

### Dataset, time, geography, and technology

The project brief and inventory specify trip records for 2017–2020, calendar and data dictionary files, taxi-zone lookup and map assets. This is not proof of actual schema, year completeness, service scope, or field availability. Geography is the supplied NYC taxi-zone reference, subject to lookup and boundary validation.

The planned stack is Microsoft Fabric, Lakehouse, PySpark, SQL, Power BI, and Medallion Architecture:
- Bronze retains source-faithful project copies and lineage.
- Silver holds documented and validated transformations.
- Gold holds analytics-ready structures and approved measures.

These are planned deliverables, not implementations claimed as complete. Original source data remains read-only.

## C. In Scope and Out of Scope

In scope: authorized ingestion, source and schema understanding, data-quality assessment, cleaning and transformation under documented rules, EDA, SQL analysis, data modeling, KPI development, Power BI reporting, cautious insights/recommendations, QA, reproducibility, documentation, and portfolio presentation. These align with the official 100-task checklist; no checklist tasks are added or reordered.

Out of scope now: real-time dispatching, individual-request prediction without suitable request-level data and separate approval, measuring idle supply without availability records, request-to-pickup waiting time without matching events, causal impact from historical association, definitive fleet size or vehicle assignment without supply and operational constraints, and changing live policy. Additional evidence and a separately approved scope could make some future work possible.

## D. Success Criteria Learning

Review docs/project_scope_and_success_criteria.md for the category-by-category criteria matrix. Each criterion includes what is checked, how it is measured, required evidence, when it is validated, and whether it can be assessed now. Acceptance evidence should be testable: source lineage and reconciliation, transformation logs, SQL-to-model consistency, user task walkthroughs, and independent reproducibility.

Some project checks can be specified before data work, such as preserving source files and documenting metric definitions. Most can only be evaluated after the relevant implementation. Numeric quality thresholds and business targets remain proposed until data profiling, baseline analysis, and stakeholder approval. Do not make “all charts exist” a proxy for analytical quality.

## E. Six Practical Scope Scenarios

These scenarios are hypothetical learning examples:

1. **Request for a live car map:** Real-time dispatch needs live, permitted vehicle and request feeds, freshness guarantees, security, operational support, and separate decision authority. The historical analytics scope can document the gap; it should not claim a live feature.
2. **Request to predict each passenger’s next trip:** The current trip inventory does not establish request-level labels, identity, permission, or predictive validity. Keep individual prediction out of scope; first clarify the decision and evidence need.
3. **Trip file lacks reliable request timestamps:** The analyst may still describe realized trip duration if valid events exist, but cannot call it request wait time. Record the limitation and required source.
4. **Zone map and trip lookup do not align:** Do not force unmatched IDs into a borough. Validate reference versions, retain unknowns, and document the mapping issue before geographic conclusions.
5. **A manager asks for a 20% wait reduction target before a baseline:** Do not accept the number as analytically grounded. Explain the evidence required, establish a baseline if valid wait data exist, and ask the accountable owner to approve a target.
6. **A dashboard request expands to operational recommendations:** Clarify whether the request is a display or a new decision deliverable; check supply, service, accessibility, and approval requirements before including recommendations.

## F. Knowledge Assessment

Answer before using the key.

1. What does project scope help a team decide?
2. Distinguish an activity from a deliverable.
3. Why should real-time dispatching be out of scope for this historical-data project?
4. Name two conditions that could bring a currently excluded activity into a future project.
5. Distinguish a confirmed fact, working assumption, and unverified assumption.
6. How is a constraint different from an assumption?
7. Why can a complete Power BI dashboard fail the project’s analytical success criteria?
8. What evidence is needed to claim that a data transformation is reproducible?
9. Why are numerical data-quality thresholds deferred?
10. What would be needed to evaluate a claim that fleet placement reduced waiting?
11. What is the approved historical time scope, and what remains to validate?
12. How should unmapped taxi zones be treated before geographic analysis?
13. Which objective protects coverage from an aggregate-trip optimization?
14. Why is preserving the original dataset a separate criterion from transformation success?

### Answer Key

1. Purpose, users, objectives, deliverables, boundaries, assumptions, constraints, and acceptance evidence.
2. An activity is work (such as profiling); a deliverable is a reviewable output (such as a quality report).
3. Historical records do not provide a live dispatch/control capability or confirm timely supply feeds, access, security, and operational support.
4. A separate approved scope, validated data sources, an authorized owner, feasible technology, and agreed safety/acceptance criteria.
5. A confirmed fact has support in an authoritative brief/source; a working assumption is used provisionally; an unverified assumption remains open and needs evidence.
6. An assumption may prove false; a constraint is an evidenced limit on feasible decisions, though a supposed constraint may itself need validation.
7. Measures may be unsupported, definitions ambiguous, sources unreconciled, or visuals disconnected from stakeholder decisions.
8. Versioned code and parameters, source/lineage, repeatable run instructions, logs, reconciliation, and an independent rerun.
9. A threshold without a profile, risk context, or accountable owner may be arbitrary and may misstate acceptable quality.
10. Valid request and matched outcome timestamps, a baseline and comparison, intervention timing, guardrails, and confounder review.
11. 2017–2020 is the proposed source period; actual coverage, completeness, service scope, timestamp semantics, and comparability remain to validate.
12. Preserve as unknown/unmapped, investigate reference versions and source values, and exclude or group only by approved rules.
13. BO2 — Maintain geographic and accessible service coverage.
14. Transformations can create new outputs; the original source must remain a stable reference and evidence of provenance.

## G. Data Analyst Interview Preparation

1. **How do you define project scope?**  
   I start with the decision, audience, objectives, inputs, deliverables, boundaries, assumptions, constraints, and acceptance evidence. I trace the work to an approved task plan and record changes.
2. **How do you manage scope creep?**  
   I clarify the new decision and value, compare it with current objectives and evidence, identify data/technology/approval needs, and document whether it is included now or requires a change.
3. **How do you distinguish delivery success from business impact?**  
   Delivery success is evidenced by correct, reproducible, usable outputs. Business impact requires an operational change and suitable outcome evaluation; a dashboard alone does not prove impact.
4. **What do you do when a stakeholder requests an unsupported metric?**  
   I explain what source evidence is missing, offer a clearly labeled supported measure, and document the requirement and decision owner needed to close the gap.
5. **How do you set measurable success criteria without inventing targets?**  
   I define observable validation evidence now and label target values pending until profiling, baseline, constraints, and accountable approval are available.
6. **How do you document assumptions?**  
   I label the assumption, source, owner, impact if false, and validation action. I keep it separate from confirmed facts and constraints.
7. **How do you ensure a project recommendation is in scope?**  
   I trace it to an objective and official question, confirm the available evidence and authority, and state conditions or data gaps rather than overclaiming.
8. **How do you protect data lineage?**  
   I preserve immutable source inputs, record versions and transformations, reconcile outputs, and make the processing reproducible.
9. **What would you say if asked whether the project improved utilization?**  
   I would not claim that from a historical dashboard. I would require an approved operational pilot, valid availability and activity measures, a baseline/comparison, and guardrails.
10. **How do you adapt scope when data are incomplete?**  
    I keep supported descriptive work, mark blocked questions, identify additional sources, and seek approval for any scope change; I do not silently redefine a KPI.

## H. Practical Exercise: Write and Defend Scope

Write your own concise scope statement and success criteria using docs/project_scope_and_success_criteria.md as a reference, not a completed answer. Include:

- project purpose and business problem;
- primary role and potential users with validation status;
- business and analytical objectives;
- data, date, geography, technology, and architecture scope;
- at least five in-scope and five out-of-scope items with reasons;
- separate confirmed facts, working assumptions, unverified assumptions, and constraints;
- at least one measurable criterion for each of the seven success categories;
- method and evidence for each criterion, validation phase, and whether it can be evaluated now;
- one example where a deliverable succeeds but business impact remains unproven;
- a change-control rule for a new stakeholder request.

| Scope area | Your proposed statement | Evidence or assumption | Owner / validation step |
|---|---|---|---|
| Purpose and decision |  |  |  |
| Users |  |  |  |
| Business and analytical objectives |  |  |  |
| Dataset/time/geography |  |  |  |
| Technology/architecture |  |  |  |
| In scope |  |  |  |
| Out of scope |  |  |  |
| Confirmed facts |  |  |  |
| Assumptions and constraints |  |  |  |
| Success criteria and evidence |  |  |  |

Do not invent numeric thresholds, stakeholder approvals, or capabilities. Defend why each boundary helps the decision and what evidence could change it.

## I. Task 6 Review Gate

Task 6 is not complete until the user submits the exercise and it is reviewed. Verify that scope aligns with BO1–BO3, AO1–AO5, the seven-question project intent, and the official checklist; excludes unsupported capabilities; separates fact from assumption and constraint; contains evidence-based criteria across all seven categories; distinguishes delivery from business impact; and records unresolved cross-document status and wording conflicts. Do not mark Task 6 complete or start Task 7 automatically.

## Recommended Study Sequence

1. Read the scope purpose, objectives, and boundaries.
2. Review facts, assumptions, and constraints separately.
3. Study the success-criteria matrix and distinguish evaluable-now from later criteria.
4. Work through the six scenarios.
5. Complete the practical scope exercise.
6. Answer the assessment and interview prompts.
7. Submit your scope and criteria for review.