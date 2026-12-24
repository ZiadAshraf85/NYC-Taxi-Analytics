# NYC Taxi Analytics

An end-to-end analytics portfolio project exploring New York City taxi trip records for **2017–2018**. The project documents business understanding, data profiling and cleaning, exploratory analysis, business KPIs, and dashboard development using Microsoft Fabric, PySpark, Power BI, and a local React/Vite dashboard.

> **Scope note:** This repository contains project code, documentation, and dashboard assets. Raw trip data is not included. Reported Fabric execution results are documented from the project owner's records and are not a live connection to a Fabric workspace.

## Project goals

- Understand trip demand patterns across time and pickup locations.
- Assess trip, fare, payment, and operational characteristics.
- Document data quality checks and cleaning decisions.
- Define and calculate business KPIs for historical trip activity.
- Present findings through Power BI and an interactive web dashboard.

Historical completed trips describe recorded activity. They do **not** directly measure live ride requests, unmet demand, fleet availability, wait times, or dispatch performance.

## Technology

- **Microsoft Fabric / Lakehouse**
- **PySpark and Spark SQL**
- **Power BI (PBIP/PBIR source)**
- **React, Vite, and Recharts** for the local web dashboard
- **Jupyter notebooks** for analysis documentation and exploration

## Repository structure

```text
nyc-taxi-analytics/
├── data/                 # Layer placeholders; source data is excluded from Git
│   ├── bronze/
│   ├── silver/
│   ├── gold/
│   └── quarantine/
├── docs/                 # Business definitions, methodology, results, and status
├── fabric/               # Fabric workspace notes and execution log
├── notebooks/            # Analysis notebooks
├── powerbi/              # Power BI project source and DAX documentation
├── sql/                  # SQL workspace
├── src/                  # Reusable PySpark/source-code workspace
└── web-dashboard/        # React/Vite interactive dashboard
```

## Current project status

The project checklist records **62 of 100 tasks complete**. The current documented analysis covers 2017–2018. The 2019–2020 files are outside the current scope.

Key reported results include:
- **19,822,790** in-scope Silver trip records.
- **27,154.51** average trips per active day.
- **$12.22** average base fare.
- **Saturday** as the busiest weekday.
- **Brooklyn** as the highest total-amount pickup borough.

Definitions, caveats, and detailed results are in [`docs/business_kpis.md`](docs/business_kpis.md). See [`docs/project_status.md`](docs/project_status.md) and [`docs/project_checklist.md`](docs/project_checklist.md) for progress.

## Run the web dashboard locally

Requirements: Node.js 20.19+ or 22.12+ (Vite 8 requirement).

```bash
cd web-dashboard
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
```

The build runs the protected-runtime integrity check before Vite builds the app.

## Data and reproducibility

- Raw trip CSVs and generated Bronze/Silver/Gold/Quarantine data are intentionally excluded from version control.
- Follow [`data/README.md`](data/README.md) before adding data.
- Fabric workspace paths and execution results are documented in [`fabric/`](fabric/); the dashboard does not establish a live Fabric connection.
- The web dashboard uses the committed aggregate snapshot in `web-dashboard/src/data.json`.
- Check the relevant documentation for assumptions, validation boundaries, and known limitations before interpreting results.

## Documentation guide

| Topic | Document |
|---|---|
| Business problem and questions | [`business_problem_statement.md`](docs/business_problem_statement.md), [`business_questions.md`](docs/business_questions.md) |
| Data sources and profiling | [`data_sources.md`](docs/data_sources.md), [`data_profiling.md`](docs/data_profiling.md) |
| Cleaning methodology | [`data_cleaning.md`](docs/data_cleaning.md), [`before_after_cleaning_analysis.md`](docs/before_after_cleaning_analysis.md) |
| EDA findings | Temporal, trip characteristics, locations, outliers, and correlation documents in [`docs/`](docs/) |
| Business KPIs | [`business_kpis.md`](docs/business_kpis.md) |
| Power BI and semantic model | [`power_bi_dashboard_design.md`](docs/power_bi_dashboard_design.md), [`semantic_model_documentation.md`](docs/semantic_model_documentation.md) |
| Project progress | [`project_checklist.md`](docs/project_checklist.md), [`project_status.md`](docs/project_status.md) |

## Important limitations

- Fabric results are owner-reported project records; this repository does not include tenant credentials or a live Fabric verification process.
- The exact executed Fabric notebook source and full row-level disposition ledger are not included.
- Some data-quality and stage-count reconciliation items remain documented as open review points.
- Dashboard metrics must be interpreted according to the definitions and source limitations in the relevant documentation.

## License

No license has been assigned yet. Add a `LICENSE` file before allowing others to reuse or redistribute this project.
