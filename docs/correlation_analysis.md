# Correlation Analysis — Task 50

**Status:** Completed in Microsoft Fabric – Documentation verified locally. The values are user-confirmed Fabric results.

## Objective and method

Measure linear association among fare amount, trip distance, and trip duration in the full cleaned Silver dataset using Pearson correlation.

## Results

| Relationship | Pearson correlation |
|---|---:|
| Fare amount vs. trip distance | 0.754459 |
| Fare amount vs. trip duration | 0.103596 |
| Trip distance vs. trip duration | 0.084749 |

## Business insights and interpretation

The reported fare–distance association is strongly positive relative to the other two pairs. Fare–duration is weakly positive, and distance–duration is very weakly positive in this dataset. Correlation describes linear association; it does not establish that one measure causes another.

## Limitations

- The calculation used the full cleaned Silver dataset. The correlations have not been recalculated after excluding the statistical outliers identified in Task 49.
- The reported 751 exact duplicate extra rows remain in Silver and may affect the weights of repeated observations.
- Currency conventions, sample filters, null treatment, and exact executed code were not supplied in this local project.