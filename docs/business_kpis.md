# NYC Taxi Analytics — Phase 6 Business KPIs

**Execution status:** Completed in Microsoft Fabric — owner-reported; documentation verified locally  
**Scope:** 2017–2018 Green Taxi trips  
**Silver input:** Files/silver/taxi_trips  
**Taxi Zones input:** Files/bronze/reference/taxi_zones.csv  
**Reported Silver population:** 19,822,790 trip records  
**Currency display:** USD, following the supplied project brief

## Executive summary

The owner reports that Phase 6 PySpark analyses and five Spark SQL queries were executed in Microsoft Fabric, with SQL outputs validated against corresponding PySpark results. The Silver dataset contains 19,822,790 reported trip records. Average trips per active pickup date were 27,154.51; the seven-day estimate was 190,081.55. Average base fare was $12.22 and the reported sum of recorded total trip amounts was $290,003,286.70.

Saturday had the most trips and the highest weekday total amount. March led 2017 monthly amount and May led 2018. Brooklyn had the highest total amount by pickup borough; Bronx had the highest mean among the five main boroughs. East Harlem North led the supplied pickup and drop-off rankings, and Astoria → Astoria led the supplied route ranking.

These are historical completed-trip measures. They do not measure live demand, unmet requests, fleet capacity, operator net revenue, or profit. The displayed monthly amounts imply an 18.36% decrease from 2017 to 2018, but coverage and other drivers were not investigated.

## Contents

- [Scope, definitions, and evidence](#scope-definitions-and-evidence)
- [Tasks 52–56: Core KPIs](#tasks-52-56-core-kpis)
- [Task 52: Total Trips](#task-52)
- [Task 53: Average Trips per Day / Week](#task-53)
- [Task 54: Average Fare per Trip](#task-54)
- [Task 55: Total Revenue / Total Trip Amount](#task-55)
- [Task 56: Average Revenue per Day](#task-56)
- [Tasks 57–59: Time-based KPIs](#tasks-57-59-time-based-kpis)
- [Task 57: Monthly Revenue Trend](#task-57)
- [Task 58: Most Busy Days of Week](#task-58)
- [Task 59: Peak Revenue Days](#task-59)
- [Tasks 60–64: Location and route KPIs](#tasks-60-64-location-and-route-kpis)
- [Task 60: Top 10 Pickup Locations](#task-60)
- [Task 61: Top 10 Drop-off Locations](#task-61)
- [Task 62: Trips Within the Same Borough](#task-62)
- [Task 63: Trips Between Different Boroughs](#task-63)
- [Task 64: Top 10 Routes](#task-64)
- [Task 65: Revenue Analysis by Area and Time](#task-65)
- [Task 66: Business SQL Queries](#task-66)
- [Business interpretation and recommendations](#business-interpretation-and-recommendations)
- [Validation notes and limitations](#validation-notes-and-limitations)

## Scope, definitions, and evidence

This document records results supplied by the project owner. The owner reports that PySpark and Spark SQL were run in Microsoft Fabric. Codex did not connect to Fabric, execute a notebook or query, rerun a job, or modify data.

The Silver input is the reported cleaned 2017–2018 trip dataset. Taxi Zones was read from the Bronze reference path for location analysis; persistence in Silver is unconfirmed. The SQL temporary views were named taxi_trips and taxi_zones. They are not claimed to be permanent tables.

The exact executed PySpark cells for Tasks 53–65 were not exported locally. Their code below is a representative implementation of the supplied definitions and results, not a verbatim execution transcript. Task 52 uses the exact expression supplied by the owner. The five Task 66 SQL queries are reproduced from the supplied executed queries. Unless stated otherwise, the representative snippets assume F was imported from pyspark.sql.functions, df is the Silver trip DataFrame, and zones_df is the Taxi Zones DataFrame read from Bronze. The snippets are shown in task order; later location examples reuse lookup DataFrames introduced in earlier tasks.

### Metric definitions

- **Trip count:** Silver row count at the supplied record grain. It is not necessarily a unique-trip count; the prior cleaning report says 751 exact duplicate extra rows remain.
- **Active day:** A distinct pickup calendar date represented by at least one Silver trip. Task 53 reports 730 active dates.
- **Estimated trips per week:** Average trips per active day multiplied by seven. It is not an average of observed weekly aggregates.
- **fare_amount:** Base-fare field used in Task 54; distinct from total_amount.
- **total_amount:** Recorded total trip amount used in amount measures. It is not company net revenue, operator income, or profit.
- **Same-borough share:** Five listed NYC borough-to-same-borough counts divided by all reported Silver rows. Unknown and EWR combinations are excluded from the numerator.
- Monetary values are displayed in USD as instructed. The source currency convention was not independently inspected.

## Tasks 52–56: Core KPIs

<a id="task-52"></a>
## Task 52: Total Trips

**Business question:** How many trip records are in the in-scope Silver dataset?  
**KPI definition:** Count of all Silver rows.  
**Formula:** Total trips = COUNT of Silver rows.

**PySpark supplied by the owner:**

~~~python
total_trips = df.count()
~~~

**Actual result:** **19,822,790 trips.**

**Business interpretation:** The analyzed Silver dataset contains about 19.82 million trip records for 2017–2018.

**Notes / limitations:** This is a row count, not proof of 19,822,790 unique trips. 751 exact duplicate extra rows were previously reported as remaining in Silver.

<a id="task-53"></a>
## Task 53: Average Trips per Day / Week

**Business question:** What is average recorded volume per active pickup date, and its seven-day estimate?  
**KPI definition:** Mean of daily trip counts for pickup dates with at least one in-scope trip.  
**Formula:** Average per active day = total trips ÷ active dates. Weekly estimate = average per active day × 7.

**Representative PySpark implementation:**

~~~python
daily_trips = (
    df.withColumn("pickup_date", F.to_date("lpep_pickup_datetime"))
      .filter(F.col("pickup_date").isNotNull())
      .groupBy("pickup_date")
      .agg(F.count(F.lit(1)).alias("trip_count"))
)
daily_summary = daily_trips.agg(
    F.count(F.lit(1)).alias("active_days"),
    F.avg("trip_count").alias("avg_trips_per_active_day")
)
row = daily_summary.first()
estimated_trips_per_week = row["avg_trips_per_active_day"] * 7
~~~

**Actual results:**

| Metric | Result |
|---|---:|
| Active days | 730 |
| Average trips per active day | 27,154.51 |
| Estimated trips per week | 190,081.55 |

**Business interpretation:** The daily average is a normalized historical activity baseline over dates represented in Silver.

**Notes / limitations:** Active days count dates with trips, not possible dates with zero observed trips. The weekly value is an estimate, not an actual weekly aggregate average.

<a id="task-54"></a>
## Task 54: Average Fare per Trip

**Business question:** What was the mean recorded base fare per trip?  
**KPI definition:** Mean fare_amount among Silver rows with a non-NULL value.  
**Formula:** AVG(fare_amount).

**Representative PySpark implementation:**

~~~python
avg_fare = df.agg(F.avg("fare_amount").alias("avg_fare")).first()["avg_fare"]
~~~

**Actual result:** **$12.22 per trip.**

**Business interpretation:** This describes the base-fare field for the historical trip population.

**Notes / limitations:** fare_amount is not total_amount. Spark AVG ignores NULL values; the exact contributing row count was not supplied. This is not operator net revenue or profit.

<a id="task-55"></a>
## Task 55: Total Revenue / Total Trip Amount

**Business question:** What is the sum of recorded total trip amounts?  
**KPI definition:** Sum of total_amount for Silver rows.  
**Formula:** SUM(total_amount).

**Representative PySpark implementation:**

~~~python
total_trip_amount = (
    df.agg(F.round(F.sum("total_amount"), 2).alias("total_trip_amount_usd"))
      .first()["total_trip_amount_usd"]
)
~~~

**Actual result:** **$290,003,286.70.**

**Business interpretation:** The supplied records contain approximately $290.0 million in summed total trip amounts.

**Notes / limitations:** Use “total recorded trip amount” for accounting clarity. Do not call it net company revenue, operator revenue, driver income, or profit. Displayed Task 57, 59, and 65 group totals sum to $290,003,286.69, one cent below Task 55. Independent rounding or aggregation precision may explain this, but the cause is unverified.

<a id="task-56"></a>
## Task 56: Average Revenue per Day

**Business question:** What is the average daily sum of recorded trip amounts on active dates?  
**KPI definition:** Mean of daily total_amount sums for dates with at least one Silver trip.  
**Formula:** AVG(daily SUM(total_amount)).

**Representative PySpark implementation:**

~~~python
daily_amounts = (
    df.withColumn("pickup_date", F.to_date("lpep_pickup_datetime"))
      .filter(F.col("pickup_date").isNotNull())
      .groupBy("pickup_date")
      .agg(F.sum("total_amount").alias("daily_total_amount"))
)
avg_daily_amount = (
    daily_amounts.agg(F.avg("daily_total_amount").alias("avg_daily_amount_usd"))
                .first()["avg_daily_amount_usd"]
)
~~~

**Actual result:** **$397,264.78 per active day.**

**Business interpretation:** This is the average of daily recorded trip-amount totals across the supplied active dates.

**Notes / limitations:** The denominator is 730 active days. Task 55 divided by 730 is $397,264.7763, which rounds to the supplied $397,264.78. This is not profit.

## Tasks 57–59: Time-based KPIs

<a id="task-57"></a>
## Task 57: Monthly Revenue Trend

**Business question:** How did summed recorded trip amounts vary by month and year?  
**KPI definition:** Sum of total_amount grouped by pickup year and month.  
**Formula:** Monthly recorded amount = SUM(total_amount) for each pickup year-month.

**Representative PySpark implementation:**

~~~python
monthly_amounts = (
    df.withColumn("pickup_year", F.year("lpep_pickup_datetime"))
      .withColumn("pickup_month", F.month("lpep_pickup_datetime"))
      .groupBy("pickup_year", "pickup_month")
      .agg(F.round(F.sum("total_amount"), 2).alias("revenue_usd"))
      .orderBy("pickup_year", "pickup_month")
)
~~~

**Actual results (USD):**

| Month | 2017 | 2018 |
|---|---:|---:|
| January | $13,929,251.76 | $10,685,310.33 |
| February | $13,482,699.21 | $10,499,504.80 |
| March | $15,278,173.09 | $12,015,027.85 |
| April | $14,582,921.83 | $11,941,873.12 |
| May | $14,525,530.40 | $12,336,265.47 |
| June | $13,507,248.75 | $11,550,704.25 |
| July | $12,620,725.67 | $10,530,435.06 |
| August | $11,997,985.26 | $10,059,025.87 |
| September | $12,511,789.23 | $10,192,775.82 |
| October | $12,909,171.51 | $10,827,506.89 |
| November | $12,026,954.53 | $9,958,362.99 |
| December | $12,284,523.39 | $9,749,519.61 |

From the displayed monthly values, 2017 totals $159,656,974.63 and 2018 totals $130,346,312.06. The decrease from these rounded monthly totals is 18.3585%, approximately **18.36%**.

**Business interpretation:** March led in 2017, May led in 2018, and December was lowest in 2018. Every displayed 2018 month was below its matching 2017 month.

**Notes / limitations:** The year-over-year difference does not prove reduced demand or weaker operations. Coverage, service mix, fare rules, and other drivers were not assessed. Displayed monthly values sum to $290,003,286.69, one cent below Task 55.

<a id="task-58"></a>
## Task 58: Most Busy Days of Week

**Business question:** Which weekday had the most and fewest recorded trips?  
**KPI definition:** Count of Silver rows grouped by pickup weekday.  
**Formula:** COUNT trips per weekday.

**Representative PySpark implementation:**

~~~python
weekday_trip_counts = (
    df.groupBy(F.dayofweek("lpep_pickup_datetime").alias("weekday_number"))
      .agg(F.count(F.lit(1)).alias("trips"))
      .orderBy("weekday_number")
)
~~~

**Actual results:**

| Day | Trips |
|---|---:|
| Saturday | 3,306,687 |
| Friday | 3,164,819 |
| Thursday | 2,826,064 |
| Sunday | 2,775,345 |
| Wednesday | 2,693,244 |
| Tuesday | 2,573,685 |
| Monday | 2,482,946 |
| **Total** | **19,822,790** |

**Business interpretation:** Saturday was busiest and Monday least busy in the supplied trip counts.

**Notes / limitations:** Spark dayofweek numbering is Sunday=1 through Saturday=7. Completed trip counts are not live demand, wait times, vehicle supply, or unmet requests. The counts sum to the Silver population.

<a id="task-59"></a>
## Task 59: Peak Revenue Days

**Business question:** Which weekday had the highest and lowest total recorded trip amount?  
**KPI definition:** Sum of total_amount grouped by pickup weekday.  
**Formula:** SUM(total_amount) per weekday.

**Representative PySpark implementation:**

~~~python
weekday_amounts = (
    df.groupBy(F.dayofweek("lpep_pickup_datetime").alias("weekday_number"))
      .agg(F.round(F.sum("total_amount"), 2).alias("revenue_usd"))
      .orderBy(F.desc("revenue_usd"))
)
~~~

**Actual results (USD):**

| Day | Total recorded trip amount |
|---|---:|
| Saturday | $47,477,374.61 |
| Friday | $46,637,568.62 |
| Thursday | $42,073,642.52 |
| Wednesday | $39,875,514.06 |
| Sunday | $39,861,933.16 |
| Tuesday | $37,949,906.34 |
| Monday | $36,127,347.38 |

**Business interpretation:** Saturday had the highest weekday total and the most trips; Monday was lowest on both measures.

**Notes / limitations:** A weekday total reflects trip volume and amount per trip. It does not show that each Saturday trip was more valuable. Displayed weekday amounts sum to $290,003,286.69, one cent below Task 55.

## Tasks 60–64: Location and route KPIs

<a id="task-60"></a>
## Task 60: Top 10 Pickup Locations

**Business question:** Which pickup zones have the most recorded trips?  
**KPI definition:** Trip-row count by PULocationID and Taxi Zones labels.  
**Formula:** COUNT rows per pickup LocationID, descending.

**Representative PySpark implementation:**

~~~python
pickup_lookup = zones_df.select(
    F.col("LocationID").alias("zone_id"),
    F.col("Borough").alias("borough"),
    F.col("Zone").alias("zone")
)
top_pickups = (
    df.alias("t")
      .join(pickup_lookup.alias("z"),
            F.col("t.PULocationID") == F.col("z.zone_id"), "left")
      .groupBy(F.col("z.zone_id"), F.col("z.borough"), F.col("z.zone"))
      .agg(F.count(F.lit(1)).alias("trips"))
      .orderBy(F.desc("trips"))
      .limit(10)
)
~~~

**Actual results:**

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

**Business interpretation:** East Harlem North led the supplied pickup ranking. Harlem and Queens zones also appear prominently.

**Notes / limitations:** These are completed-trip pickup counts, not unmet demand or required vehicle counts. Taxi Zones was read from Bronze for this analysis; persistence in Silver is unconfirmed.

<a id="task-61"></a>
## Task 61: Top 10 Drop-off Locations

**Business question:** Which drop-off zones have the most recorded trips?  
**KPI definition:** Trip-row count by DOLocationID and Taxi Zones labels.  
**Formula:** COUNT rows per drop-off LocationID, descending.

**Representative PySpark implementation:**

~~~python
dropoff_lookup = zones_df.select(
    F.col("LocationID").alias("zone_id"),
    F.col("Borough").alias("borough"),
    F.col("Zone").alias("zone")
)
top_dropoffs = (
    df.alias("t")
      .join(dropoff_lookup.alias("z"),
            F.col("t.DOLocationID") == F.col("z.zone_id"), "left")
      .groupBy(F.col("z.zone_id"), F.col("z.borough"), F.col("z.zone"))
      .agg(F.count(F.lit(1)).alias("trips"))
      .orderBy(F.desc("trips"))
      .limit(10)
)
~~~

**Actual results:**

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

**Business interpretation:** East Harlem North also led the supplied drop-off ranking. Pickup and drop-off rankings are separate measures.

**Notes / limitations:** Counts do not show vehicle availability, unmet destination demand, or the next trip after drop-off. Taxi Zones was read from Bronze; Silver persistence is unconfirmed.

<a id="task-62"></a>
## Task 62: Trips Within the Same Borough

**Business question:** How many trips began and ended in the same NYC borough?  
**KPI definition:** Count whose pickup and drop-off labels match within one of five NYC boroughs.  
**Formula:** Sum same-borough trips; share = same-borough trips ÷ all Silver rows × 100.

**Representative PySpark implementation:**

~~~python
boroughs = ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"]
pu_boroughs = zones_df.select(
    F.col("LocationID").alias("pu_id"),
    F.col("Borough").alias("pu_borough")
)
do_boroughs = zones_df.select(
    F.col("LocationID").alias("do_id"),
    F.col("Borough").alias("do_borough")
)
same_borough = (
    df.join(pu_boroughs, F.col("PULocationID") == F.col("pu_id"), "left")
      .join(do_boroughs, F.col("DOLocationID") == F.col("do_id"), "left")
      .filter(F.col("pu_borough").isin(boroughs)
              & (F.col("pu_borough") == F.col("do_borough")))
      .groupBy("pu_borough")
      .agg(F.count(F.lit(1)).alias("trips"))
)
~~~

**Actual results:**

| Borough route | Trips |
|---|---:|
| Manhattan → Manhattan | 5,726,240 |
| Brooklyn → Brooklyn | 5,370,090 |
| Queens → Queens | 5,233,005 |
| Bronx → Bronx | 611,311 |
| Staten Island → Staten Island | 1,666 |
| **Combined same-borough trips** | **16,942,312** |

The combined count is **85.47%** of 19,822,790 Silver rows, rounded to two decimals.

**Business interpretation:** Most supplied records in this comparison have pickup and drop-off in the same one of the five boroughs.

**Notes / limitations:** Unknown and EWR combinations are excluded from the same-borough numerator; EWR is not one of the five NYC boroughs. The denominator is all Silver rows, including rows not in the numerator.

<a id="task-63"></a>
## Task 63: Trips Between Different Boroughs

**Business question:** Which reported inter-borough pairs have the highest trip counts?  
**KPI definition:** Count grouped by ordered pickup and drop-off boroughs where labels differ.  
**Formula:** COUNT rows per different-borough pair.

**Representative PySpark implementation:**

~~~python
boroughs = ["Manhattan", "Brooklyn", "Queens", "Bronx", "Staten Island"]
inter_borough = (
    df.join(pu_boroughs, F.col("PULocationID") == F.col("pu_id"), "left")
      .join(do_boroughs, F.col("DOLocationID") == F.col("do_id"), "left")
      .filter(F.col("pu_borough").isin(boroughs)
              & F.col("do_borough").isin(boroughs)
              & (F.col("pu_borough") != F.col("do_borough")))
      .groupBy("pu_borough", "do_borough")
      .agg(F.count(F.lit(1)).alias("trips"))
      .orderBy(F.desc("trips"))
      .limit(12)
)
~~~

**Actual reported results:**

| Route | Trips |
|---|---:|
| Brooklyn → Manhattan | 995,803 |
| Manhattan → Bronx | 464,388 |
| Queens → Manhattan | 381,480 |
| Brooklyn → Queens | 324,994 |
| Queens → Brooklyn | 214,618 |
| Bronx → Manhattan | 184,104 |
| Manhattan → Queens | 123,765 |
| Manhattan → Brooklyn | 44,885 |
| Queens → Bronx | 28,940 |
| Brooklyn → Bronx | 23,158 |
| Bronx → Queens | 20,411 |
| Bronx → Brooklyn | 18,016 |

**Business interpretation:** Brooklyn → Manhattan is the highest-volume route in the supplied list.

**Notes / limitations:** This is not a complete list of all inter-borough combinations. The exact executed selection logic was not supplied; the code is a representative top-12 pattern. Unknown and EWR categories are excluded in this example.

<a id="task-64"></a>
## Task 64: Top 10 Routes

**Business question:** Which ordered pickup-zone → drop-off-zone pairs occur most often?  
**KPI definition:** Count trips by pickup and drop-off borough/zone pair.  
**Formula:** COUNT rows per PULocationID → DOLocationID pair, labelled with Taxi Zones.

**Representative PySpark implementation:**

~~~python
pu_zones = zones_df.select(
    F.col("LocationID").alias("pu_id"),
    F.col("Borough").alias("pickup_borough"),
    F.col("Zone").alias("pickup_zone")
)
do_zones = zones_df.select(
    F.col("LocationID").alias("do_id"),
    F.col("Borough").alias("dropoff_borough"),
    F.col("Zone").alias("dropoff_zone")
)
top_routes = (
    df.join(pu_zones, F.col("PULocationID") == F.col("pu_id"), "left")
      .join(do_zones, F.col("DOLocationID") == F.col("do_id"), "left")
      .groupBy("pickup_borough", "pickup_zone",
               "dropoff_borough", "dropoff_zone")
      .agg(F.count(F.lit(1)).alias("trips"))
      .orderBy(F.desc("trips"))
      .limit(10)
)
~~~

**Actual results:**

| Pickup borough | Pickup zone | Drop-off borough | Drop-off zone | Trips |
|---|---|---|---|---:|
| Queens | Astoria | Queens | Astoria | 276,376 |
| Manhattan | East Harlem South | Manhattan | East Harlem North | 207,668 |
| Manhattan | Central Harlem | Manhattan | Central Harlem North | 197,173 |
| Manhattan | East Harlem North | Manhattan | East Harlem South | 161,004 |
| Queens | Jackson Heights | Queens | Jackson Heights | 160,743 |
| Queens | Elmhurst | Queens | Jackson Heights | 158,585 |
| Queens | Forest Hills | Queens | Forest Hills | 157,736 |
| Brooklyn | Park Slope | Brooklyn | Park Slope | 150,701 |
| Manhattan | Central Harlem | Manhattan | East Harlem North | 142,242 |
| Manhattan | Central Harlem North | Manhattan | Central Harlem North | 140,556 |

**Business interpretation:** Astoria → Astoria is the most frequent listed route. Several other frequent pairs are within Harlem or Queens.

**Notes / limitations:** Completed-trip counts do not measure unmet route requests, empty-return mileage, or repositioning need. This table is only the supplied top 10.

## Task 65: Revenue Analysis by Area and Time

**Business question:** How do trip count and recorded trip amount vary by pickup borough and pickup hour?  
**KPI definition:** By borough/hour: SUM(total_amount), COUNT of trips, and AVG(total_amount).  
**Formula:** Total recorded amount = SUM(total_amount); trips = COUNT(*); mean amount per trip = AVG(total_amount).

**Representative PySpark implementation:**

~~~python
pickup_lookup = zones_df.select(
    F.col("LocationID").alias("pu_id"),
    F.col("Borough").alias("pickup_borough")
)
by_borough = (
    df.join(pickup_lookup, F.col("PULocationID") == F.col("pu_id"), "left")
      .withColumn("pickup_borough",
                  F.coalesce(F.col("pickup_borough"), F.lit("Unknown")))
      .groupBy("pickup_borough")
      .agg(F.round(F.sum("total_amount"), 2).alias("total_amount_usd"),
           F.count(F.lit(1)).alias("trips"),
           F.round(F.avg("total_amount"), 2).alias("avg_amount_per_trip_usd"))
      .orderBy(F.desc("total_amount_usd"))
)
by_pickup_hour = (
    df.groupBy(F.hour("lpep_pickup_datetime").alias("pickup_hour"))
      .agg(F.count(F.lit(1)).alias("trips"),
           F.round(F.sum("total_amount"), 2).alias("total_amount_usd"),
           F.round(F.avg("total_amount"), 2).alias("avg_amount_per_trip_usd"))
      .orderBy(F.desc("total_amount_usd"))
)
~~~

**Actual results — by pickup borough (USD):**

| Borough | Total recorded amount | Trips | Average per trip |
|---|---:|---:|---:|
| Brooklyn | $108,903,136.73 | 6,725,241 | $16.19 |
| Manhattan | $83,611,912.23 | 6,369,017 | $13.13 |
| Queens | $81,971,434.88 | 5,869,814 | $13.96 |
| Bronx | $15,150,985.09 | 839,422 | $18.05 |
| Unknown | $240,363.44 | 16,332 | $14.72 |
| Staten Island | $123,012.74 | 2,910 | $42.27 |
| EWR | $2,441.58 | 54 | $45.21 |

**Actual results — by pickup hour (USD):**

| Hour | Trips | Total recorded amount | Average per trip |
|---:|---:|---:|---:|
| 18 | 1,406,725 | $19,926,387.90 | $14.17 |
| 17 | 1,308,155 | $19,672,770.60 | $15.04 |
| 16 | 1,197,381 | $18,691,262.94 | $15.61 |
| 19 | 1,319,442 | $17,987,760.73 | $13.63 |
| 15 | 1,107,533 | $16,537,989.33 | $14.93 |
| 20 | 1,137,485 | $15,251,733.90 | $13.41 |
| 14 | 991,740 | $14,565,731.84 | $14.69 |
| 21 | 1,055,284 | $14,542,512.56 | $13.78 |
| 22 | 972,854 | $13,851,431.44 | $14.24 |
| 9 | 912,257 | $13,759,763.14 | $15.08 |
| 8 | 848,137 | $13,129,940.75 | $15.48 |
| 12 | 878,789 | $12,909,426.62 | $14.69 |
| 10 | 874,763 | $12,894,435.04 | $14.74 |
| 13 | 879,252 | $12,828,475.91 | $14.59 |
| 11 | 869,574 | $12,764,933.83 | $14.68 |
| 23 | 871,807 | $12,394,896.04 | $14.22 |
| 0 | 703,251 | $9,809,513.47 | $13.95 |
| 7 | 568,509 | $9,301,066.18 | $16.36 |
| 1 | 528,260 | $7,275,999.12 | $13.77 |
| 2 | 381,193 | $5,362,414.34 | $14.07 |
| 6 | 279,507 | $5,120,349.89 | $18.32 |
| 3 | 298,937 | $4,354,356.20 | $14.57 |
| 4 | 251,713 | $3,855,634.69 | $15.32 |
| 5 | 180,242 | $3,214,500.23 | $17.83 |

**Business interpretation:** Brooklyn had the highest total by pickup borough. Bronx had the highest mean among the five main boroughs. 18:00 had the highest hourly total; 05:00 had the lowest. 06:00 had the highest hourly mean, so the highest-total hour is not the highest-mean hour.

**Notes / limitations:** Staten Island and EWR have small samples; keep denominators visible when interpreting their averages. The Task 65 Unknown category contains 16,332 pickup rows, while the previous Phase 4 report lists 16,333 unknown pickup-zone rows; this one-row difference is unresolved. The exact mapping that produced Unknown is not documented. Query 1 groups lookup Borough directly; unmatched locations ordinarily group as NULL unless the temp view or inputs map them to Unknown. The owner reports SQL/PySpark validation, but confirm this mapping if reproducing. Borough and hourly displayed totals each sum to $290,003,286.69, one cent below Task 55.

<a id="task-66"></a>
## Task 66: Business SQL Queries

The owner reports these five queries ran successfully through spark.sql() in Microsoft Fabric and each output matched its corresponding PySpark result. taxi_trips and taxi_zones were temporary views, not permanent database tables.

### Query 1 — Revenue by Borough

**Purpose:** Compare trips, summed total amount, and mean total amount by pickup borough.

~~~sql
SELECT
    z.Borough,
    COUNT(*) AS total_trips,
    ROUND(SUM(t.total_amount), 2) AS total_revenue,
    ROUND(AVG(t.total_amount), 2) AS avg_revenue_per_trip
FROM taxi_trips t
LEFT JOIN taxi_zones z
    ON t.PULocationID = z.LocationID
GROUP BY z.Borough
ORDER BY total_revenue DESC;
~~~

**Validation:** Owner reports a match to Task 65 borough results. NULL-to-Unknown handling, if any, is not documented.

### Query 2 — Top 10 Pickup Locations

**Purpose:** Rank pickup zones by trip count.

~~~sql
SELECT
    z.LocationID,
    z.Borough,
    z.Zone,
    COUNT(*) AS total_pickups
FROM taxi_trips t
LEFT JOIN taxi_zones z
    ON t.PULocationID = z.LocationID
GROUP BY z.LocationID, z.Borough, z.Zone
ORDER BY total_pickups DESC
LIMIT 10;
~~~

**Validation:** Owner reports a match to Task 60.

### Query 3 — Top 10 Drop-off Locations

**Purpose:** Rank drop-off zones by trip count.

~~~sql
SELECT
    z.LocationID,
    z.Borough,
    z.Zone,
    COUNT(*) AS total_dropoffs
FROM taxi_trips t
LEFT JOIN taxi_zones z
    ON t.DOLocationID = z.LocationID
GROUP BY z.LocationID, z.Borough, z.Zone
ORDER BY total_dropoffs DESC
LIMIT 10;
~~~

**Validation:** Owner reports a match to Task 61.

### Query 4 — Top 10 Routes

**Purpose:** Rank ordered pickup-zone and drop-off-zone pairs by trip count.

~~~sql
SELECT
    pu.Borough AS pickup_borough,
    pu.Zone AS pickup_zone,
    do.Borough AS dropoff_borough,
    do.Zone AS dropoff_zone,
    COUNT(*) AS total_trips
FROM taxi_trips t
LEFT JOIN taxi_zones pu
    ON t.PULocationID = pu.LocationID
LEFT JOIN taxi_zones do
    ON t.DOLocationID = do.LocationID
GROUP BY
    pu.Borough,
    pu.Zone,
    do.Borough,
    do.Zone
ORDER BY total_trips DESC
LIMIT 10;
~~~

**Validation:** Owner reports a match to Task 64.

### Query 5 — Revenue by Hour

**Purpose:** Compare trip count, summed total amount, and mean total amount by pickup hour.

~~~sql
SELECT
    HOUR(lpep_pickup_datetime) AS pickup_hour,
    COUNT(*) AS total_trips,
    ROUND(SUM(total_amount), 2) AS total_revenue,
    ROUND(AVG(total_amount), 2) AS avg_revenue_per_trip
FROM taxi_trips
GROUP BY HOUR(lpep_pickup_datetime)
ORDER BY total_revenue DESC;
~~~

**Validation:** Owner reports a match to Task 65 pickup-hour results.

## Business interpretation and recommendations

1. Use historical weekday and hourly trip patterns as a baseline for dispatch planning. Pair them with current vehicle availability, wait times, service coverage, and unserved-request data before recommending changes.
2. Investigate the year-over-year amount difference alongside coverage, trip mix, and policy changes; the supplied percentage alone does not identify a cause.
3. Use zone and route rankings to identify areas for follow-up, not as direct proof of unmet demand or vehicle requirements.
4. Interpret EWR and Staten Island mean amounts with their small trip counts visible.
5. Keep base fare, total recorded trip amount, and any future net-revenue or profit measure distinct.

No numeric operating target is proposed because these historical records do not establish current capacity, service-level goals, or an agreed target.

## Validation notes and limitations

- The owner supplied all values and reports that the calculations and five SQL queries ran in Microsoft Fabric. Codex did not execute them.
- Representative PySpark code for Tasks 53–65 is reconstructed from supplied definitions; it is not claimed as exported notebook code. The exact Task 52 expression and five Task 66 SQL queries were supplied.
- The previous cleaning report states that 751 exact duplicate extra rows remain.
- The Task 55 total is one cent higher than displayed sums for monthly, weekday, borough, and hourly groups. This unresolved difference is recorded without changing supplied results or assuming its cause.
- Task 63 is a selected list of 12 inter-borough pairs, not every pair; its exact selection logic was not supplied.
- Task 65 includes an Unknown borough category, but the mapping to that label is not documented; Query 1 groups directly by the lookup Borough.
- The weekly trips measure is explicitly an estimate from daily average × 7, and active days are reported as 730.
- These are 2017–2018 completed-trip results, not current demand or fleet utilization. 2019 and 2020 remain outside scope.
- USD formatting follows the supplied brief; currency metadata and exact calculation precision were not independently inspected.
- No Fabric job, dataset, notebook, SQL query, or local dashboard was created or modified by Codex.

**Task status:** Completed in Microsoft Fabric — Documentation verified locally, based on the project owner’s report.
