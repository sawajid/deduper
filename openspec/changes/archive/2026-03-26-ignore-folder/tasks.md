## 1. settingsStore — Ignored Folders API

- [x] 1.1 Add `getIgnoredFolders()` — returns `getSetting('ignoredFolders', [])`
- [x] 1.2 Add `addIgnoredFolder(dirPath)` — normalises to lowercase, strips trailing separator, deduplicates, persists
- [x] 1.3 Add `removeIgnoredFolder(dirPath)` — normalises to lowercase, filters, persists
- [x] 1.4 Export the three new functions from `module.exports`

## 2. scanner.js — isIgnoredFolder Helper and Traversal Check

- [x] 2.1 Add `isIgnoredFolder(dirPath, ignoredFolders)` helper — normalises `dirPath` to lowercase; returns true if any entry in `ignoredFolders` equals it or is a prefix of it (followed by `path.sep`)
- [x] 2.2 Add `ignoredFolders` to `scan()` options destructuring: `{ minBytes, maxBytes, ignoredExts, ignoredFiles, ignoredFolders, findNameDuplicates }`
- [x] 2.3 Pass `ignoredFolders` through to `traverse()` as a new parameter
- [x] 2.4 In `traverse()`, in the `entry.isDirectory()` branch, add `if (isIgnoredFolder(fullPath, ignoredFolders)) continue;` after the `isBlockedDir` check

## 3. main.js — IPC Handlers and Scanner Call

- [x] 3.1 Add `ignore-folder:list` handler returning `settingsStore.getIgnoredFolders()`
- [x] 3.2 Add `ignore-folder:add` handler calling `settingsStore.addIgnoredFolder(dirPath)`, returning `{ ok, list }`
- [x] 3.3 Add `ignore-folder:remove` handler calling `settingsStore.removeIgnoredFolder(dirPath)`, returning `{ ok, list }`
- [x] 3.4 In `scan:start` handler, pass `ignoredFolders: settingsStore.getIgnoredFolders()` to `scanner.scan()`

## 4. preload.js — Expose IPC

- [x] 4.1 Add `ignoreFolderList`, `ignoreFolderAdd`, `ignoreFolderRemove` to `contextBridge.exposeInMainWorld`

## 5. index.html — Settings Section

- [x] 5.1 Add `<section id="ignored-folders-section">` with heading "Ignored Folders", hint text, and `<div id="ignored-folders-list"></div>` below the Ignored Files section (or Ignored Types if ignore-specific-files is not yet applied)

## 6. renderer.js — "Ignore folder" Button, Results Removal, Settings

- [x] 6.1 Add `const ignoredFoldersList = document.getElementById('ignored-folders-list')` element reference
- [x] 6.2 Add `removeIgnoredFolderFromResults(folderPath)` helper — iterates all `li[data-path]` elements, removes those whose lowercased path starts with `folderPath.toLowerCase() + '\\'` or equals `folderPath.toLowerCase()`; collapses groups with < 2 remaining files; calls `renderSummary()`
- [x] 6.3 In `buildFileEntry`, add an "Ignore folder" button (after "Ignore file" or after "Ignore type", before "Delete")
- [x] 6.4 Wire the "Ignore folder" button: derive `folderPath = filePath.substring(0, filePath.lastIndexOf('\\') || filePath.lastIndexOf('/'))`, call `window.api.ignoreFolderAdd(folderPath)`, on success call `removeIgnoredFolderFromResults(folderPath)`
- [x] 6.5 In `loadSettingsPanel()`, call `loadIgnoredFolders()`
- [x] 6.6 Add `loadIgnoredFolders()` calling `window.api.ignoreFolderList()` and rendering via `renderIgnoredFolders(list)`
- [x] 6.7 Add `renderIgnoredFolders(list)` — renders path chips with Remove buttons; shows empty-state when list is empty; Remove calls `window.api.ignoreFolderRemove(folder)` and re-renders
