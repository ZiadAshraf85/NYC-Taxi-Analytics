<div align="center">

# 🚕 NYC Green Taxi Analytics 🗽

### 🚦 19.8 million trips · 2 years · 1 city 🌆

![Taxi](https://img.shields.io/badge/NYC-Green%20Taxi-F7B731?style=for-the-badge&labelColor=111111)
![Years](https://img.shields.io/badge/Years-2017--2018-F7B731?style=for-the-badge&labelColor=111111)
![Trips](https://img.shields.io/badge/Trips-19.8M-F7B731?style=for-the-badge&labelColor=111111)

🟨⬛🟨⬛🟨⬛🟨⬛🟨⬛🟨⬛

</div>

An end-to-end data analytics project focused on exploring NYC Green Taxi trip records from 2017 and 2018. Using Microsoft Fabric, the project transforms large-scale trip data into actionable business insights through data exploration, analysis, and interactive visualization. It examines trip demand patterns, geographic distribution, revenue performance, and passenger behavior to uncover meaningful trends and support data-driven decision-making.

## 📸 Dashboard Preview
An interactive dashboard designed to explore NYC Green Taxi data across five analytical perspectives.

01. Executive Overview

<p align="center">
  <img src="docs/images/dashboard/01-executive-overview.svg" width="100%" alt="Executive Overview Dashboard"/>
</p>

High-level overview of trip volume, revenue, average fares, and overall demand performance.

02. Time & Demand Analysis

<p align="center">   <img src="docs/images/dashboard/02-time-demand-analysis.svg" width="100%" alt="Time and Demand Analysis Dashboard"/> </p>

Explore temporal patterns in taxi demand across months, weekdays, and hours.

03. Geographic Analysis

<p align="center">   <img src="docs/images/dashboard/03-geographic-analysis.svg" width="100%" alt="Geographic Analysis Dashboard"/> </p>

Analyze trip distribution across NYC boroughs, pickup and drop-off zones, and popular routes.

04. Revenue & Fare Analysis

<p align="center">
  <img src="docs/images/dashboard/04-revenue-fare-analysis.svg" width="100%" alt="Revenue and Fare Analysis Dashboard"/>
</p>

Understand revenue trends, fare distribution, and differences in trip amounts.

05. Trip Behavior & Operations

<p align="center">
  <img src="docs/images/dashboard/05-trip-behavior-operations.svg" width="100%" alt="Trip Behavior and Operations Dashboard"/>
</p>

Investigate trip characteristics and operational patterns to identify meaningful insights.

<p align="center">
  <i>Built to turn large-scale NYC taxi trip records into actionable analytical insights.</i>
</p>

The local React dashboard has five pages:

| Page | What it shows |
|---|---|
| 📌 Executive Overview | Headline figures, monthly amount, trips by borough |
| ⏱️ Time & Demand | Daily, weekday and monthly trips |
| 🗺️ Geographic | Borough trips and amounts, pickup zones |
| 💵 Revenue & Fare | Monthly and borough amounts, fares, payment types |
| 🚕 Trip Behavior | Passengers, distance, rate codes, trip types |

> ⚠️ The dashboard is built from the **raw, uncleaned** files, so its figures differ from the cleaned-data results below.

## 🚏 Business Problem

Taxi trip records are too large and detailed to guide decisions in raw form. This project summarizes them to show patterns in trip activity, location and trip amounts.

Completed trips show recorded activity only. They do not measure unmet demand, fleet availability or passenger waiting time.

## 🎯 Project Objectives

- Describe trip activity over time.
- Identify busy pickup zones, drop-off zones and routes.
- Compare trip amounts and fares across boroughs.
- Present the results in a dashboard.

## 🗂️ Dataset Overview

| Dataset | Records |
|---|---:|
| Green Taxi trips, 2017 | 11,740,667 |
| Green Taxi trips, 2018 | 8,807,303 |
| **Raw total** | **20,547,970** |
| Cleaned trips (Silver) | 19,822,790 |
| Quarantined | 18,174 |
| Taxi Zone Lookup | 265 |

Silver and quarantine together leave 707,006 raw rows not yet reconciled. Silver still contains 751 exact duplicate extra rows. The 2019 and 2020 data are outside the scope, and raw files are not in the repository.

## 🧼 Before and After Cleaning

| Measure | 🔴 Before (Bronze) | 🟢 After (Silver) |
|---|---:|---:|
| Total rows | 20,547,970 | 19,822,790 |
| 2017 pickups | 11,740,514 | 11,379,031 |
| 2018 pickups | 8,806,832 | 8,443,759 |
| Pickups outside 2017–2018 | 624 | 0 |

**96.47%** of raw rows are in Silver. The 3.53% difference (725,180 rows) comes from both cleaning and scope filtering.

### 🛠️ Issues handled

| Issue | Rows | Action |
|---|---:|---|
| Passenger count of 0 | 10,761 | Quarantined |
| Zero distance and zero fare | 7,326 | Quarantined |
| Trip longer than 24 hours | 8 | Quarantined |
| Negative financial values, unresolved | 4 | Quarantined |
| Negative financial values | 759 | Corrected |
| Pickup year out of scope (late check) | 81 | Quarantined |

The final quarantine holds 18,174 rows. Reason counts can overlap, so they do not add up exactly. 751 exact duplicate extra rows remain.

## 🧰 Technologies and Tools

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white) ![Spark](https://img.shields.io/badge/Apache%20Spark-E25A1C?style=flat-square&logo=apachespark&logoColor=white) ![Jupyter](https://img.shields.io/badge/Jupyter-F37626?style=flat-square&logo=jupyter&logoColor=white) ![React](https://img.shields.io/badge/React-19-20232A?style=flat-square&logo=react&logoColor=white) ![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)

| Stage | Tool | Used for |
|---|---|---|
| 🏠 Storage | Microsoft Fabric Lakehouse | Bronze, Silver and quarantine data |
| ⚙️ Processing | PySpark | Cleaning and KPI calculations |
| 🔎 Querying | Spark SQL | Five business queries |
| 📓 Exploration | Jupyter notebooks | Profiling and analysis |
| 📐 Modeling | Power BI and DAX | Report design and draft measures |
| 🖥️ Dashboard | React, Vite, Recharts | Local web app |

## 🏙️ Project Architecture

```mermaid
flowchart LR
    A[🚕 Raw CSV files] --> B[🟫 Bronze]
    B --> C[⬜ Silver]
    B --> Q[🚧 Quarantine]
    C --> K[📊 EDA and KPIs]
    A --> W[🖥️ Web dashboard snapshot]
```

Bronze, Silver and quarantine outputs are recorded from Fabric runs. A Gold layer is planned. The web dashboard has no live Fabric connection.

## 🛣️ Data Processing Workflow

1. 📥 Load the trip files and zone lookup into Bronze.
2. 🔎 Profile the data.
3. 🧼 Clean it, writing Silver and quarantine outputs.
4. 📈 Explore the data and calculate KPIs.

The full cleaning code has not yet been exported to this repository.

## 🔍 Exploratory Data Analysis

Profiling and analysis notebooks are in [`fabric/notebooks`](fabric/notebooks) and [`notebooks`](notebooks). KPI definitions and results are in [`docs/business_kpis.md`](docs/business_kpis.md).

## 💡 Key Business Insights

| Metric | Result |
|---|---:|
| 💵 Total trip amount | $290,003,286.70 |
| Average base fare | $12.22 |
| Average daily trips | 27,154.51 |
| Estimated weekly trips | 190,081.55 |
| 🔥 Busiest weekday | Saturday |
| 😴 Quietest weekday | Monday |
| ⏰ Peak revenue hour | 18:00 |
| Highest total amount, by pickup borough | Brooklyn |
| Highest average fare, by borough | Bronx |
| Same-borough trips | 16,942,312 (85.47%) |
| 📍 Top pickup and drop-off zone | East Harlem North |
| 🗺️ Top route | Astoria → Astoria |

Results are from the cleaned data, as recorded from Fabric runs. Trip amount is not profit or driver income.

## 📊 Dashboard Features

- 🎛️ Filters for year, month and pickup borough.
- 📊 Five pages of cards, charts and tables.
- 💾 Runs locally from a committed aggregate snapshot.

## 📂 Repository Structure

```text
📦 NYC-Taxi-Analytics
├── 📚 docs/        definitions, methods, results
├── 🧵 fabric/      notebooks and execution log
├── 📓 notebooks/   analysis notebooks
├── 🖥️ powerbi/     React web dashboard
├── 🗃️ sql/         placeholder folders
└── 🐍 src/         placeholder folder
```

## 🔑 How to Run the Project

Requires Node.js 20.19+ or 22.12+.

```bash
git clone https://github.com/ZiadAshraf85/NYC-Taxi-Analytics.git
cd NYC-Taxi-Analytics/powerbi
npm install
npm run dev
```

Rerunning the data processing needs the original files and a Microsoft Fabric environment.

## 🚧 Limitations and Future Improvements

- 🚧 Reconcile the 707,006 rows not found in Silver or quarantine, and decide on the 751 duplicates.
- 🚧 Export the cleaning code.
- 🚧 Build the Gold layer and add data quality tests.
- 🚧 Feed the dashboard from cleaned data.
- 🚧 Completed trips do not measure unmet demand or waiting time.

## 👨‍💻 Author

## 👨‍💻 Ziad Ashraf Ibrahim

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ZiadAshraf85)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ziad-ashraf-34391824b/)

<div align="center">

🟨⬛🟨⬛🟨⬛🟨⬛🟨⬛🟨⬛

🚕 *End of the ride. Thanks for visiting!* 🏁

</div>
