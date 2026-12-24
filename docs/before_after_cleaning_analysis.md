# Before and After Cleaning — Task 51

**Status:** Completed in Microsoft Fabric – Documentation verified locally. Results and arithmetic inputs are user-confirmed Fabric outputs.

## Objective and scope

Compare the total original Bronze input row count with the final in-scope Silver row count. The approved output scope is pickup years 2017 and 2018.

## Methodology

The reported comparison uses the combined original Bronze CSV row counts and the final Silver row count. Retention and reduction percentages were recomputed arithmetically from those supplied counts. Pickup-year tables are reported separately to show the approved scope; they do not supply row-level lineage.

## Total-count comparison

| Stage | Records |
|---|---:|
| Original Bronze CSV rows, combined | 20,547,970 |
| Final in-scope Silver | 19,822,790 |
| Difference | 725,180 |

| Measure | Reported value | Arithmetic check |
|---|---:|---|
| Retention rate | 96.47% | 19,822,790 ÷ 20,547,970 = 96.4708% |
| Reduction rate | 3.53% | 725,180 ÷ 20,547,970 = 3.5292% |

The difference reflects both cleaning and scope filtering. Do not attribute all 725,180 rows to cleaning rules alone.

## Pickup-year distribution before cleaning

| Pickup year | Records |
|---:|---:|
| 2008 | 82 |
| 2009 | 162 |
| 2010 | 289 |
| 2012 | 3 |
| 2017 | 11,740,514 |
| 2018 | 8,806,832 |
| 2019 | 83 |
| 2020 | 2 |
| 2030 | 2 |
| 2081 | 1 |
| **Total** | **20,547,970** |

The total matches the two source CSV row counts combined. The 2017 and 2018 pickup-year buckets sum to 20,547,346. The 624 other rows have pickup years outside the approved scope.

## Pickup-year distribution after cleaning

| Pickup year | Records |
|---:|---:|
| 2017 | 11,379,031 |
| 2018 | 8,443,759 |
| **Total Silver** | **19,822,790** |

## Business insights and reconciliation

## Limitations

The aggregate counts do not show the disposition of each source row. Silver plus Quarantine remains 707,006 below the reported original Bronze total, and the supplied stages do not reconcile at row level. This should be reviewed as a lineage gap without inferring data loss or attributing every difference to a specific rule.

The reported Bronze-to-Silver difference is 725,180. Of this count difference, 624 rows are in the reported original-year buckets outside 2017–2018; 724,556 is the arithmetic difference between the original 2017/2018 pickup-year buckets and the final Silver count. These are aggregate comparisons, not a row-level disposition proof.

An earlier reported intermediate df_all2 distribution contained 79 rows in 2019 and 2 in 2020 (81 out-of-scope rows), while the original pickup-year table has 624 rows outside 2017–2018. The 543-row difference between those reported stages is not assigned to a specific transformation in the supplied evidence. The final Quarantine count is 18,174, and Silver plus Quarantine totals 19,840,964; that sum is 707,006 below original Bronze rows. Some filtering may have removed records without placing them in Quarantine, but a complete row-level reason ledger was not supplied. This is a reconciliation limitation, not proof of data loss.

The reported final Silver was written from df_in_scope, not df_all2, and was read back successfully in Fabric. No such operation was run by Codex.