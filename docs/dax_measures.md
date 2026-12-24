# NYC Taxi Analytics — DAX Measure Draft

**Status:** Draft for validation against the existing Fabric semantic model. No measure has been added to Fabric or executed in this chat.

## Preconditions

The following names and relationships come from the project-owner brief and are not independently verified. Confirm the actual semantic model name, exact table/column names, data types, and existing measures before pasting any DAX.

The snippets assume tables named fact_trips, dim_date, and dim_location; dates and locations use the stated active/inactive relationships. They do not create columns, tables, or relationships. DAX measure text is grouped by proposed display folder; folder assignment depends on the model editor.

## Trip and amount measures

~~~dax
Total Trips =
COUNTROWS ( 'fact_trips' )

Total Revenue (Total Amount) =
SUM ( 'fact_trips'[total_amount] )

Average Fare =
AVERAGE ( 'fact_trips'[fare_amount] )

Average Total Amount =
AVERAGE ( 'fact_trips'[total_amount] )

Average Trip Distance =
AVERAGE ( 'fact_trips'[trip_distance] )

Average Passengers =
AVERAGE ( 'fact_trips'[passenger_count] )

Total Tips =
SUM ( 'fact_trips'[tip_amount] )

Average Tip =
AVERAGE ( 'fact_trips'[tip_amount] )
~~~

**Suggested folder:** Trip & Revenue.  
**Labeling:** Display Total Revenue (Total Amount) to report users as “Total Trip Amount” unless the business/data owner approves a different accounting definition. fare_amount is base fare; total_amount is the recorded total trip amount. Neither is profit.

## Payment measures

The project results previously identify payment_type 1 as Credit Card and 2 as Cash. Validate those codes against the semantic model/source documentation before deployment.

~~~dax
Credit Card Trips =
CALCULATE (
    [Total Trips],
    KEEPFILTERS ( 'fact_trips'[payment_type] = 1 )
)

Cash Trips =
CALCULATE (
    [Total Trips],
    KEEPFILTERS ( 'fact_trips'[payment_type] = 2 )
)

Credit Card Share =
DIVIDE ( [Credit Card Trips], [Total Trips] )

Cash Share =
DIVIDE ( [Cash Trips], [Total Trips] )
~~~

**Suggested folder:** Payment. DIVIDE returns blank when the denominator is zero. The two shares may not sum to 100% if other or unknown payment codes are present.

## Time and date measures

~~~dax
Trips per Day =
AVERAGEX (
    FILTER (
        VALUES ( 'dim_date'[DateKey] ),
        CALCULATE ( [Total Trips] ) > 0
    ),
    CALCULATE ( [Total Trips] )
)

Revenue per Day =
AVERAGEX (
    FILTER (
        VALUES ( 'dim_date'[DateKey] ),
        CALCULATE ( [Total Trips] ) > 0
    ),
    CALCULATE ( [Total Revenue (Total Amount)] )
)

Weekend Trips =
CALCULATE (
    [Total Trips],
    KEEPFILTERS ( 'dim_date'[IsWeekend] = TRUE () )
)

Weekday Trips =
CALCULATE (
    [Total Trips],
    KEEPFILTERS ( 'dim_date'[IsWeekend] = FALSE () )
)

Trips by Drop-off Date =
CALCULATE (
    [Total Trips],
    USERELATIONSHIP (
        'fact_trips'[DropoffDateKey],
        'dim_date'[DateKey]
    )
)
~~~

**Suggested folder:** Time. Trips per Day and Revenue per Day average only dates with at least one trip in the current filter context, matching the reported active-day concept. The snippet assumes IsWeekend is Boolean and DateKey can be used as a date grouping key; verify types and sort behavior. If the business wants calendar-day averages including zero-trip days, the denominator definition must change.

## Location measures

~~~dax
Pickup Location Trips =
[Total Trips]

Drop-off Location Trips =
CALCULATE (
    [Total Trips],
    USERELATIONSHIP (
        'fact_trips'[DropoffLocationKey],
        'dim_location'[LocationKey]
    )
)
~~~

**Suggested folder:** Geography. Pickup Location Trips uses the reported active pickup relationship. Drop-off Location Trips activates the reported inactive relationship for this measure only. Test slicer and cross-filter behavior in the actual model before using both location roles together.

## Duration measure — performance review required

No trip-duration column is listed in the owner-supplied Gold schema. The following draft computes elapsed minutes from the two timestamp columns, but it iterates the fact table and may be expensive over approximately 19.8M rows. Do not deploy until tested in the actual Direct Lake model. Prefer an already existing validated duration field or approved aggregate if available; adding one would require a separate model/data change.

~~~dax
Average Trip Duration (Minutes) =
AVERAGEX (
    FILTER (
        'fact_trips',
        NOT ISBLANK ( 'fact_trips'[lpep_pickup_datetime] )
            && NOT ISBLANK ( 'fact_trips'[lpep_dropoff_datetime] )
            && 'fact_trips'[lpep_dropoff_datetime]
                >= 'fact_trips'[lpep_pickup_datetime]
    ),
    (
        'fact_trips'[lpep_dropoff_datetime]
            - 'fact_trips'[lpep_pickup_datetime]
    ) * 1440
)
~~~

## Display formats

| Measure family | Suggested format |
|---|---|
| Total Trips, category counts | #,0 |
| Trips per Day | #,0.00 |
| Total Trip Amount, Average Fare, Average Total Amount, tips, Revenue per Day | $#,0.00;($#,0.00);- |
| Average Trip Distance | #,0.00 |
| Average Trip Duration (Minutes) | #,0.0 |
| Average Passengers | #,0.00 |
| Share measures | 0.0% |

## Reported validation references

| Measure | User-reported reference | Validation state here |
|---|---:|---|
| Total Trips | 19,822,790 | Not run against model |
| Total Trip Amount | $290,003,286.70 | Not run against model |
| Average Fare | $12.22 | Not run against model |
| Average Daily Total Amount | $397,264.78 | Not run against model |

Do not hardcode these values. The Phase 6 report notes displayed grouped totals sum to $0.01 less than the reported total amount; preserve that reconciliation caveat when comparing DAX totals.
