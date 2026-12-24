# NYC Taxi Analytics — Project Scope and Success Criteria

**Status: Draft for review — Task 6 is in progress. Scope and criteria are proposed; exercises, approvals, and implementation evidence are pending.**

## 1. Project Purpose

NYC Taxi Analytics is a portfolio project to build a reproducible historical analytics workflow using Microsoft Fabric, a Lakehouse, PySpark, SQL, Power BI, and Medallion Architecture. It is intended to support review of time-and-place taxi service activity and, where appropriate validated operational data become available, help the Lead Dispatcher consider vehicle placement while protecting service coverage.

The project will demonstrate professional practices across data acquisition, understanding, quality assessment, transformation, analysis, modeling, visualization, interpretation, quality assurance, and documentation. The project is not a live dispatch system and does not claim that current operations are failing or that the analysis itself changes service outcomes.

## 2. Business Problem

Taxi operators must position finite, time-varying vehicle and driver capacity across locations while serving different service models and constraints. The project-defined Lead Dispatcher needs trustworthy evidence about where and when recorded trip activity occurs, plus request, supply, outcome, and service-guardrail data where available, to review placement decisions.

This is a problem to validate with the intended stakeholder. The local trip inventory alone cannot establish total customer demand, unmet requests, available vehicles, waiting time, utilization, or the causal effect of moving vehicles. See docs/business_problem_statement.md.

## 3. Stakeholders and Intended Users

- **Primary project-defined role:** Lead Dispatcher. The brief names this role as the intended user. It does not establish a particular person, employer, dispatch authority, workflow, or approval rights.
- **Potential secondary users:** Operations Manager, Fleet Manager, Business Management, drivers or representatives, data owner/steward, and accessibility/compliance reviewers. These roles and needs remain unvalidated in docs/stakeholder_analysis.md.
- **Delivery users:** Data Analyst / Analytics Engineer and future report or dashboard users; actual project staffing and access remain unconfirmed.

Do not present candidate roles, interviews, or operational requirements as confirmed.

## 4. Business and Analytical Objectives

This project retains the objectives in docs/project_objectives.md:

### Business objectives

- **BO1 — Improve evidence for time-and-place vehicle placement.**
- **BO2 — Maintain geographic and accessible service coverage.**
- **BO3 — Establish a repeatable planning process.**

These objectives are proposed for stakeholder validation. They are not approved targets or claims of current performance.

### Analytical objectives

- **AO1 — Establish what the available data can support.**
- **AO2 — Describe realized trip activity by time and location.**
- **AO3 — Describe trip performance and fare patterns.**
- **AO4 — Identify recurring route and weekly patterns.**
- **AO5 — Produce cautious, testable allocation recommendations.**

AO5 is conditional: if operational supply/outcome data are unavailable, deliver documented hypotheses and evidence gaps instead of an optimized allocation.

## 5. Dataset and Time Scope

### Dataset scope

The supplied inventory describes NYC taxi trip records, calendar data, taxi-zone lookup data, a data dictionary, and taxi-zone map assets (shapefile components and JSON). It lists year-named trip records from 2017 through 2020. This is inventory-level information; actual schemas, record grain, service composition, date coverage, completeness, and field availability must be verified later.

The original folder is D:\data camp\data analysis\project\taxi_trip_data. It is read-only for this project. Ingestion, when reached in the authorized data-acquisition phase, should create project-managed copies and leave the original source files unchanged.

### Time scope

- **Proposed source period:** 2017–2020, as specified by the current project brief and inventory.
- Actual timestamps, coverage gaps, partial years, file versions, timezone, calendar definitions, and service reporting periods remain subject to source validation.
- The project will not claim complete or comparable annual/weekly coverage until verified.
- Trip dates describe historical service; they do not provide a current or real-time fleet view.

### Geographic scope

- **Proposed geography:** NYC taxi zones represented in the supplied zone lookup and map assets.
- Validate zone identifiers, boundary/lookup versions, borough mapping, missing/unknown IDs, and which service types the records represent.
- Do not assume that taxi zones align with an operator’s dispatch territories, coverage commitments, or legal service eligibility.

## 6. Technology and Architecture Scope

The planned technology is:

- **Microsoft Fabric:** project workspace and analytical environment, subject to account, capacity, and feature availability.
- **Lakehouse:** managed storage and analytical tables; not yet claimed as configured.
- **PySpark:** planned for scalable ingestion, validation, and transformation where appropriate.
- **SQL:** planned for reproducible business analysis and queryable model outputs.
- **Power BI:** planned for KPI and decision-support reports after definitions and data are validated.
- **Medallion Architecture:**
  - **Bronze:** source-faithful project copies and ingestion metadata; preserve the original dataset separately and unchanged.
  - **Silver:** documented, validated, standardized data with explicit quality handling and lineage.
  - **Gold:** analytics-ready facts, dimensions, and measures for approved business questions.

Architecture stages describe intended design, not completed implementation. Do not report a workspace, Lakehouse, pipeline, table, model, or dashboard as existing until evidenced in a later task.

## 7. In-Scope Activities

The project scope aligns with the official 100-task checklist and does not add or reorder checklist tasks:

- Business understanding: stakeholders, business questions, KPIs, scope, and success criteria.
- Microsoft Fabric data acquisition: workspace/Lakehouse setup and authorized copies of the source files.
- Data understanding: provenance, schemas, dictionary, grain, date coverage, relationships, and data-quality limitations.
- Data quality assessment, cleaning, and transformation under documented rules while preserving source files.
- Exploratory Data Analysis of validated realized trips.
- SQL-based analysis of the official Business Questions where the validated sources support them.
- Data modeling and Power BI reports for approved definitions and supported measures.
- Business interpretation, evidence-based options, limitations, and a pilot/evaluation approach if operational evidence permits.
- Quality assurance, reconciliation, documentation, and a portfolio presentation of the work actually completed.

The workflow must follow task order and evidence gates. This document does not start Task 7 or any technical implementation.

## 8. Out-of-Scope Activities and Evidence Gates

The following are outside the current deliverable unless new validated sources, approved scope, and suitable methods are added:

- **Real-time dispatching:** historical files and a Power BI report do not constitute a live dispatch/control system. This could be reconsidered only with approved, timely operational feeds and a separate implementation scope.
- **Predicting individual customer requests:** not supported by the current trip inventory alone. Forecasting would require a validated target population, request-level labels/features, leakage and fairness review, and a separately approved modeling objective.
- **Actual idle vehicle supply or utilization:** cannot be measured from trip counts alone; requires status/availability and driver/vehicle time records with an approved denominator.
- **Actual waiting or response times:** requires request and matched service-event timestamps under an agreed event definition; trip start/end duration is not request-to-pickup wait.
- **Causal impact of allocation changes:** historical correlation or before/after comparison alone is insufficient. Requires a suitable intervention design, baseline/comparison, timing, outcomes, and confounder review.
- **Definitive vehicle allocation or fleet-size decisions:** require request, supply, eligibility, coverage, service, shift, and operational feasibility data plus an authorized decision owner. Trip counts can identify investigation areas, not prove need.
- **Changes to live operating policy, deployment, or dispatch practice:** require authority, safety, legal/service review, and stakeholder approval beyond this analytical portfolio.
- **Unvalidated claims of service failure, regulatory noncompliance, or customer harm:** require direct evidence and authorized review.

An out-of-scope activity may become a future project if its data, authority, risk, and acceptance criteria are explicitly approved. It is not assumed to be impossible forever.

## 9. Assumptions and Constraints

### Confirmed project facts

- The user’s brief defines NYC Taxi Analytics as the project and sets its root at D:\data camp\data analysis\project\nyc-taxi-analytics.
- The brief identifies the Lead Dispatcher as the primary project-defined user.
- The supplied inventory describes trip, calendar, zone lookup, dictionary, and zone-map assets and a 2017–2020 trip period.
- The requested planned stack is Microsoft Fabric, Lakehouse, PySpark, SQL, Power BI, and Bronze/Silver/Gold.
- No dataset rows or schemas were inspected for Tasks 5 or 6; no analysis, cleaning, or transformation was performed during this documentation work.

### Working assumptions

These are planning assumptions, not facts:

- The listed assets are intended source inputs for the portfolio.
- Validated trip records may support historical realized-activity summaries.
- Time and taxi-zone geography are useful analytical dimensions if definitions and coverage validate.
- A Gold model and Power BI deliverable can be designed after the source, requirements, and Fabric environment are verified.
- Original source files remain read-only; transformations use managed project copies.

### Unverified assumptions

- The trip records contain required timestamps, fare, distance, duration, pickup/drop-off identifiers, service type, or stable trip grain.
- The files cover all intended dates, services, areas, and records without material reporting gaps.
- Request, cancellation, fulfillment, wait, dispatch, vehicle-status, driver-shift, repositioning, accessibility, or coverage data exist or are accessible.
- Candidate stakeholders have the roles, authority, needs, approval rights, or policies described in discovery materials.
- The Fabric account, capacity, licenses, region, and features needed for implementation are available.
- Borough mappings, zone boundaries, and service eligibility align with a particular operator’s operating areas.

### Data constraints

- The current source inventory is not a schema or quality assessment.
- Historical completed trips represent realized service, not all requests or live supply.
- Field names, data types, grain, units, valid ranges, nulls, duplicates, timezones, mapping version, and source lineage are not verified.
- Published data can have reporting limitations; local file quality must be measured rather than presumed.
- The 2017–2020 period may not be representative of current operations; comparability and external changes require evaluation.

### Technical constraints

- Workspace/Lakehouse, Fabric capacity, access, data size limits, refresh, and security configuration are not yet validated.
- The storage format, schema evolution, partitioning, and performant query strategy depend on later inspection and implementation.
- Power BI licensing, gateway, publishing, and sharing rights are not assumed.
- Original data must not be overwritten; ingestion and transformation require traceable copies and access controls.

### Business constraints

- Actual dispatch authority, service commitments, time horizon, service definitions, accessibility safeguards, legal/geographic restrictions, and decision cadence are unknown.
- Targets and operational thresholds require an accountable business owner and a validated baseline.
- Aggregate optimization must not conceal service or accessibility impacts.
- No direct operational change can be recommended or implemented without an authorized owner and appropriate review.

## 10. Success Criteria

Targets that depend on a baseline, stakeholder approval, or data profile are **Proposed – Pending Validation**. The project can still define evidence-based completion checks without inventing numeric thresholds. Passing a delivery criterion does not prove real-world business impact.

| Category | Success criterion | Measurement method | Evidence required | Validation stage | Evaluability |
|---|---|---|---|---|---|
| Data Quality | Source files, provenance, schema, grain, units, and coverage are documented; unknowns are explicit. | Reconcile inventory/ingestion metadata; review schema and dictionary; profile required fields and periods. | Source manifest, schemas, lineage, data dictionary, quality report, exceptions log. | Data Acquisition / Data Understanding (Tasks 7–23). | Later only; current inventory is insufficient. |
| Data Quality | Quality exceptions are handled by approved rules or visibly retained and qualified; no silent deletion or unsupported imputation. | Compare exception counts before/after approved handling; inspect samples and reconciliation. Acceptance thresholds are Proposed – Pending Validation. | Rule register, profiling outputs, before/after reconciliation, review record. | Data Cleaning and QA. | Later only. |
| Data Transformation | Bronze preserves source-faithful copies and lineage while originals remain unchanged. | Compare file manifests and approved hashes/metadata; trace each Bronze object to source. | Read-only source access, source/Bronze manifests, ingestion logs, hash comparison if authorized. | Data Acquisition / QA. | Later only. |
| Data Transformation | Silver rules are documented, versioned, reproducible, and reconcile inputs, outputs, and quarantined/excluded records. | Re-run transformation and compare outputs; reconcile row/record counts and rule outcomes. | PySpark code, parameters, logs, reconciliation tables, exception disposition. | Data Cleaning / QA. | Later only. |
| Analytical | Each official Business Question is answered only when validated data support it; otherwise the deliverable states the evidence gap. | Requirements-to-source matrix; independently recompute summaries; check scope, denominator, unit, and comparison. | SQL, metric definitions, validated source fields, result reconciliation, caveats. | EDA / SQL & Business Analysis. | Later only. |
| Analytical | KPI calculations are reproducible and consistently defined across SQL and Power BI. | Reconcile semantic measures to approved SQL outputs for agreed test slices and totals. | KPI dictionary, queries, model measures, reconciliation evidence. | SQL / Modeling / QA. | Later only. |
| Data Modeling | Model grain, fact/dimension roles, relationships, time/geography definitions, and unknown members are documented and appropriate to decisions. | Review model diagram and grain statements; run relationship, filter, and total checks. | Model documentation, test queries, validated mappings, peer review. | Data Modeling & Power BI. | Later only. |
| Dashboard | Every page/visual serves an approved question and shows metric definition, period, units, filters, and material caveats. | Requirements-to-visual traceability review; inspect interactions, totals, and user tasks. | Report, design notes, measure definitions, QA checklist and review evidence. | Dashboard development / QA. | Later only. |
| Dashboard | Intended users can interpret and navigate the report for agreed tasks; no visual implies unsupported real-time supply or total demand. | User acceptance walkthrough and documented issue resolution; target/threshold for acceptance is Proposed – Pending Validation. | Stakeholder review, test scenarios, issue log, approved wording. | User acceptance / QA. | Later only; user roles and access unconfirmed. |
| Business Insight | Each recommendation distinguishes observation, interpretation, assumption, alternative explanation, and decision owner. | Review claims against underlying measure/source; trace every recommendation to evidence and limitations. | Insight register or report, evidence links, stakeholder review. | Insights & Recommendations / QA. | Later only. |
| Business Insight | Operational impact is claimed only after an approved evaluation design and suitable outcome data. | Confirm baseline, comparison, intervention timing, outcomes, guardrails, and confounders before interpreting impact. | Pilot protocol, operational data, results and approval. | Future pilot, outside current historical analysis. | Not evaluable now. |
| Documentation & Reproducibility | Another analyst can reproduce key tables and visuals from documented sources, definitions, code, and parameters. | Independent rerun and compare outputs to approved tolerance/rounding rules. | Source inventory, notebooks/scripts/SQL, run instructions, environment notes, reproduction record. | QA / Documentation. | Later only. |
| Documentation & Reproducibility | Scope, limitations, decisions, KPI definitions, lineage, and unresolved issues are professionally documented in English. | Completeness and consistency review across artifacts; confirm no unsupported fields, results, or approvals. | Project documentation, checklist and review log. | Every phase; final QA. | Partly evaluable now for documentation completeness, not implementation. |

No arbitrary row-count, missingness, performance, or business-improvement threshold is set here. Where a numeric threshold matters, profile the data and ask the accountable stakeholder to approve the target. Project delivery success means the agreed analysis is correct, reproducible, understandable, and appropriately limited. It is not proof that utilization improved, waiting fell, or fleet decisions changed.

## 11. Status and Cross-Document Reconciliation

Current source files contain two open inconsistencies:

1. The Task 5/6 request describes Task 3 stakeholder documentation as approved and Task 4 documentation as completed. The checklist marks Tasks 1–4 checked, while the tracker and project_status.md record only Tasks 1–2 complete (2/100). Task 3/4 narrative documents say review is pending. This scope document does not change prior task evidence or infer approvals; reconcile the status record before using its totals.
2. The seven Business Questions in the Task 5 instructions differ from wording in docs/business_questions.md for several questions. docs/required_kpis.md preserves the Task 5 wording and documents the differences. Confirm the canonical set before final approval.

Tasks 5 and 6 remain unchecked pending their own exercises and review. No later task has started.

## References and continuity

- Business problem: docs/business_problem_statement.md
- Objectives and candidate operational measures: docs/project_objectives.md
- Stakeholder roles and evidence status: docs/stakeholder_analysis.md
- Task 4 catalogue: docs/business_questions.md
- Official checklist and task tracking: docs/project_checklist.md and docs/task_tracker.md

