# Operational Location Analysis — Task 48

**Status:** Completed in Microsoft Fabric – Documentation verified locally. Results are user-confirmed Fabric outputs.

## Objective and method

Summarize pickup and drop-off activity by Taxi Zone. The user reports joining trip PULocationID and DOLocationID to LocationID in the Taxi Zones reference file. Taxi Zones was read from Bronze and used for this analysis; its persistence in Silver is not confirmed.

## Top pickup locations

| Location ID | Borough | Zone | Trips |
|---:|---|---|---:|
| 74 | Manhattan | East Harlem North | 1,252,174 |
| 41 | Manhattan | Central Harlem | 1,121,412 |
| 75 | Manhattan | East Harlem South | 1,109,499 |
| 7 | Queens | Astoria | 994,090 |
| 82 | Queens | Elmhurst | 873,329 |
| 166 | Manhattan | Morningside Heights | 782,338 |
| 42 | Manhattan | Central Harlem North | 686,799 |
| 255 | Brooklyn | Williamsburg (North Side) | 657,647 |
| 181 | Brooklyn | Park Slope | 617,094 |
| 97 | Brooklyn | Fort Greene | 607,233 |

## Top drop-off locations

| Location ID | Borough | Zone | Trips |
|---:|---|---|---:|
| 74 | Manhattan | East Harlem North | 678,821 |
| 42 | Manhattan | Central Harlem North | 661,652 |
| 7 | Queens | Astoria | 624,709 |
| 41 | Manhattan | Central Harlem | 596,577 |
| 129 | Queens | Jackson Heights | 554,623 |
| 181 | Brooklyn | Park Slope | 471,083 |
| 75 | Manhattan | East Harlem South | 442,624 |
| 82 | Queens | Elmhurst | 381,883 |
| 166 | Manhattan | Morningside Heights | 378,879 |
| 223 | Queens | Steinway | 357,413 |

## Business insights

- Harlem zones have strong activity in both directions in this historical sample.
- East Harlem North is the top listed pickup and drop-off zone.
- Astoria is prominent in both lists.
- Pickup and drop-off counts are separate measures and must not be combined without a defined business question.

## Limitations

These counts describe completed trips, not requests, unmet demand, vehicle availability, or the causal effect of fleet placement. The Top 10 tables are rankings, not a full borough-wide coverage analysis.