## Context

The existing ignore-type feature stores extensions in `settings.json` under `ignoredExtensions: [".log", ".tmp"]` and enforces them during traversal via a `Set`. The ignored-files feature follows the identical pattern, adding a parallel `ignoredFiles: ["C:\\path\\to\\file.txt"]` key. All infrastructure (IPC, settingsStore, scanner Set check) is already proven by the extension feature.

## Goals / Non-Goals

**Goals:**
- Persistent per-file path exclusions enforced at scan time
- "Ignore file" button per file entry in results (content and name-dupe groups)
- Settings panel section to review and remove ignored files
- Immediate removal of the ignored file from current results when button is clicked

**Non-Goals:**
- Glob or wildcard file patterns (paths only)
- Directory-level ignores (covered by existing dotignore / BLOCKED_DIRS)
- Cross-session undo (removing from the settings panel is the undo)

## Decisions

**1. Storage key `ignoredFiles` in `settings.json` — array of absolute path strings**

Mirrors `ignoredExtensions`. Absolute paths are unambiguous and match the `f.path` values produced by the scanner. No normalisation needed beyond storing as-is (scanner produces consistent absolute paths on Windows).

**2. Scanner enforces via a `Set` passed from `main.js`**

`main.js` already builds `new Set(settingsStore.getIgnoredExtensions())` before calling `scanner.scan()`. Add a parallel `ignoredFiles` Set. In `scanner.js` `traverse()`, add a single check: `if (ignoredFiles && ignoredFiles.has(fullPath)) continue;`

**3. `scan()` signature extended: `{ minBytes, maxBytes, ignoredExts, ignoredFiles, findNameDuplicates }`**

Backwards-compatible — `ignoredFiles` defaults to empty Set if not passed.

**4. "Ignore file" button position: between "Ignore type" and "Delete"**

Natural left-to-right order: Show → Ignore type → Ignore file → Delete. Both ignore actions are grouped before the destructive action.

**5. `removeIgnoredFileFromResults(filePath)` removes the single entry**

Unlike `removeIgnoredExtFromResults` which filters by extension across all groups, the file version only removes one specific `li[data-path="..."]` entry and collapses its group if fewer than 2 files remain.

## Risks / Trade-offs

- [Paths are case-sensitive on the Set] → Windows paths are case-insensitive; normalise to lowercase when storing and comparing. Both `addIgnoredFile` and the scanner check should normalise.
- [Settings panel with many ignored files] → No pagination needed for a personal utility; a simple scrollable list suffices.
