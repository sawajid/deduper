## Why

The existing "Ignore type" button lets users permanently exclude all files with a given extension. But sometimes a user wants to keep scanning `.txt` files in general while permanently ignoring one specific file (e.g., a large license file that shows up as a duplicate everywhere). There is currently no way to do this.

## What Changes

- Add a persistent "Ignored Files" list alongside the existing "Ignored Types" list — stores absolute file paths
- Add an "Ignore file" button on each file entry in results (content-duplicate and name-duplicate groups), next to the existing "Ignore type" button
- When clicked, the specific file path is added to the ignored-files list and removed from the current results
- Settings panel gets a new "Ignored Files" section (below Ignored Types) to review and remove individual entries

## Capabilities

### New Capabilities
- `ignored-files`: Persistent per-file ignore list — storage, IPC, scanner enforcement, results UI, and settings management

### Modified Capabilities

## Impact

- `src/settingsStore.js`: Add `getIgnoredFiles()`, `addIgnoredFile(path)`, `removeIgnoredFile(path)`
- `src/main.js`: Add IPC handlers `ignore-file:list`, `ignore-file:add`, `ignore-file:remove`; pass `ignoredFiles` Set to scanner
- `src/preload.js`: Expose `ignoreFileList`, `ignoreFileAdd`, `ignoreFileRemove`
- `src/scanner.js`: Check file path against `ignoredFiles` Set during traversal
- `src/renderer/renderer.js`: "Ignore file" button in `buildFileEntry`; `removeIgnoredFileFromResults(path)`; load/render ignored files in settings
- `src/renderer/index.html`: `#ignored-files-list` section in settings panel
- `src/renderer/style.css`: No new styles needed (reuses existing chip/row patterns)
