# Phase 1 — Business Understanding

## Task 1 — Understand the Role of the NYC Taxi & Limousine Commission

**Research date:** 2026-12-14  
**Project stakeholder:** Lead Dispatcher  
**Task status:** Completed after documentation validation; recorded in the project tracker.

## Executive summary

The New York City Taxi and Limousine Commission (TLC) is a city regulator for licensed taxi and for-hire transportation. It licenses drivers, vehicles, and related businesses; sets and enforces standards intended to protect public safety and service quality. Dispatching and day-to-day fleet allocation are operational activities performed by taxi businesses and licensed for-hire vehicle bases, not by TLC as a central city dispatcher. This distinction frames the project: TLC defines much of the operating environment and publishes trip records, while the Lead Dispatcher is the operational decision-maker this analysis is intended to support. [TLC About page](https://www.nyc.gov/site/tlc/about/about-tlc.page), [TLC 2025 Annual Report](https://www.nyc.gov/assets/tlc/downloads/pdf/annual_report_2025.pdf), [For-Hire Vehicle Bases](https://www.nyc.gov/site/tlc/businesses/for-hire-vehicles.page)

## 1. TLC role and responsibilities

TLC was created in 1971. Its remit includes licensing and regulating medallion yellow taxis, for-hire vehicles (including community-based liveries, black cars, and luxury limousines), commuter vans, and paratransit vehicles. Its responsibilities also extend to drivers and related businesses. The agency enforces rules and establishes standards for service, insurance, driver safety, and vehicle equipment safety and design. Its chartered role also includes developing and improving for-hire transportation service in New York City. [TLC About page](https://www.nyc.gov/site/tlc/about/about-tlc.page), [TLC 2025 Annual Report](https://www.nyc.gov/assets/tlc/downloads/pdf/annual_report_2025.pdf)

TLC's role is regulatory and public-interest oriented: licensing, setting operating requirements, inspecting vehicles, and enforcing applicable rules. It is not the dispatch desk for the city's taxi fleet. For-hire vehicle bases accept trip requests and dispatch TLC-licensed drivers in TLC-licensed vehicles; TLC licenses and regulates those bases. [For-Hire Vehicle Bases](https://www.nyc.gov/site/tlc/businesses/for-hire-vehicles.page), [TLC Licensing and Standards](https://www.nyc.gov/site/tlc/about/licensing-and-standards.page)

## 2. How TLC operations relate to NYC taxi transportation

TLC's rules shape which services may pick up passengers, where they may operate, and which drivers and vehicles are eligible to provide service. For example, yellow taxis are licensed to accept street hails throughout New York City. Green taxis may accept street hails in northern Manhattan and the outer boroughs, while for-hire vehicles provide prearranged service through licensed bases or apps. These service models have different geographic and dispatch constraints; a fleet-allocation recommendation must respect the service type represented in the data. [TLC Your Ride](https://www.nyc.gov/site/tlc/passengers/your-ride.page), [For-Hire Vehicle Bases](https://www.nyc.gov/site/tlc/businesses/for-hire-vehicles.page)

TLC also sets driver and vehicle requirements and promotes accessible service. These responsibilities affect the supply that can legally and safely serve a trip, and the service coverage that an operator should preserve. The analytics should therefore support operational decisions within TLC requirements rather than treating every vehicle as interchangeable. [TLC 2025 Annual Report](https://www.nyc.gov/assets/tlc/downloads/pdf/annual_report_2025.pdf), [TLC Accessibility](https://www.nyc.gov/site/tlc/about/accessibility.page)

## 3. Operational context for this project

The project brief names a Lead Dispatcher as the primary stakeholder. For this analysis, the Lead Dispatcher is treated as the person who needs to plan where and when available taxis should be positioned to meet likely service demand. The specific employer, fleet size, dispatch authority, shift practices, service-level targets, and current dispatch system have not been provided; those are open business requirements, not facts to assume.

Relevant decisions may include:

- Which time periods and pickup areas need more available vehicles.
- How to balance service across boroughs and avoid excessive repositioning.
- How to account for vehicle availability, driver shifts, traffic, airport or zone restrictions, and special events.
- How to preserve accessible service and coverage in lower-volume areas.
- Whether realized trip patterns are consistent with the operator's wait-time, coverage, and service-quality goals.

These are project implications for stakeholder discovery. They are not stated here as TLC mandates or as confirmed rules of a particular dispatch operation.

## 4. Why taxi trip data is valuable

TLC yellow and green taxi trip records can contain pickup and drop-off dates and times, pickup and drop-off locations, trip distances, itemized fares, rate types, payment types, and driver-reported passenger counts. Those fields can support later measurement of realized pickups by time and place, trip patterns, and fare or distance summaries. TLC states that trip records submitted by licensed FHV and paratransit bases support safety, accountability, and transportation-planning initiatives; this statement concerns those submissions and does not establish the quality of this project's separate taxi files. [TLC Trip Record Data](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page), [For-Hire Vehicle Bases](https://www.nyc.gov/site/tlc/businesses/for-hire-vehicles.page)

The records have important limits. TLC states that taxi records are supplied by authorized technology providers and were not created by TLC; TLC makes no representation about their accuracy. FHV records are submitted by bases, and TLC says their accuracy or completeness cannot be guaranteed. TLC's Trip Records User Guide defines each row as one trip made by a TLC-licensed vehicle. A trip record is therefore evidence of a recorded trip, not a complete log of requests: by itself, it does not measure all rejected or abandoned requests, waiting time, idle vehicle supply, or the location of available taxis. [TLC Trip Record Data](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page), [TLC Trip Records User Guide](https://www.nyc.gov/assets/tlc/downloads/pdf/trip_record_user_guide.pdf)

Accordingly, historical trip counts should initially be described as **observed completed trips** or **realized pickups**, not as total or unmet demand. To estimate unmet demand, response times, or fleet utilization, the project would need appropriate request, cancellation, dispatch, availability, and driver-hours data—or should clearly disclose that those measures cannot be calculated from trip records alone. This is an analytical limitation inferred from the fields TLC documents; it must be checked against the actual dataset schema in the later Data Understanding phase.

## 5. Business considerations for the Lead Dispatcher

1. **Distinguish service types.** Separate yellow, green, and prearranged for-hire service when the dataset supports the distinction. Their pickup rights and dispatch models differ.
2. **Measure the right outcome.** A high count of completed pickups identifies realized activity; it does not prove that an area has the greatest unmet need or that more vehicles there will improve service.
3. **Consider supply as well as trips.** A dispatch decision needs available vehicles, driver shifts, repositioning time, and operating constraints. Trip totals alone do not show whether the fleet was under- or over-supplied.
4. **Protect coverage and accessibility.** A strategy based only on the largest trip volumes could divert service from lower-volume communities or accessible trips. Include these service obligations and stakeholder priorities in the eventual KPI definitions. [TLC Accessibility](https://www.nyc.gov/site/tlc/about/accessibility.page)
5. **Respect geography and safety rules.** Recommendations must account for licensing and operating restrictions and must not encourage unsafe driver practices.
6. **Validate data before operational use.** Provider-submitted trip records have documented accuracy limitations. Later validation must confirm grain, field definitions, coverage, missingness, and consistency before any KPI or allocation recommendation is trusted.
7. **Separate association from causation.** Historical concentration of trips can guide hypotheses and pilots; it does not establish that moving vehicles caused a service improvement. Evaluate dispatch changes using operational outcomes such as wait time, fulfilled-request rate, coverage, and vehicle utilization where those data are available.

## 6. What a Data Analyst should understand

- TLC is the regulator and a source of public transportation data; it is not the Lead Dispatcher or a central fleet operator.
- Taxi and for-hire services do not share identical operating rules, so the service category and geography matter to interpretation.
- Public trip records are a view of reported trips, with provider and reporting limitations. They are not a complete measure of underlying demand or available supply.
- Business requirements and KPI definitions must be confirmed with the Lead Dispatcher before technical implementation. The next business-understanding tasks will establish the problem, stakeholder questions, KPIs, scope, and success criteria.
- No local dataset rows, schemas, or statistics were analyzed for this task. The dataset's precise service-type coverage and field definitions remain to be verified in their checklist tasks.

## References

All sources below are official New York City TLC pages or publications. Accessed 2026-12-14.

1. [About TLC](https://www.nyc.gov/site/tlc/about/about-tlc.page)
2. [TLC 2025 Annual Report](https://www.nyc.gov/assets/tlc/downloads/pdf/annual_report_2025.pdf)
3. [Your Ride: vehicle and service types](https://www.nyc.gov/site/tlc/passengers/your-ride.page)
4. [For-Hire Vehicle Bases and trip records](https://www.nyc.gov/site/tlc/businesses/for-hire-vehicles.page)
5. [TLC Trip Record Data and data limitations](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page)
6. [TLC Trip Records User Guide](https://www.nyc.gov/assets/tlc/downloads/pdf/trip_record_user_guide.pdf)
7. [TLC Accessibility](https://www.nyc.gov/site/tlc/about/accessibility.page)
8. [Licensing and Standards](https://www.nyc.gov/site/tlc/about/licensing-and-standards.page)

## Task 1 Learning Guide

This learning section reinforces Task 1 only. Scenarios are hypothetical and do not describe results from the local dataset.

### 1. Ten important learning questions and answers

1. **What is the NYC Taxi & Limousine Commission?**  
   TLC is a New York City agency that licenses and regulates medallion yellow taxis, for-hire vehicles, commuter vans, paratransit vehicles, drivers, and related businesses. It also establishes and enforces service, insurance, driver-safety, and vehicle-safety standards. For this project, understand TLC as the regulator shaping the operating environment, not as the dispatch team. [About TLC](https://www.nyc.gov/site/tlc/about/about-tlc.page), [TLC 2025 Annual Report](https://www.nyc.gov/assets/tlc/downloads/pdf/annual_report_2025.pdf)

2. **Does TLC dispatch taxis around the city?**  
   TLC licenses and regulates the industry; it does not act as a single citywide dispatch desk for every taxi. For-hire vehicle bases receive trip requests and dispatch licensed drivers in licensed vehicles. A taxi operator or base manages its own service, and a Lead Dispatcher makes or coordinates decisions for that operation. [For-Hire Vehicle Bases](https://www.nyc.gov/site/tlc/businesses/for-hire-vehicles.page)

3. **How do yellow taxis, green taxis, and FHVs differ operationally?**  
   Yellow taxis may accept street hails throughout New York City. Green taxis may accept street hails in northern Manhattan and the outer boroughs. FHVs provide prearranged service through a licensed base or app. Their pickup rights and dispatch channels differ, so a dispatcher cannot treat every vehicle as interchangeable in every zone. [TLC Your Ride](https://www.nyc.gov/site/tlc/passengers/your-ride.page), [For-Hire Vehicle Bases](https://www.nyc.gov/site/tlc/businesses/for-hire-vehicles.page)

4. **What information can taxi trip records contain?**  
   TLC says yellow and green taxi records can contain pickup and drop-off dates and times, pickup and drop-off locations, trip distance, itemized fares, rate and payment types, and driver-reported passenger counts. These fields can describe completed trip activity by time and geography, subject to validation of the actual files used in this project. [TLC Trip Record Data](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page)

5. **Who produces the trip records, and why does that matter?**  
   Taxi records are collected and provided to TLC by authorized technology providers; TLC says it did not create those records and makes no representation about their accuracy. FHV records are submitted by bases, and TLC says it cannot guarantee their accuracy or completeness. As an analyst, document provenance and validate fields before using them for operational decisions. [TLC Trip Record Data](https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page)

6. **What does a completed-trip count tell a dispatcher?**  
   It tells the dispatcher how many recorded trips were completed within the chosen time and place grouping. It is useful for describing realized activity and forming planning hypotheses. It does not, by itself, tell the dispatcher how many passengers requested rides, how long they waited, or how many vehicles were available. [TLC Trip Records User Guide](https://www.nyc.gov/assets/tlc/downloads/pdf/trip_record_user_guide.pdf)

7. **Why is “more trips” not automatically the same as “more unmet demand”?**  
   More completed trips may reflect stronger demand, more available vehicles, better service coverage, different service rules, or a combination of these. A lower count may reflect fewer requests or a lack of supply that prevented trips from being completed. Distinguishing these explanations requires request, availability, wait-time, cancellation, or other operational data.

8. **Why must a dispatcher account for service zones and vehicle type?**  
   TLC’s service rules give different pickup rights to different types of vehicles. A recommendation that sends an ineligible vehicle to a zone cannot be implemented as intended and may conflict with operating rules. First verify the dataset’s service categories and zone definitions; then evaluate allocation within the applicable rules. [TLC Your Ride](https://www.nyc.gov/site/tlc/passengers/your-ride.page)

9. **Why should accessibility and coverage be part of allocation decisions?**  
   TLC has accessibility initiatives and requirements for accessible service. An allocation plan optimized only for the largest trip counts could reduce coverage for accessible trips or lower-volume communities. The dispatcher and analyst should include accessibility and service coverage as explicit business considerations, then confirm the relevant measures and obligations with the operator. [TLC Accessibility](https://www.nyc.gov/site/tlc/about/accessibility.page)

10. **How should an analyst turn a trip pattern into a recommendation?**  
    Treat the pattern as evidence about observed trips, not proof of cause or unmet need. Check data quality and operating constraints, combine trip records with supply and service outcomes where available, and present uncertainty. If the evidence supports a change, recommend a monitored pilot with measures such as wait time, fulfilled-request rate, coverage, and vehicle utilization rather than claiming an untested allocation change will work.

### 2. Five hypothetical NYC taxi business scenarios

These scenarios are exercises in applying Task 1 concepts. They are not findings from the project dataset.

1. **Evening pickup concentration:** A future validated report shows more completed pickups in several Manhattan zones during an evening period. The dispatcher asks whether to reposition vehicles there. Before recommending a move, identify which service types can legally serve those pickups, compare the trip pattern with available-vehicle and wait-time data, and estimate repositioning cost and coverage effects.

2. **Lower recorded activity in an outer borough:** A borough has fewer recorded trips than Manhattan. The dispatcher asks whether to reduce its vehicle coverage. Do not treat the lower count as proof of lower need. Ask for request, cancellation, wait-time, and vehicle-availability data, and consider geographic coverage and accessibility commitments before changing service.

3. **A cross-zone vehicle proposal:** A planner suggests sending all available taxis to one high-volume zone. Determine whether every vehicle category is eligible to pick up there and whether the service is street-hailed or prearranged. Separate yellow, green, and FHV operating models before evaluating the proposal. [TLC Your Ride](https://www.nyc.gov/site/tlc/passengers/your-ride.page)

4. **Wheelchair-accessible coverage:** A proposed schedule maximizes the number of trips but leaves few accessible vehicles available in a service area. Explain why total trip volume is not the only success measure. Ask the operator how accessible service requests and coverage are tracked, then include those requirements in the allocation review. [TLC Accessibility](https://www.nyc.gov/site/tlc/about/accessibility.page)

5. **A temporary spike near an event:** Recorded pickups rise near a venue after a large event. Do not conclude that the event caused the increase from the trip records alone. Compare similar time periods, check event and traffic context, look for changes in available supply, and describe the result as an association unless stronger evidence supports causality.

### 3. Five questions to test your understanding

Answer these in your own words before moving on:

1. What responsibilities belong to TLC, and which decisions belong to a taxi operator or licensed base?
2. Why can a completed-trip count not be used alone as a measure of unmet demand?
3. What operating differences among yellow taxis, green taxis, and FHVs should be checked before recommending a vehicle move?
4. What additional operational data would help you decide whether a high-trip zone actually needs more available vehicles?
5. How would you explain the difference between an observed pattern and evidence that a dispatch change caused an improvement?

### 4. Practical learning exercise

Write 150–250 words explaining the difference among TLC, a taxi operator or licensed base, and the Lead Dispatcher. For each, describe its role, the decisions it can make, and the information it would need. Then give one hypothetical example of how they interact when a dispatcher is considering a vehicle-allocation change.

Use this outline without copying the earlier answers:

| Entity | Role and responsibility | Decisions within its control | Information it needs |
|---|---|---|---|
| TLC | Your response | Your response | Your response |
| Taxi operator or licensed base | Your response | Your response | Your response |
| Lead Dispatcher | Your response | Your response | Your response |

The exercise is pending your response. No later checklist task will be started while you review and complete it.

### 5. Data Analyst interview preparation

You should be able to discuss these points confidently:

- The difference between a regulator (TLC), an operating business or licensed base, and the dispatcher who makes day-to-day allocation decisions.
- How TLC rules and service categories constrain which vehicles can serve which types of trips and locations.
- Why trip records are valuable for describing realized pickup patterns, and why those records are not a complete measure of requests, available supply, waiting time, or unmet demand.
- How provider-supplied data and TLC’s stated accuracy limitations affect validation and confidence in conclusions.
- Which additional operational data you would request before making a fleet-allocation recommendation.
- How accessibility, geographic coverage, safety, driver shifts, and repositioning constraints belong in the business discussion.
- Why a historical association is not proof that a dispatch change caused an outcome, and how a monitored pilot could evaluate a proposed change.
- How to explain project scope honestly: Task 1 is documented; no dataset analysis or cleaning results have been produced.

Use the official references listed earlier in this guide when discussing TLC facts. Keep operational recommendations clearly labeled as analysis or stakeholder questions, not as TLC requirements.
