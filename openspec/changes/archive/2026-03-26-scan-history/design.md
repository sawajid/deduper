## Context

Currently each scan is ephemeral — results are shown in the UI and discarded when the user starts a new scan or closes the app. This change adds a persistence layer so that scan results (one record per file: path, SHA-256 hash, size, scan root, timestamp) can be saved, retrieved, and cross-referenced across sessions and drives.

## Goals / Non-Goals

**Goals:**
- Persist scan results to a local JSON file database on disk (Electron `app.getPath('userData')`)
- List past scans in a history view with root path, scan date, and file count
- Allow deletion of individual past scans
- Cross-drive comparison: select two or more saved scans, compute hash intersection, show files present in multiple roots
- "Save to history" action on the current results view

**Non-Goals:**
- Cloud sync or remote sharing of scan history
- Automatic background rescanning to keep history fresh
- Merging or deduplicating history entries from the same path scanned multiple times
- Exporting history to CSV/JSON in this change

## Decisions

**1. Storage format: newline-delimited JSON (NDJSON) per scan, index file for metadata**
Each saved scan is stored as a separate `.ndjson` file (one JSON object per line = one file record). A single `index.json` holds scan metadata (id, root, timestamp, file count). This avoids loading all history into memory to show the history list, and allows large scans to be streamed in during comparison.

**Alternative considered**: SQLite via `better-sqlite3`. More powerful but adds a native module dependency that complicates Electron packaging. NDJSON is zero-dependency and sufficient for the read patterns needed.

**Alternative considered**: Single large JSON array. Rejected — loading a 500k-file scan into memory to render a list entry is wasteful.

**2. Scan ID is a UUID (timestamp-based v7 or crypto random)**
UUIDs are used as filenames (`<uuid>.ndjson`) to avoid collisions and path-encoding issues from using the scan root as a key.

**3. Cross-drive comparison is hash-set intersection in memory**
To compare N scans: load each scan's hash→paths mapping into a Map, then intersect the key sets. For large scans this can be memory-intensive, but is bounded by the number of unique hashes, not total file count. Streams are used to build each Map from NDJSON without holding all records at once.

**Alternative considered**: Pre-built inverted index (hash → list of scan IDs). More complex to maintain on save/delete. Deferred — the in-memory intersection is fast enough for the expected scale (tens of thousands of files).

**4. History view is a separate UI panel, not a modal**
A dedicated "History" tab/panel in the main window keeps the flow clear: Live Scan | History | Compare. Navigation between panels is via IPC-driven tab switching in the renderer.

**5. "Save to history" is explicit — not automatic after every scan**
Users may run exploratory scans they don't want to retain. An explicit save button in the results view keeps storage clean.

## Risks / Trade-offs

- **Large scan history on disk**: Each scan of a 100k-file drive produces ~10–20 MB of NDJSON. After many scans this accumulates. → Mitigation: Show per-scan disk usage in the history list; allow deletion.
- **Hash collision across drives (SHA-256)**: Astronomically unlikely, but a collision would incorrectly flag non-duplicate files. → Accepted; SHA-256 collision probability is negligible.
- **Stale history after files move/delete**: A saved scan reflects state at scan time. Cross-drive matches may reference paths that no longer exist. → Mitigation: Show scan timestamp prominently; display a warning that paths reflect historical state.
- **Concurrent access to NDJSON files**: Not a concern — Electron is single-user, and history writes happen sequentially on the main process.
