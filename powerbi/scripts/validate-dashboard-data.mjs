import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const snapshot = JSON.parse(readFileSync(resolve(root, "src/data.json"), "utf8"));
const content = readFileSync(resolve(root, "src/content/dashboard/DashboardContent.jsx"), "utf8");
const expectedPages = ["Executive Overview", "Time & Demand Analysis", "Geographic Analysis", "Revenue & Fare Analysis", "Trip Behavior & Operations"];
const tripRows = Object.values(snapshot.localScan.recordCounts).reduce((a, b) => a + b, 0);
const aggregateTrips = snapshot.queries.kpis.rows.reduce((a, row) => a + row.trips, 0);
assert.equal(snapshot.surface, "dashboard");
assert.equal(snapshot.filters.length, 4);
assert.deepEqual(snapshot.filters.find(filter => filter.id === "year").defaultValue, ["2017", "2018"]);
assert.deepEqual(snapshot.filters.find(filter => filter.id === "date").queryIds, ["daily"]);
assert.equal(snapshot.filters.find(filter => filter.id === "date").mode, "through");
assert.equal(aggregateTrips, tripRows, "all parseable raw pickup rows should be represented in KPI aggregates");
for (const [queryId, query] of Object.entries(snapshot.queries)) {
  for (const filter of snapshot.filters) {
    if (filter.queryIds.includes(queryId) && query.rows.length) assert.ok(Object.hasOwn(query.rows[0], filter.field), `${queryId} must contain filter field ${filter.field}`);
  }
}
for (const page of expectedPages) assert.ok(content.includes(page), `missing page ${page}`);
for (const id of ["total-trips", "total-amount", "average-fare", "average-distance", "daily-trips", "weekday-trips", "monthly-trips", "pickup-zone-table", "payment-type-amount", "passenger-distribution", "rate-code-distribution", "trip-type-distribution", "store-forward-distribution"]) assert.ok(content.includes(id), `missing expected source-backed visual ${id}`);
assert.equal(snapshot.localScan.rowsWithInvalidPickupDate, 0);
assert.equal(snapshot.localScan.malformedRows, 0);
console.log(JSON.stringify({ ok: true, pages: expectedPages.length, rawTripRows: tripRows, aggregatedTrips: aggregateTrips, queryCounts: Object.fromEntries(Object.entries(snapshot.queries).map(([key, query]) => [key, query.rows.length])), filters: snapshot.filters.map(filter => filter.id) }, null, 2));
