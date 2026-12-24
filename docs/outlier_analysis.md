# Outlier Analysis — Task 49

**Status:** Completed in Microsoft Fabric – Documentation verified locally. The results and method are user-confirmed Fabric outputs.

## Objective and method

Identify high-end statistical outliers in trip distance, trip duration, and fare amount using the Interquartile Range method with the 1.5 × IQR upper-bound rule.

## Reported results

| Metric | Q1 | Median | Q3 | IQR | Upper bound | Upper outliers | Percentage |
|---|---:|---:|---:|---:|---:|---:|---:|
| Trip distance | 1.03 | 1.80 | 3.41 | 2.38 | 6.98 | 1,609,063 | 8.12% |
| Trip duration | 6.23 | 10.37 | 17.15 | 10.92 | 33.52 | 1,232,595 | 6.22% |
| Fare amount | 6.50 | 9.50 | 15.00 | 8.50 | 27.75 | 1,255,753 | 6.33% |

The Fabric report says no lower outliers were detected. Outliers were identified, not removed.

## Business insights

The IQR results identify records for review and sensitivity analysis. They are statistical flags, not evidence of invalid trips, and the owner reports that they were not deleted. Dispatch or fare conclusions should be checked with and without influential records only after the analysis rule is agreed.

## Consistency checks and limitations

- Task 44 reports duration Q3 as 17.33 minutes, while this Task 49 table reports Q3 as 17.15. The report does not explain whether these values use different populations or percentile methods; reconcile before treating them as the same statistic.
- Using the displayed rounded duration values, 17.15 + 1.5 × 10.92 equals 33.53, while the table reports 33.52. Full-precision inputs may explain the 0.01 difference; retain the unrounded calculation if available.
- Reported percentages are close to counts divided by the 19,822,790-row Silver population and are rounded to two decimals.
- IQR outliers are statistical flags, not invalid trips. No outlier deletion is claimed.
- The user reports 751 exact duplicate extra rows remain in Silver. They may contribute repeated weight to distribution and correlation analyses unless separately handled.
- Actual notebook cells and underlying quantile precision are not locally available.