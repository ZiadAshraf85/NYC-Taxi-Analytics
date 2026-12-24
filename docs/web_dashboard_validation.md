# Web dashboard validation record

## Source scan

A read-only streaming scan covered only the sibling 2017 and 2018 taxi trip files and `taxi_zones.csv`. No original source file was written, renamed, moved, or deleted.

| Check | Verified result |
|---|---:|
| 2017 Taxi Trips source records | 11,740,667 |
| 2018 Taxi Trips source records | 8,807,303 |
| Combined source records | 20,547,970 |
| Trip header fields | 18 in each file; names and order match |
| CSV records with the wrong number of fields | 0 |
| Parseable pickup timestamp rows | 20,547,970 |
| Taxi zone lookup rows | 265 |
| Observed pickup timestamp coverage | 2008-12-31 to 2081-06-24 |
| Records with timestamp years outside 2017/2018 | 624 |

Raw timestamp years outside the selected file years were 2008, 2009, 2010, 2012, 2019, 2020, 2030, and 2081. The app retains these rows. Its default Year filter selects 2017 and 2018; **All** can include the timestamp anomalies. No dates or values were corrected.

The source data has not been cleaned, reconciled to Fabric, or compared with a local Silver/Gold table. There is no local Gold dataset in the project, and this app has no live Fabric connection. It should not be treated as the cleaned model or used to claim reconciliation to the project's Gold validation references.

## Power BI visual mapping

The existing PBIR source has 22 visual definitions when the Year slicer is included. The web app maps the data visuals and Year control across the same five pages:

| Existing PBIR page | PBIR objects | Web page mapping |
|---|---:|---|
| Executive Overview | 6 | 4 KPI cards, monthly total trip amount, trips by pickup borough |
| Time & Demand Analysis | 4 | Year filter, daily trips, weekday trips, monthly trips |
| Geographic Analysis | 3 | Trips by pickup borough, total trip amount by pickup borough, pickup zone table |
| Revenue & Fare Analysis | 4 | Monthly total trip amount, borough total trip amount, average fare by borough, payment-type amount |
| Trip Behavior & Operations | 5 | Passenger distribution, average distance by passengers, rate codes, trip types, store-and-forward |
| **Total** | **22** | **21 source-backed visuals plus the Year control** |

The shared app filter panel also includes Month and Pickup Borough, as requested. Page designs from older documentation that are not present in the PBIR were not presented as existing Power BI visuals. Hour-of-day, trip-duration, pickup-versus-drop-off, top-route, and geographic map views are absent from this web app. The local lookup has no verified coordinates.

## Checks completed

- The installed Data dashboard preparer created the app from its approved fleet-operations reference, with the reviewed taxi snapshot.
- The Data app compiler validated the authored content and generated a separate-data build with a hashed snapshot sidecar.
- `scripts/validate-dashboard-data.mjs` passed: five page names, all three filter fields across all nine aggregate queries, no malformed source rows, and equality between scanned records and aggregate trip counts.
- The local HTTP server returned 200 for the dashboard and its data sidecar; the sidecar exposed all nine expected queries.
- The app includes a responsive page sidebar, source-backed KPI calculations, chart tooltips, filter actions for compatible chart marks, a borough action in the zone table, a reset control, and current-page aggregate CSV export.

## Checks not completed

A headless Chrome and Edge screenshot attempt failed because the environment's GPU process could not start. Chrome's remote inspection endpoint was unavailable, so I could not verify painted chart marks, browser console output, or perform a full browser interaction walkthrough. The compiler and HTTP checks do not establish those visual/runtime checks. A local browser session can still open the built app at `http://127.0.0.1:4173` while `node scripts/serve-dashboard.mjs` is running.

## Refresh boundary

`web-dashboard/scripts/aggregate-raw-csv.mjs` re-reads only the two documented trip files and zone lookup, rebuilds the local aggregates, and preserves the Data app identity. It does not connect to Fabric or clean the data. Rebuild the app after regeneration to update the browser artifact.
