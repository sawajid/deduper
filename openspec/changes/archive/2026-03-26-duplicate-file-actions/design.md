## Context

The results view currently renders duplicate groups with file paths and sizes as read-only entries. This change adds per-file action buttons and the IPC handlers behind them. Both actions (delete and show-in-folder) require Node.js APIs that must live in the main process, with results communicated back to the renderer.

## Goals / Non-Goals

**Goals:**
- Delete a file to the Windows Recycle Bin (not permanent deletion) via the `shell` module
- Open Windows Explorer with the file highlighted via `shell.showItemInFolder`
- Remove deleted file entries from the live results view; collapse groups that drop below 2 files
- Recalculate and re-render the results summary after each deletion

**Non-Goals:**
- Permanent (bypass Recycle Bin) deletion
- Bulk / select-all deletion in this change
- Undo within the app (Recycle Bin provides recovery)
- Cross-platform support (Windows-only; `shell.showItemInFolder` is cross-platform but layout is Windows-first)

## Decisions

**1. Use Electron's `shell.trashItem` for deletion**
`shell.trashItem(path)` moves the file to the OS Recycle Bin asynchronously. It is the only Electron-native way to do recoverable deletion without an external dependency. Available since Electron 11.

**Alternative considered**: `fs.unlink` (permanent). Rejected — permanently deleting files without user awareness of recoverability is unsafe UX.

**2. Use `shell.showItemInFolder` for folder navigation**
This opens the platform's file manager with the item highlighted. On Windows this opens Explorer with the file selected. It is synchronous and requires no IPC response.

**3. Both shell actions are invoked via IPC from the renderer**
`shell` is a main-process module. The renderer calls `file:delete` (async, returns `{ ok, error }`) and `file:showInFolder` (fire-and-forget) via `contextBridge`-exposed methods.

**4. Confirmation before deletion is a renderer-side `confirm()` dialog**
A native `window.confirm()` call is sufficient for v1 — it blocks the renderer, is immediate, and requires no extra IPC round-trip. No custom modal needed.

**Alternative considered**: Custom HTML confirmation modal. Deferred — adds complexity for no functional benefit in v1.

**5. After a successful deletion, the renderer updates the in-memory results array directly**
The renderer holds the current `groups` array. On successful delete of a file path:
- Remove the path from its group's `files` array
- If the group now has fewer than 2 files, remove the entire group
- Re-render the affected group (or remove it) and recalculate the summary

No round-trip to re-run the scan is needed.

## Risks / Trade-offs

- **File already deleted between scan and delete action**: `shell.trashItem` will reject with an error. → Mitigation: surface the error message in the UI; remove the stale entry from results.
- **File locked by another process**: `shell.trashItem` will fail. → Same mitigation as above.
- **`confirm()` is blocking**: Freezes the renderer thread briefly. Acceptable for a single-action confirmation dialog; not a concern at this scale.
