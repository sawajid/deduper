## Context

Electron apps get a default OS menu bar automatically. For Deduper — a focused, single-screen utility — this menu is unused noise. Separately, name-duplicate results are currently rendered as static `<li>` elements with no interactive controls, while content-duplicate results use a rich `buildFileEntry()` function that provides Delete and Show-in-Folder actions.

## Goals / Non-Goals

**Goals:**
- Suppress the Electron menu bar on all platforms
- Render name-duplicate file entries with the same interactive controls as content-duplicate entries

**Non-Goals:**
- Custom menu construction (no File > Quit, View > Zoom, etc.)
- Keyboard shortcuts via menu accelerators
- Modifying how name-dupe groups are detected or stored

## Decisions

**1. Menu removal — `Menu.setApplicationMenu(null)`**

Called once in `app.whenReady()`. This is the canonical Electron API for suppressing the default menu. Setting it to `null` removes the menu bar entirely rather than hiding it, so there is no layout shift or stray keybinding from menu items.

Alternative considered: `mainWindow.removeMenu()` — works only for a single window instance; `setApplicationMenu(null)` is process-wide and more robust.

**2. Name-dupe entries — reuse `buildFileEntry` with a `showSize` flag**

`buildFileEntry(filePath, group, groupDiv)` currently requires a `group` with a `.size` field and always renders a size badge. Name-dupe groups have a `size` per file (not per group), so the simplest path is to add an optional `sizeOverride` parameter: `buildFileEntry(filePath, group, groupDiv, sizeOverride)`. When provided, `sizeOverride` is used for display instead of `group.size`.

For name-dupe rendering, each file's individual size (`f.size`) is passed as `sizeOverride`. The same delete and show-in-folder buttons appear. The delete button removes the file and, if fewer than 2 remain, collapses the group — same logic as content dupes.

Alternative considered: a separate `buildNameDupeEntry()` function — duplicates logic, harder to keep in sync.

## Risks / Trade-offs

- [Delete in name-dupe groups mutates `activeNameGroups`] → Mirror the same post-delete group-collapse logic already used for `activeGroups`; keep the reference pattern consistent.
- [Removing the menu removes default Edit shortcuts (Ctrl+C, Ctrl+A in text inputs)] → Acceptable trade-off for a read-only results UI; inputs are folder path (readonly) and size filters only.

## Migration Plan

No data migration. Changes are UI-only. Existing scans, history files, and settings are unaffected.
