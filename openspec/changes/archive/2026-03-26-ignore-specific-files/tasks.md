## 1. settingsStore — Ignored Files API

- [x] 1.1 Add `getIgnoredFiles()` to `src/settingsStore.js` — returns `getSetting('ignoredFiles', [])`
- [x] 1.2 Add `addIgnoredFile(filePath)` — normalises to lowercase, deduplicates, persists
- [x] 1.3 Add `removeIgnoredFile(filePath)` — normalises to lowercase, filters, persists
- [x] 1.4 Export the three new functions from `module.exports`

## 2. main.js — IPC Handlers and Scanner Call

- [x] 2.1 Add `ignore-file:list` handler returning `settingsStore.getIgnoredFiles()`
- [x] 2.2 Add `ignore-file:add` handler calling `settingsStore.addIgnoredFile(path)`, returning `{ ok, list }`
- [x] 2.3 Add `ignore-file:remove` handler calling `settingsStore.removeIgnoredFile(path)`, returning `{ ok, list }`
- [x] 2.4 In `scan:start` handler, build `ignoredFiles = new Set(settingsStore.getIgnoredFiles())` and pass it to `scanner.scan()`

## 3. scanner.js — Enforce Ignored Files

- [x] 3.1 Add `ignoredFiles` to the destructured options in `scan()`: `{ minBytes, maxBytes, ignoredExts, ignoredFiles, findNameDuplicates }`
- [x] 3.2 Pass `ignoredFiles` through to `traverse()` as a new parameter
- [x] 3.3 In `traverse()`, after the `_isIgnored` check, add: `if (ignoredFiles && ignoredFiles.has(fullPath.toLowerCase())) continue;`

## 4. preload.js — Expose IPC

- [x] 4.1 Add `ignoreFileList`, `ignoreFileAdd`, `ignoreFileRemove` to the `contextBridge.exposeInMainWorld` object

## 5. index.html — Settings Section

- [x] 5.1 Add `<section id="ignored-files-section">` with heading "Ignored Files", hint text, and `<div id="ignored-files-list"></div>` below the existing Ignored Types section

## 6. renderer.js — "Ignore file" Button and Results Removal

- [x] 6.1 Add `const ignoredFilesList = document.getElementById('ignored-files-list')` element reference
- [x] 6.2 Add `removeIgnoredFileFromResults(filePath)` helper — removes the matching `li[data-path]`, collapses group if < 2 remain, calls `renderSummary()`
- [x] 6.3 In `buildFileEntry`, add an "Ignore file" button between "Ignore type" and "Delete" buttons
- [x] 6.4 Wire the "Ignore file" button: call `window.api.ignoreFileAdd(filePath)`, on success call `removeIgnoredFileFromResults(filePath)`
- [x] 6.5 In `loadSettingsPanel()`, call `loadIgnoredFiles()` after `loadIgnoredTypes()`
- [x] 6.6 Add `loadIgnoredFiles()` function that calls `window.api.ignoreFileList()` and renders via `renderIgnoredFiles(list)`
- [x] 6.7 Add `renderIgnoredFiles(list)` — renders path chips with Remove buttons, mirrors `renderIgnoredTypes`; shows empty-state when list is empty
