# NYC Taxi Analytics web dashboard

Local React/Vite dashboard for the NYC Taxi Analytics project. The Power BI project source is maintained separately under `../powerbi/report`.

## Data and scope

The current browser app uses the committed aggregate snapshot in `src/data.json`, derived from the 2017–2018 taxi trip files and taxi zone lookup. Raw trip CSVs are not included in this repository. The dashboard does not connect to Microsoft Fabric or perform trip-level cleaning.

The dashboard's filters and charts operate on the aggregate data available in the snapshot. Consult `../docs/` for metric definitions and known limitations. `total_amount` represents trip amount, not profit.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Production build

```bash
npm run build
```

The build runs the protected-runtime integrity check before invoking Vite. Do not edit protected runtime files unless you understand and follow the repository's integrity authorization workflow.

## Refreshing the aggregate snapshot

The optional aggregation script expects the original 2017 and 2018 CSVs plus `taxi_zones.csv` in a local source-data location. Review `scripts/aggregate-raw-csv.mjs` before running it and provide the expected source paths in your local environment. Do not commit raw data.
