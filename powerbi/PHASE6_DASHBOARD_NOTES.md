# Interactive Phase 6 dashboard

## Interactions added
- Global Year, Month, and Borough filters.
- Reset filters control.
- Click a month in the monthly revenue chart to select it.
- Click a borough in the borough revenue chart to select/highlight it across borough panels.
- Click a weekday in the weekday chart to highlight it and show its recorded trip count.
- Hover tooltips show exact chart values.

## Data limitations handled honestly
- Year filtering applies to monthly revenue because the saved summary contains monthly amounts by year.
- The saved KPI summary does not provide trip-count totals split by year; combined KPIs remain combined and are labelled accordingly.
- Borough selection highlights and reports the borough's documented revenue, but cannot recalculate monthly or trip totals by borough because those intersections are not in the saved summary.
- No Fabric connection, new ETL, or invented detail-level data is used.

## Files changed
- `src/content/dashboard/DashboardContent.jsx`
- `src/content/dashboard/dashboard.css`
- `PHASE6_DASHBOARD_NOTES.md`
