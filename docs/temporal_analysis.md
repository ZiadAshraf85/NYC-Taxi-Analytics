# Temporal Analysis — Tasks 39–42

**Status:** Completed in Microsoft Fabric – Documentation verified locally. Counts and findings are user-confirmed Fabric results. Codex did not rerun the analysis.

## Objective and scope

Describe cleaned 2017–2018 trips by month, weekday, and pickup hour to identify historical activity patterns relevant to dispatch planning. These are completed-trip counts, not total requests or unmet demand.

## Task 39 — Trips by month and year

Method reported: group the cleaned Silver trips by pickup year and month.

| Month | 2017 | 2018 |
|---|---:|---:|
| January | 1,036,125 | 769,813 |
| February | 989,982 | 748,346 |
| March | 1,121,893 | 812,609 |
| April | 1,049,057 | 777,286 |
| May | 1,027,338 | 773,541 |
| June | 946,163 | 716,946 |
| July | 885,768 | 663,165 |
| August | 839,555 | 635,971 |
| September | 855,636 | 630,991 |
| October | 898,780 | 668,532 |
| November | 848,828 | 616,171 |
| December | 879,906 | 630,388 |
| **Year total** | **11,379,031** | **8,443,759** |

March has the highest monthly count in both years. August and September are comparatively lower. Every reported 2018 month has fewer trips than the matching 2017 month. This does not establish a market decline: dataset coverage and completeness must be compared before interpreting the difference.

## Task 40 — Trips by weekday

Method reported: group by Spark dayofweek on the pickup timestamp; numbering is Sunday=1 through Saturday=7.

| Day | Trips |
|---|---:|
| Sunday | 2,775,345 |
| Monday | 2,482,946 |
| Tuesday | 2,573,685 |
| Wednesday | 2,693,244 |
| Thursday | 2,826,064 |
| Friday | 3,164,819 |
| Saturday | 3,306,687 |
| **Total** | **19,822,790** |

Saturday is highest and Monday is lowest in the supplied results. This describes historical completed-trip activity and does not measure unserved requests or vehicle supply.

## Tasks 41–42 — Trips by hour and peak hours

Method reported: group by pickup hour over the cleaned Silver trips.

| Hour | Trips | Hour | Trips |
|---:|---:|---:|---:|
| 0 | 703,251 | 12 | 878,789 |
| 1 | 528,260 | 13 | 879,252 |
| 2 | 381,193 | 14 | 991,740 |
| 3 | 298,937 | 15 | 1,107,533 |
| 4 | 251,713 | 16 | 1,197,381 |
| 5 | 180,242 | 17 | 1,308,155 |
| 6 | 279,507 | 18 | 1,406,725 |
| 7 | 568,509 | 19 | 1,319,442 |
| 8 | 848,137 | 20 | 1,137,485 |
| 9 | 912,257 | 21 | 1,055,284 |
| 10 | 874,763 | 22 | 972,854 |
| 11 | 869,574 | 23 | 871,807 |
| **Total** | **19,822,790** | | |

18:00 is the busiest hour at 1,406,725 trips. 05:00 is the least busy at 180,242. Activity rises from morning into evening. Task 42 uses this hourly distribution; no additional separate peak calculation was supplied.

## Business use and limitations

The results can describe when completed pickups were concentrated in 2017–2018. A dispatcher could use them as historical context when reviewing shifts or coverage. They do not show live demand, requests that were not served, wait time, fleet availability, or why one period differs from another. Coverage differences and the historical age of the data limit current operational use.