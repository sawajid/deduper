## Context

The app currently has a `settingsStore.js` (from the `configurable-history-location` change) that reads/writes a `settings.json` file. The scanner has a static blocklist for OS and compiled-file extensions. This change adds a user-managed dynamic extension blocklist layer that sits alongside the static one and is read at scan time from settings.

## Goals / Non-Goals

**Goals:**
- Store `ignoredExtensions` as an array of lowercase dot-prefixed strings in `settings.json` (e.g. `[".tmp", ".log"]`)
- Read `ignoredExtensions` in the scanner's file-exclusion check at traversal time
- Expose `ignore:add(ext)`, `ignore:remove(ext)`, `ignore:list()` IPC handlers (thin wrappers over `settingsStore`)
- Add "Ignore type" button to each file entry in the results view
- Render an "Ignored Types" section in the Settings panel with the current list and per-entry remove buttons

**Non-Goals:**
- Ignoring by full filename, glob pattern, or path prefix (extensions only)
- Per-scan ignore overrides (global list always applies)
- Undo/redo for ignore actions

## Decisions

**1. Store `ignoredExtensions` in `settings.json` alongside `historyPath`**
One settings file, one read/write path. `settingsStore.get/set` already abstracts the JSON I/O. Adding a new key requires no structural change.

**2. Normalize extensions to lowercase with leading dot at write time**
`".TMP"` → `".tmp"`, `"tmp"` → `".tmp"`. Normalization happens once in the `ignore:add` handler so the scanner can do a simple `Set.has()` lookup.

**3. Scanner receives the ignore set as a parameter, not via a module-level import**
The scanner is a pure-ish module. Passing the ignore set as part of the scan options (`{ minBytes, maxBytes, ignoredExts: Set }`) keeps it testable and avoids coupling it to `settingsStore` at module load time.

**4. `ignore:add` is idempotent — adding an already-ignored extension is a no-op**
Prevents duplicates in the list without needing a find-and-deduplicate pass on the renderer side.

**5. "Ignore type" button in results view triggers add + immediately hides all entries of that type**
After adding to the ignore list, the renderer filters out all file entries in the current results that match the newly ignored extension — no re-scan needed. Groups that drop below 2 files are collapsed as usual.

## Risks / Trade-offs

- **User accidentally ignores a common extension (e.g. `.pdf`)**: All future scans skip that type. → Mitigation: The Settings "Ignored Types" view lets them remove it at any time.
- **Settings file corruption removes the ignore list**: `settingsStore` already falls back to defaults on read failure. Ignored extensions default to `[]`. → Accepted; list is easily rebuilt by the user.
- **Ignored extension applied mid-results after "Ignore type" click**: The renderer removes matching entries immediately, which may feel abrupt. → Accepted UX tradeoff; the behaviour is predictable and reversible via Settings.
