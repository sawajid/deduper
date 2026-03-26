## 1. Settings Store — ignoredExtensions Key

- [x] 1.1 Add `getIgnoredExtensions()` to `settingsStore.js`: return `getSetting('ignoredExtensions', [])`
- [x] 1.2 Add `addIgnoredExtension(ext)`: normalize to lowercase with leading dot, read current list, add if not present, write back
- [x] 1.3 Add `removeIgnoredExtension(ext)`: read current list, filter out the extension, write back

## 2. IPC Handlers — Ignore List

- [x] 2.1 Add `ignore:list` IPC handler in `main.js`: return `settingsStore.getIgnoredExtensions()`
- [x] 2.2 Add `ignore:add` IPC handler: call `settingsStore.addIgnoredExtension(ext)`, return `{ ok, list }`
- [x] 2.3 Add `ignore:remove` IPC handler: call `settingsStore.removeIgnoredExtension(ext)`, return `{ ok, list }`
- [x] 2.4 Expose `ignoreList`, `ignoreAdd`, `ignoreRemove` on `window.api` in `preload.js`

## 3. Scanner — Apply Ignore List at Traversal

- [x] 3.1 Update `scan()` signature to accept `ignoredExts` (a `Set` of lowercase extensions) in options
- [x] 3.2 In the per-file check inside `traverse()`, skip files whose `path.extname(name).toLowerCase()` is in `ignoredExts`
- [x] 3.3 In `main.js` `scan:start` handler, read `settingsStore.getIgnoredExtensions()`, build a `Set`, and pass it to `scanner.scan()`

## 4. Results View — Ignore Type Button

- [x] 4.1 Add "Ignore type" button to each file entry `<li>` in `buildFileEntry()` in `renderer.js`
- [x] 4.2 Wire the button click: call `window.api.ignoreAdd(ext)` where `ext` is `path.extname(filePath).toLowerCase()`
- [x] 4.3 On success: remove all file entries across all groups whose extension matches `ext`; collapse groups with <2 files; re-render summary
- [x] 4.4 Disable the "Ignore type" button if the file has no extension

## 5. Settings Panel — Ignored Types Section

- [x] 5.1 Add an "Ignored Types" section to the Settings panel HTML (`index.html`)
- [x] 5.2 On Settings panel open, call `window.api.ignoreList()` and render each extension with a remove button
- [x] 5.3 Wire each remove button to `window.api.ignoreRemove(ext)` and refresh the list on success
- [x] 5.4 Show empty-state message when the ignore list is empty
- [x] 5.5 Add CSS for the ignored-types list rows (extension chip style + remove button)
