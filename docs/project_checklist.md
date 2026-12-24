# NYC Taxi Analytics – Official 100-Task Project Checklist

This is the authoritative project checklist. Preserve all tasks, their original order, phase names, and task counts.

Create the following files:

- `docs/project_checklist.md`
- `docs/task_tracker.md`
- `docs/project_status.md`

Use Markdown checkboxes for every task: `- [ ]`.

All tasks must initially be marked as incomplete.

Do not add, remove, merge, or rename tasks. Section descriptions are not separate tasks.

---

# Phase 1 – Business Understanding

**2/6**

_فهم المشكلة قبل فتح الداتا_

- [x] 1. فهم دور NYC Taxi & Limousine Commission. — Completed; documentation verified locally
- [x] 2. تحديد Business Problem وهدف التحليل. — Completed; documentation verified locally
- [ ] 3. تحديد أصحاب القرار Stakeholders (Lead Dispatcher).
- [ ] 4. تحديد أسئلة العمل Business Questions.
- [ ] 5. تحديد KPIs المطلوبة.
- [ ] 6. كتابة Project Scope وSuccess Criteria.

# Phase 2 – Data Acquisition (Microsoft Fabric)

**8/8**

_تحميل البيانات وتجهيز بيئة العمل_

- [x] 7. إنشاء Microsoft Fabric Workspace. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 8. إنشاء Lakehouse. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 9. تحميل ملفات Maven Taxi Dataset. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 10. تحميل Taxi Zone Lookup Table. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 11. فحص عدد الملفات والجداول. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 12. فحص حجم البيانات وعدد Records. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 13. تسجيل Data Sources وData Dictionary. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 14. إنشاء Bronze Layer للاحتفاظ بالبيانات الخام. — Completed in Microsoft Fabric – Documentation verified locally

# Phase 3 – Data Understanding

**9/9**

_فهم محتويات البيانات قبل التنظيف_

- [x] 15. فحص Schema وData Types. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 16. فهم معنى كل Column. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 17. تحديد Primary Keys أو معرفات الرحلات إن وجدت. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 18. تحليل عدد Records لكل جدول. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 19. فحص Null Values. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 20. فحص Duplicate Records. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 21. فحص Distinct Values. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 22. فهم العلاقات بين جداول الرحلات والمواقع. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 23. تحديد البيانات غير المنطقية المحتملة. — Completed in Microsoft Fabric – Documentation verified locally

# Phase 4 – Data Cleaning

**15/15**

_تنظيف البيانات باستخدام Fabric Notebook وPySpark_

- [x] 24. معالجة Missing Values. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 25. فحص Duplicate Records. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 26. استبعاد Store-and-Forward Trips. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 27. الاحتفاظ برحلات Street-Hailed المدفوعة Cash أو Card وبـ Standard Rate. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 28. استبعاد الرحلات خارج الفترة 2017–2020. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 29. معالجة Unknown Pickup / Drop-off Zones. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 30. معالجة الرحلات التي عدد ركابها صفر وفق قاعدة التحدي. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 31. تصحيح Pickup وDrop-off إذا كان التوقيت معكوساً. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 32. استبعاد الرحلات التي تتجاوز 24 ساعة. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 33. استبعاد الرحلات التي المسافة والأجرة فيها صفر. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 34. فحص القيم السالبة في الأجرة والضرائب والرسوم ومعالجتها وفق قواعد العمل. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 35. تقدير المسافة المفقودة عند توفر الأجرة وفق معادلة التحدي. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 36. تقدير الأجرة المفقودة عند توفر المسافة وفق معادلة التحدي. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 37. التحقق من صحة البيانات بعد التنظيف. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 38. حفظ البيانات النظيفة في Silver Layer. — Completed in Microsoft Fabric – Documentation verified locally

# Phase 5 – Exploratory Data Analysis (EDA)

**13/13**

_اكتشاف الأنماط والاتجاهات_

- [x] 39. تحليل توزيع الرحلات حسب السنة والشهر. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 40. تحليل الرحلات حسب أيام الأسبوع. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 41. تحليل الرحلات حسب ساعات اليوم. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 42. اكتشاف Peak Hours. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 43. تحليل Trip Distance Distribution. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 44. تحليل Trip Duration Distribution. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 45. تحليل Fare Amount Distribution. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 46. تحليل Passenger Count. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 47. تحليل Payment Types. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 48. تحليل Pickup وDrop-off Locations. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 49. اكتشاف Outliers. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 50. تحليل العلاقات بين Fare وDistance وDuration. — Completed in Microsoft Fabric – Documentation verified locally
- [x] 51. مقارنة الأنماط قبل وبعد التنظيف. — Completed in Microsoft Fabric – Documentation verified locally

# Phase 6 – Business KPIs (SQL & Business Analysis)

**15/15**

_تحويل البيانات إلى إجابات لأسئلة العمل_

- [x] 52. Total Trips — Completed in Microsoft Fabric – Documentation verified locally
- [x] 53. Average Trips per Day / Week — Completed in Microsoft Fabric – Documentation verified locally
- [x] 54. Average Fare per Trip — Completed in Microsoft Fabric – Documentation verified locally
- [x] 55. Total Revenue / Total Trip Amount — Completed in Microsoft Fabric – Documentation verified locally
- [x] 56. Average Revenue per Day — Completed in Microsoft Fabric – Documentation verified locally
- [x] 57. Monthly Revenue Trend — Completed in Microsoft Fabric – Documentation verified locally
- [x] 58. Most Busy Days of Week — Completed in Microsoft Fabric – Documentation verified locally
- [x] 59. Peak Revenue Days — Completed in Microsoft Fabric – Documentation verified locally
- [x] 60. Top 10 Pickup Locations — Completed in Microsoft Fabric – Documentation verified locally
- [x] 61. Top 10 Drop-off Locations — Completed in Microsoft Fabric – Documentation verified locally
- [x] 62. Trips Within the Same Borough — Completed in Microsoft Fabric – Documentation verified locally
- [x] 63. Trips Between Different Boroughs — Completed in Microsoft Fabric – Documentation verified locally
- [x] 64. Top 10 Routes (Pickup → Drop-off) — Completed in Microsoft Fabric – Documentation verified locally
- [x] 65. Revenue Analysis by Area and Time — Completed in Microsoft Fabric – Documentation verified locally
- [x] 66. Business SQL Queries — Completed in Microsoft Fabric – Documentation verified locally

# Phase 7 – Data Modeling & Power BI

**0/15**

_تجهيز نموذج التحليل وبناء Dashboard_

- [ ] 67. تصميم Data Model مناسب للتحليل.
- [ ] 68. إنشاء Date Dimension.
- [ ] 69. إنشاء Location Dimension.
- [ ] 70. إنشاء Fact Trips Table أو نموذج مناسب.
- [ ] 71. تحديد Relationships.
- [ ] 72. إنشاء Measures باستخدام DAX.
- [ ] 73. إنشاء KPI Cards.
- [ ] 74. إنشاء Time Intelligence Measures.
- [ ] 75. إنشاء Weekly Trends.
- [ ] 76. إنشاء Hourly Demand Heatmap.
- [ ] 77. إنشاء Geographic Map.
- [ ] 78. إنشاء Pickup vs Drop-off Analysis.
- [ ] 79. إضافة Slicers وFilters.
- [ ] 80. اختبار التفاعل بين صفحات Dashboard.
- [ ] 81. استخدام Direct Lake إذا كان مناسباً لبيئة Fabric.

# Phase 8 – Business Insights & Recommendations

**0/8**

_أهم جزء يميز Data Analyst المحترف_

- [ ] 82. استخراج أهم 5 Business Insights.
- [ ] 83. تحديد ساعات وأيام زيادة الطلب.
- [ ] 84. تحديد المناطق التي تحتاج سيارات أكثر.
- [ ] 85. تقديم توصيات لتحسين Fleet Allocation.
- [ ] 86. تحديد المناطق ذات الطلب المنخفض.
- [ ] 87. تفسير تغيرات الطلب أسبوعياً.
- [ ] 88. دعم كل توصية برقم أو دليل من البيانات.
- [ ] 89. كتابة Executive Summary.

# Phase 9 – Quality Assurance & Documentation

**0/11**

_مراجعة المشروع وتوثيقه_

- [ ] 90. التحقق من أعداد السجلات قبل وبعد التنظيف.
- [ ] 91. التحقق من صحة KPIs باستخدام SQL.
- [ ] 92. مراجعة حسابات DAX.
- [ ] 93. مراجعة Data Model.
- [ ] 94. توثيق قواعد Data Cleaning.
- [ ] 95. توثيق Business Logic.
- [ ] 96. كتابة README على GitHub.
- [ ] 97. إضافة Architecture Diagram.
- [ ] 98. إضافة Screenshots للـ Dashboard.
- [ ] 99. توضيح Limitations وAssumptions.
- [ ] 100. كتابة Project Description للـ CV.

---

# Business Questions

The final dashboard must answer these business questions:

| Business Question            | Expected Analysis    |
| ---------------------------- | -------------------- |
| إمتى الطلب بيكون أعلى؟       | Peak Hours           |
| أنهي يوم أكثر ازدحاماً؟      | Weekday Analysis     |
| إيه متوسط قيمة الرحلة؟       | Average Fare         |
| إيه أكثر مناطق عليها طلب؟    | Pickup Zone Analysis |
| إيه أكثر المسارات استخداماً؟ | Route Analysis       |
| هل الطلب بيزيد ولا بيقل؟     | Weekly Growth        |
| فين نحتاج سيارات إضافية؟     | Capacity Planning    |

# Project Execution Rules

1. Follow the 9 phases in the exact order above.
2. Work on one task at a time.
3. Never mark a task complete until it has been implemented and validated.
4. Update the task tracker after each verified task.
5. Keep the original dataset unchanged.
6. Follow Medallion Architecture: Bronze, Silver, Gold.
7. Use Microsoft Fabric, PySpark, SQL, and Power BI.
8. Explain the business purpose and technical implementation of every task.
9. Document all assumptions and business rules.
10. Never fabricate data statistics, execution results, or business insights.

# Current Project Status

- Total tasks: 100
- Completed: 62
- Remaining: 38
- Phase 1: In Progress (Tasks 1–2 complete; Tasks 3–6 remain incomplete)
- Phase 2: Completed (Tasks 7–14 complete)
- Phase 3: Completed (Tasks 15–23 complete)
- Phase 4: Completed in Microsoft Fabric – Documentation verified locally
- Phase 5: Completed in Microsoft Fabric – Documentation verified locally
- Phase 6: Completed in Microsoft Fabric – Documentation verified locally
- Phase 7: Not Started
- Phase 8: Not Started
- Phase 9: Not Started

Phase 3 profiling results are documented in docs/data_profiling.md.

Phase 4, EDA Tasks 39–51, and Phase 6 KPI Tasks 52–66 are reported complete in Microsoft Fabric. This documentation update did not run Fabric operations or modify raw data.

The official checklist remains 100 tasks across 9 phases; see docs/project_status.md for current progress.

Current completion evidence and documentation references are recorded in docs/project_status.md.

