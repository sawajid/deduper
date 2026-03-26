## 1. Scan Configuration UI

- [x] 1.1 Add "Find name duplicates" checkbox to the scan configuration section in the renderer HTML
- [x] 1.2 Ensure checkbox is unchecked by default on load and after "New Scan" reset
- [x] 1.3 Include `findNameDuplicates` boolean in the scan request payload sent via IPC to the main process

## 2. Name Duplicate Detection (Main Process)

- [x] 2.1 After traversal, implement a name-grouping pass: build a Map keyed by `basename(path).toLowerCase()` over the collected file list
- [x] 2.2 Filter out map entries with fewer than two files
- [x] 2.3 Gate the name-grouping pass behind the `findNameDuplicates` flag — skip entirely when false
- [x] 2.4 Return `{ contentDuplicates: [...], nameDuplicates: [...] }` from the scan IPC handler (nameDuplicates is empty array when flag is false)

## 3. Results View — Name Duplicates Section

- [x] 3.1 Add a "Name Duplicates" collapsible section below the content-duplicates section in the renderer
- [x] 3.2 Only render the name-duplicates section when the scan was run with the flag enabled and results are present
- [x] 3.3 Render each name-duplicate group with the shared filename as the group header
- [x] 3.4 Render each file entry in a name-duplicate group with full path and human-readable size

## 4. Results Summary Update

- [x] 4.1 Update the summary line to show name-duplicate group count and file count when name detection was enabled
- [x] 4.2 Update the "no duplicates found" message to cover both result types (show message only when both content and name results are empty)
