## 1. Main Process — IPC Handlers

- [x] 1.1 Add `file:delete` IPC handler in `main.js`: call `shell.trashItem(path)`, return `{ ok: true }` on success or `{ ok: false, error: message }` on failure
- [x] 1.2 Add `file:showInFolder` IPC handler in `main.js`: call `shell.showItemInFolder(path)` (fire-and-forget, no return value needed)

## 2. Preload — contextBridge Bindings

- [x] 2.1 Expose `deleteFile(path)` on `window.api` via `contextBridge` (invokes `file:delete`)
- [x] 2.2 Expose `showInFolder(path)` on `window.api` via `contextBridge` (invokes `file:showInFolder`)

## 3. Renderer — File Entry Action Buttons

- [x] 3.1 Add "Delete" and "Show in Folder" buttons to each file entry `<li>` in `renderResults()` in `renderer.js`
- [x] 3.2 Wire "Show in Folder" button click to `window.api.showInFolder(filePath)`
- [x] 3.3 Wire "Delete" button click: show `confirm()` prompt; on confirmation call `window.api.deleteFile(filePath)`

## 4. Renderer — Post-Delete UI Update

- [x] 4.1 On successful delete: remove the file entry `<li>` from its group's `<ul>` in the DOM
- [x] 4.2 Remove the path from the in-memory `groups` array so the summary can recalculate
- [x] 4.3 If the group now has fewer than 2 files, remove the entire group `<div>` from the DOM and from the `groups` array
- [x] 4.4 Recalculate and re-render the results summary (group count, file count, reclaimable space) after each deletion
- [x] 4.5 On delete failure: display an inline error message on the file entry without removing it

## 5. Styling

- [x] 5.1 Add CSS for the action buttons on file entries (small, secondary style; positioned to the right of the file path)
- [x] 5.2 Add CSS for the inline error state on a file entry after a failed delete
