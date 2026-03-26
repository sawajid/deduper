## 1. History Store — Data Layer

- [x] 1.1 Create `historyStore.js` in the main process: define storage directory at `app.getPath('userData')/scan-history/`
- [x] 1.2 Implement `saveScан(scanRoot, fileRecords)`: generate a UUID, write `<uuid>.ndjson` (one `{ path, hash, size }` JSON per line), append entry to `index.json`
- [x] 1.3 Implement `listScans()`: read and return `index.json` entries (id, root, timestamp, fileCount)
- [x] 1.4 Implement `deleteScan(id)`: remove `<id>.ndjson` from disk and delete the entry from `index.json`
- [x] 1.5 Implement `loadScanHashes(id)`: stream `<id>.ndjson` and build a `Map<hash, path[]>` without loading all records into memory at once

## 2. IPC Wiring — History Store

- [x] 2.1 Expose `history:save`, `history:list`, `history:delete` IPC handlers in the main process
- [x] 2.2 Add corresponding `contextBridge` bindings in the preload script

## 3. Results View — Save to History

- [x] 3.1 Add "Save to History" button to the results view HTML, hidden during active scans
- [x] 3.2 Wire button click to `history:save` IPC call, passing current scan root and file records
- [x] 3.3 Show confirmation message on successful save; show error message on failure

## 4. History View UI

- [x] 4.1 Add a "History" tab/panel to the main window navigation
- [x] 4.2 On panel open, call `history:list` and render each saved scan (root, date, file count, disk usage, delete button)
- [x] 4.3 Implement delete flow: confirmation dialog → `history:delete` IPC call → refresh list
- [x] 4.4 Show empty-state message when history list is empty

## 5. Cross-Drive Comparison — Main Process

- [x] 5.1 Implement `compareScanHistory(ids[])` IPC handler: load hash Maps for each selected scan via `loadScanHashes`, compute hash intersection across all selected scans
- [x] 5.2 Return grouped results: `[{ hash, size, files: [{ path, scanRoot, scanDate }] }]`

## 6. Cross-Drive Comparison — UI

- [x] 6.1 Add a "Compare" tab/panel with a checklist of saved scans to select for comparison
- [x] 6.2 Validate that at least two scans are selected before enabling the "Compare" button
- [x] 6.3 Render comparison results grouped by hash: group header with hash/size, file entries with path + scan origin
- [x] 6.4 Display historical state warning notice at the top of comparison results
- [x] 6.5 Show empty-state message when no cross-drive duplicates are found
