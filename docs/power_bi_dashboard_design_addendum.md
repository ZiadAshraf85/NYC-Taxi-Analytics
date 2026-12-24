# PBIP Report Build Update - 2026-12-24

This addendum records the local report authoring pass and supersedes earlier design-document statements that no visuals had been built.

## Generated artifacts

The project now contains a PBIP entry point at `powerbi/report/NYC_Taxi_Analytics.pbip`, PBIR definitions for all five designed pages, 22 data visuals, 10 page header/subtitle text boxes, and a registered report theme using the NYC Taxi palette.

## Implementation decisions

- The report references the existing model by a read-only connection string. The name `NYC_Taxi_Semantic_Mode` comes from the existing owner-reported notes and has not been verified against Fabric.
- No duplicate model or model-level measures were created.
- Report aggregations use fields listed in the owner-reported schema documentation.
- Count visuals use a nonblank count of `PickupDateKey`, labelled as a key count because fact grain and key completeness have not been rechecked.
- Geographic views use pickup role fields only. Pickup-hour, drop-off, route, and duration visuals need confirmed fields/relationship behavior before authoring.

## Validation boundary

The PBIP/PBIR files passed local JSON parsing and structural checks on 2026-12-24. No Power BI Desktop or authenticated Fabric session is available here. The official Power BI JSON-schema validator and Desktop load/render validation have not run. The project is therefore a generated report source artifact, not a verified connected or published report.
