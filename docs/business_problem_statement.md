# Business Problem Statement

## Status

Draft for Lead Dispatcher validation. This document defines the problem to investigate; it does not claim that the operator currently has a service or allocation failure.

## Primary stakeholder and decision

The project brief identifies the Lead Dispatcher as the primary stakeholder. The decision of interest is how to position available taxi vehicles across time and location to support reliable service while respecting fleet, driver, service-type, geographic, safety, and accessibility constraints. The employer, fleet size, dispatch authority, existing tools, and service-level commitments have not yet been confirmed.

## Problem statement

Taxi operators must allocate a finite, time-varying supply of drivers and vehicles across locations while serving trips under different operating models and constraints. The Lead Dispatcher needs a trustworthy view of where and when recorded taxi activity occurs, together with operational supply and service-outcome information where available, to make better-informed vehicle-placement decisions.

This is a decision-support problem to validate with the stakeholder. It is not a claim that current deployment is inefficient. Historical trip records can describe realized trips; by themselves, they do not establish the total number of passenger requests, unmet demand, available vehicle supply, or the causal effect of moving vehicles.

## Why the problem matters to operators

- **Service responsiveness:** A mismatch between available vehicles and incoming requests may affect wait time or request fulfillment. This must be measured with dispatch or request data.
- **Fleet productivity:** Poorly timed positioning may contribute to idle time or unnecessary repositioning, but the local trip records alone do not measure these outcomes.
- **Geographic coverage:** Maximizing trips in the busiest areas could reduce coverage elsewhere. A dispatcher needs to consider borough and zone coverage, not just total trip volume.
- **Accessible service and safety:** Allocation decisions must account for applicable service obligations, vehicle eligibility, and driver and passenger safety.
- **Decision quality:** A validated baseline and consistent metric definitions can make planning discussions more transparent and repeatable.

These are operational reasons the problem is worth investigating, not findings about this operator.

## Operational challenges

1. Trip activity varies by time and geography.
2. Completed trips show realized service, not every request or unserved passenger.
3. Available vehicles, driver shifts, vehicle status, wait time, cancellations, and repositioning costs are not established by the current file inventory.
4. Yellow taxi, green taxi, and prearranged FHV operations have different service models and geographic rules.
5. Historical patterns may be affected by seasonality, traffic, weather, holidays, special events, or major disruptions.
6. TLC trip records are reported through technology providers or bases, and their accuracy and completeness have documented limitations.
7. Operational recommendations need to balance utilization with service coverage, accessibility, and safety.
8. A change in trip counts after a dispatch change does not, by itself, prove that the change caused the difference.

## Decision question

Given validated records of realized taxi trips and the best available operational data, which time periods and locations should the dispatcher review for vehicle-placement changes, and how should the operator evaluate whether a change improves service without weakening coverage or accessibility?

## Current dataset: known and unknown

The verified file inventory lists taxi trip CSV files named for 2017–2020, a calendar file, a data dictionary, taxi-zone lookup data, and map assets. This is inventory metadata only; no local rows or schemas were inspected for Task 2.

Subject to Task 3 schema and quality validation, the trip files may support a baseline of recorded trips by date/time, pickup location, and possibly trip performance and routes if the necessary fields exist. The inventory does not establish the local service types or field completeness.

No separate request, cancellation, driver-shift, vehicle-availability, dispatch-event, wait-time, weather, traffic, or event files are shown in the inventory. Their absence from the inventory does not prove that no such fields exist inside a trip file; that must be verified. Until then, do not claim to measure total demand, unserved requests, response time, idle supply, utilization, or causal operational impact from the trip files alone.

## Assumptions to validate with the Lead Dispatcher

- The Lead Dispatcher has responsibility for or influence over vehicle placement.
- Time and geography are useful dimensions for planning.
- Historical realized trips can inform a baseline, but are only a proxy for served activity.
- Operational outcomes and service guardrails can be obtained or defined for evaluating recommendations.
- The operator can distinguish applicable vehicle/service types and their constraints.

## Scope boundaries

### In scope

- Define the decision and stakeholder questions.
- Establish a validated historical baseline after the relevant data tasks are authorized.
- Identify potential peak periods, pickup locations, routes, and trip-performance patterns.
- Determine what additional operational data is needed to evaluate fleet allocation.
- Present cautious, evidence-backed planning options and an evaluation approach.

### Out of scope at this stage

- Declaring current dispatch performance inadequate.
- Optimizing or changing live fleet allocation.
- Inferring unmet demand from completed-trip counts alone.
- Claiming a causal impact without a suitable evaluation design.
- Starting data profiling, cleaning, transformations, or analysis before Task 3 is authorized.

## Candidate success measures

Candidate operational measures for stakeholder discussion include request fulfillment rate, median and upper-percentile wait time, available-vehicle coverage by area and period, utilization per available vehicle-hour, repositioning time or distance, and accessible-service coverage. These are candidate measures, not approved KPIs. Baselines, definitions, target values, guardrails, and evaluation windows must be agreed with the Lead Dispatcher before use.

## References

TLC role, service categories, and data limitations are documented in Task 1 with links to official NYC TLC sources: docs/business_understanding.md.
