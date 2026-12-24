# NYC Taxi Analytics — Power BI Dashboard Design

**Status:** Design specification and local PBIP/PBIR report source prepared. The remote model identity and field bindings remain unverified; the report has not been opened or rendered in Power BI Desktop.  
**Intended source:** Existing Fabric semantic model, exact name to be verified.  
**Scope:** 2017–2018 Green Taxi trip records.

## Purpose

Provide a five-page report for reviewing historical completed-trip volume, recorded trip amounts, trip characteristics, and pickup/drop-off geography. The report can support planning discussions, but the available trip data does not measure requests that were not served, live vehicle supply, wait time, or profit.

This document uses the model objects and relationships reported in the project-owner brief. They were not independently inspected in Fabric. Measure and page dependencies that need confirmation are listed below.

## Visual identity

Use a restrained NYC Taxi yellow accent with dark navy structure and white/light-gray content areas.

| Use | Color | Hex |
|---|---|---|
| Primary structure | Dark navy | #14213D |
| Taxi accent | Taxi yellow | #F7C600 |
| Canvas / cards | White | #FFFFFF |
| Secondary canvas | Light gray | #F3F4F6 |
| Text / contrast | Charcoal | #20242B |
| Positive/selected accent | Green | #2E8B57 |
| Alert/negative accent | Red | #D9534F |

Use yellow for KPI emphasis, selected states, and a small number of key marks. Do not use a full yellow page background. Keep consistent page margins, aligned card edges, readable labels, and a restrained number of visuals. Reserve red and green for meaning that is explicitly defined.

## Report pages

### Page 1 — Executive Overview

**Purpose:** Summarize the scale and broad time/geography patterns of recorded trips.

- KPI cards: Total Trips; Total Trip Amount (label instead of implying profit); Average Fare; Average Trip Distance; Average Trip Duration; Average Passengers.
- Trend visuals: monthly trips and monthly total trip amount.
- Comparisons: trips by weekday, pickup hour, and pickup borough.
- Slicers: Year, Month, pickup Borough.
- Use the active PickupDateKey → dim_date and PickupLocationKey → dim_location relationships for the default pickup view.
- Keep trip volume and monetary amount in separate visuals or clearly separated cards.

**Dependencies:** Average Trip Duration has no listed Gold duration column and may require a costly row iterator. Pickup hour is not listed as a model column. Verify supported visual grouping before authoring.

### Page 2 — Time & Demand Analysis

**Purpose:** Compare recorded pickup activity by time.

- Trips by pickup hour.
- Trips by weekday and monthly demand trend.
- Hour × weekday heatmap, with weekdays in Monday-to-Sunday display order and a documented color scale.
- Weekday versus weekend comparison.
- Peak-hour view.
- Year and Month slicers; clear date context in titles/tooltips.

**Dependencies:** dim_date supplies DayName, DayOfWeek, MonthName, Month, Year, and IsWeekend. It does not list an hour field. Confirm an existing pickup-hour field or an approved performant grouping approach; do not silently add a calculated column to the 19.8M-row fact table.

### Page 3 — Geographic Analysis

**Purpose:** Show pickup, drop-off, borough, and route patterns with readable location names.

- Top 10 pickup zones and top 10 drop-off zones.
- Trips by borough.
- Pickup versus drop-off comparison.
- Top routes table using borough and zone names.
- Map only if reliable geographic coordinates or an approved geocoding method are available.

**Dependencies:** dim_location supplies LocationID, Borough, Zone, and ServiceZone, but no latitude/longitude is listed. Pickup relationship is active; drop-off relationship is inactive. Use separately validated measures for drop-off and preserve the existing relationship design. Route visuals need verified handling of both location roles; do not modify relationships to work around a visual before confirming a genuine model issue.

### Page 4 — Revenue & Fare Analysis

**Purpose:** Distinguish base fare from recorded total trip amount and compare their historical distribution.

- Total Trip Amount and Average Fare cards.
- Monthly total trip amount, total amount by pickup borough, and total amount by pickup hour.
- Average Total Amount by Borough.
- Fare versus Trip Distance using a controlled aggregate or appropriate binning, not 19.8M raw marks.
- Payment Type distribution.
- Label fare_amount as base fare and total_amount as total recorded trip amount. Do not label total_amount as company profit or net revenue.

**Dependencies:** Hour and distance bin fields are not in the supplied model field list. Confirm existing fields or an approved aggregation before building these visuals.

### Page 5 — Trip Behavior & Operations

**Purpose:** Describe passenger and trip characteristics.

- Passenger Count distribution.
- Trip Distance distribution.
- Trip Duration distribution.
- Payment Type analysis.
- RatecodeID distribution.
- trip_type distribution.
- store_and_fwd_flag analysis.

Use aggregated distributions rather than detailed fact rows. Verify treatment of blanks, unknown categories, and remaining duplicates before interpreting shares.

## Interaction and navigation

- Use report-level navigation or a consistent page navigator across all five pages.
- Cross-filter only when the visual grain and relationship path make the result clear; use cross-highlighting where comparison is more appropriate.
- Provide Year, Month, and pickup Borough slicers where relevant.
- Add a reset-filters bookmark/button only after testing the saved default state.
- Add drill-through only for a defined follow-up question and a low-cardinality destination.
- Tooltips should state metric, unit, selected period, and whether location refers to pickup or drop-off.
- Test date and location role behavior independently, especially the inactive drop-off relationships.

## Model and performance guardrails

- Use the existing semantic model if its identity and Direct Lake mode are confirmed.
- Do not recreate or alter the four owner-reported relationships without first documenting a verified defect.
- Avoid raw 19.8M-row tables, high-cardinality route detail beyond a Top N or explicit drill-through, and unbounded scatter plots.
- Use measures and the existing dimensions. Do not add calculated tables or columns until their Direct Lake impact and need are confirmed.
- Treat completed trips as realized activity, not total demand or fleet utilization.
- Known checks: Total Trips 19,822,790; Total Amount $290,003,286.70; Average Fare $12.22; Average Daily Total Amount $397,264.78. These are validation references, not hardcoded values.

## Build status

A PBIP/PBIR report source now exists at powerbi/report/NYC_Taxi_Analytics.pbip. Its byConnection target and field bindings remain unverified; no model connection, visual rendering, interaction test, or performance test was performed here. See docs/dashboard_validation.md for validation boundaries.
