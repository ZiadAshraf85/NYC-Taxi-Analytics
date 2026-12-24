# NYC Taxi Analytics - Power BI Report Validation

## Current status - 2026-12-24

A local PBIP/PBIR report source project has been generated at `powerbi/report/NYC_Taxi_Analytics.pbip`. It contains the five requested pages, 22 data visuals, 10 page-title/subtitle text boxes, and a registered theme. It has not been opened, connected, published, or rendered in Power BI Desktop or Fabric.

The report uses a read-only byConnection string with the owner-reported workspace and semantic-model name. The model name `NYC_Taxi_Semantic_Mode` is not verified and may be misspelled. The semantic-model item ID, current live field list, relationship state, existing measure inventory, and storage mode were not available. Connection and field resolution remain unverified.

## Environment inspection

| Check | Result |
|---|---|
| Existing report/model project before this work | No PBIX, PBIP, PBIR, TMDL, BIM, DAX export, or model project was present. |
| Power BI Desktop | Not found in checked install paths or command lookup. |
| Fabric authoring connector / authenticated browser | Not available in this runtime. |
| PBIR authoring approach | Microsoft documents PBIR as programmatically editable JSON inside PBIP. |
| Local PBIR schema validator | No Power BI PBIR schema validator or Power BI Desktop is installed. |
| Data/model identity | Workspace and model name are documented, but live model name and item ID were not verified. |

## Local authoring results

- Created a PBIP shortcut and PBIR report folder with a byConnection reference to the existing remote model.
- Created five pages and 22 data visuals, plus 10 page title/subtitle text boxes.
- Added and registered a custom NYC Taxi theme resource.
- Used table and column names already listed in `docs/semantic_model_documentation.md`; did not add measures or model objects.
- Count visuals use `CountNonNull(fact_trips[PickupDateKey])`. They are labelled as a pickup-date-key count, not as a verified COUNTROWS result.
- Geographic visuals use pickup fields only. No drop-off role or route logic is assumed.
- No local dataset, semantic model, source CSV, Fabric table, or DAX measure was modified.

## Local preflight checks - passed on 2026-12-24

The executed local checks verified JSON parsing, PBIP page order and active-page references, page/visual file-name consistency, unique visual IDs, visual canvas bounds, and the presence of Microsoft schema URLs on PBIP/PBIR files.

These checks do not execute Microsoft's JSON Schema validator and do not replace Power BI Desktop's load validation. They also cannot verify semantic-model field names or relationship behavior.

## Required authenticated validation

1. Confirm the exact semantic-model name and item ID in workspace `NYC-Taxi-Analytics`; update `definition.pbir` only with that verified identity.
2. Open `powerbi/report/NYC_Taxi_Analytics.pbip` in Power BI Desktop and sign in through the normal Microsoft flow.
3. Confirm every table/column projection resolves and verify the pickup date and pickup location relationship behavior.
4. Run official PBIR JSON-schema checks against the schema URLs embedded in the files.
5. Confirm that the theme loads; inspect page layout, visual titles, aggregation, sort order, slicers, and cross-filter behavior.
6. Reconcile report values only after field bindings resolve. Values in `docs/dax_measures.md` remain references, not hardcoded report values.

## Known gaps

- Exact semantic-model identity and live schema are unverified.
- No drop-off or route visuals are included because the reported drop-off relationship is inactive.
- Duration and pickup-hour visuals are omitted because no validated fields are listed.
- Payment type, rate code, and trip type are shown as codes without assumed descriptions.
- Top-N zone filtering and chart sort behavior need Desktop review.
- No live connection, execution, publishing, or rendering is claimed.
