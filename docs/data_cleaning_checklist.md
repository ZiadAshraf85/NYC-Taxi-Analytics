# Data Cleaning Verification Checklist — Silver Layer

## Scope and evidence note

Scope is 2017–2018 only. The project owner confirms that Tasks 24–38 were completed in Microsoft Fabric. This session cannot access that Fabric workspace; the two local notebook files are zero bytes and no local PySpark cleaning source is present. The Fabric work is therefore user-confirmed but not independently verified here. The checkboxes in this review checklist do not alter the official 100-task checklist.

## Status definitions

- PASS — implementation and relevant runtime output inspected and verified.
- PARTIAL — implementation exists and some behavior is verified, with a documented gap.
- FAIL — inspected evidence contradicts the expected behavior.
- NOT IMPLEMENTED — no implementation exists in the reviewed local project artifacts.
- NEEDS RUNTIME VERIFICATION — user-reported or code-dependent behavior cannot be confirmed from available runtime evidence.

## Completed and verified tasks

None in this review. The owner confirms completion in Fabric, but the requested code and runtime evidence are not accessible here.

## Reported as implemented, but not runtime-verified

The owner confirms that all Phase 4 tasks (24–38) were completed in Fabric. The official task checkboxes below are checked as requested; the Status fields continue to show that independent verification is pending.

- [ ] User confirms the 2017–2018 Bronze data was cleaned in Fabric and the resulting Silver/Quarantine work was performed. **Status: NEEDS RUNTIME VERIFICATION**
- [ ] User reports the negative-value, invalid-record, unknown-zone, and out-of-scope handling described in docs/data_cleaning_documentation.md. **Status: NEEDS RUNTIME VERIFICATION**
- [ ] User reports final validation and Silver/Quarantine writes/read-back. **Status: NEEDS RUNTIME VERIFICATION**
## Official Phase 4 tasks

Keep these official task names and numbers unchanged. The checkboxes below reflect the owner completion report; the Status fields reflect independent evidence review.

- [x] 24. معالجة Missing Values. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 25. فحص Duplicate Records. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 26. استبعاد Store-and-Forward Trips. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 27. الاحتفاظ برحلات Street-Hailed المدفوعة Cash أو Card وبـ Standard Rate. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 28. استبعاد الرحلات خارج الفترة 2017–2020. **Status: NEEDS RUNTIME VERIFICATION** — preserve the official wording; the approved analysis scope for this project remains 2017–2018.
- [x] 29. معالجة Unknown Pickup / Drop-off Zones. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 30. معالجة الرحلات التي عدد ركابها صفر وفق قاعدة التحدي. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 31. تصحيح Pickup وDrop-off إذا كان التوقيت معكوساً. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 32. استبعاد الرحلات التي تتجاوز 24 ساعة. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 33. استبعاد الرحلات التي المسافة والأجرة فيها صفر. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 34. فحص القيم السالبة في الأجرة والضرائب والرسوم ومعالجتها وفق قواعد العمل. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 35. تقدير المسافة المفقودة عند توفر الأجرة وفق معادلة التحدي. **Status: NEEDS RUNTIME VERIFICATION** — user confirms completion in Fabric; formula and runtime evidence are not accessible here.
- [x] 36. تقدير الأجرة المفقودة عند توفر المسافة وفق معادلة التحدي. **Status: NEEDS RUNTIME VERIFICATION** — user confirms completion in Fabric; formula and runtime evidence are not accessible here.
- [x] 37. التحقق من صحة البيانات بعد التنظيف. **Status: NEEDS RUNTIME VERIFICATION**
- [x] 38. حفظ البيانات النظيفة في Silver Layer. **Status: NEEDS RUNTIME VERIFICATION**

## Outstanding issues

- [ ] 751 exact duplicate extra rows are reported in the latest Silver validation.
- [ ] The listed quarantine reason counts sum to 18,099, while the reported prior quarantine union is 18,093; investigate the 6-row difference and overlaps.
- [ ] Verify that the 81 out-of-scope rows were appended only once and are disjoint from the prior quarantine.
- [ ] Reconcile the reported 20,547,970 raw rows with the 19,840,964 reported Silver-plus-Quarantine rows; the 707,006-row difference is currently unexplained.
- [ ] Resolve the conflict between the reported 2018 VendorID String type and docs/data_profiling.md reporting Integer for both years.
- [ ] Obtain actual read-back counts, schemas, paths, and run outputs for Silver and Quarantine.
- [ ] Identify how earlier NULL trip_type values were handled before the latest reported zero-NULL check.
- [ ] Confirm PU_status and DO_status definitions and values for retained unknown zones.

## Additional investigation required

- [ ] Inspect the actual _fix_negative function and document each field-specific rule.
- [ ] Confirm the exact columns used by every latest validation result.
- [ ] Establish whether any pre-2017 or post-2018 records were excluded before df_all2.
- [ ] Confirm quarantine reason precedence and whether a row can carry multiple reasons.
- [ ] Verify that SILVER_PATH and QUARANTINE_PATH resolve to distinct destinations outside Bronze.
- [ ] Compare source, Silver, and Quarantine as row multisets so duplicate rows are not hidden by set-based checks.
- [ ] Resolve the README claim that no cleaning started against the user-reported cleaning work and current empty notebook artifacts.

## Runtime evidence required to independently verify reported completion

To change a Status from NEEDS RUNTIME VERIFICATION to PASS, retain the executed Fabric notebook cells, input/output row counts, relevant schema or quality results, and final Silver/Quarantine read-back evidence. The expected counts in the request are not substitutes for actual read-back results.