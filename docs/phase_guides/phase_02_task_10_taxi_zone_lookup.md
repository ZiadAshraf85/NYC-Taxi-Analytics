# Phase 2 — Task 10: Upload Taxi Zone Lookup Table

**Status:** Preparation guide only. No upload has been performed; Task 10 remains unchecked.

## Purpose

The Taxi Zone Lookup Table provides labels for taxi zone location IDs used in trip records. It links an ID to a taxi zone and borough so pickup and drop-off locations can be interpreted geographically. NYC TLC describes using the lookup table to identify the neighborhood associated with pickup and drop-off; NYC Open Data documents the zone ID, borough, and zone fields.

## Confirmed Source File

- **File name:** taxi_zones.csv
- **Original local path:** D:\data camp\data analysis\project\taxi_trip_data\taxi_zones.csv
- **Confirmed source file size:** 12,322 bytes (filesystem metadata only; the file contents were not opened).
- **Source inventory:** The dataset inventory is recorded in docs/project_status.md. No separate inventory document or pre-existing Phase 2 guide was found.

## Intended Lakehouse Destination

- **Workspace:** NYC-Taxi-Analytics
- **Lakehouse:** NYC_Taxi_Lakehouse
- **Recommended destination:** Files/taxi_zones/taxi_zones.csv

Create the taxi_zones folder under Lakehouse Files if it does not exist. This subfolder is an organization recommendation for Task 10, not an official checklist requirement. Store the raw CSV in Files, not Tables; Microsoft describes Lakehouse Files as the landing area for raw data.

## Safe Copy Procedure

1. Confirm the workspace and Lakehouse names before copying.
2. Open the original source folder at D:\data camp\data analysis\project\taxi_trip_data.
3. Select only taxi_zones.csv. Do not select taxi_zones_map.json or the shapefile components for this task.
4. Use **Copy** (Ctrl+C), then paste (Ctrl+V) into NYC_Taxi_Lakehouse/Files/taxi_zones/ using OneLake File Explorer. Do not cut, move, rename, edit, or delete the original.
5. Wait for OneLake synchronization to finish. Refresh the Lakehouse Explorer and confirm the uploaded file appears at the intended path.

## Verification After Upload

- Confirm the exact destination is Files/taxi_zones/taxi_zones.csv.
- Confirm the file is visible after synchronization completes.
- Record the displayed name, location, and size. The current local source metadata is 12,322 bytes; a rounded display size may differ in units.
- Confirm the original file still exists at the source path with its recorded byte size.
- Capture a screenshot showing the Lakehouse, Files/taxi_zones folder, and CSV entry.

## Evidence Required Before Marking Task 10 Complete

Task 10 can be marked complete after the Lakehouse view shows taxi_zones.csv at the intended Files path and the upload is no longer pending. Keep the screenshot or equivalent evidence with the project record, and confirm the original local file remains in place. Do not claim checksum validation or full-content verification unless those checks are separately performed.

## Common Upload Mistakes to Avoid

- Moving or deleting the original instead of copying it.
- Uploading taxi_zones_map.json or a .shp, .shx, .dbf, or .prj map asset instead of taxi_zones.csv.
- Uploading to the workspace root or Lakehouse Tables instead of Lakehouse Files.
- Renaming the file or placing it in the unrelated taxi_trips folder.
- Marking the task complete before synchronization and destination visibility are confirmed.
- Loading the CSV into a table; table creation is outside Task 10.

## References

- [NYC TLC Trip Record User Guide](https://www.nyc.gov/assets/tlc/downloads/pdf/trip_record_user_guide.pdf#page=6)
- [NYC Open Data — Taxi Zones](https://data.cityofnewyork.us/Transportation/NYC-Taxi-Zones/8meu-9t5y)
- [Microsoft Learn — OneLake File Explorer](https://learn.microsoft.com/en-us/fabric/onelake/onelake-file-explorer)
- [Microsoft Learn — Navigate the Lakehouse Explorer](https://learn.microsoft.com/en-us/fabric/data-engineering/navigate-lakehouse-explorer)