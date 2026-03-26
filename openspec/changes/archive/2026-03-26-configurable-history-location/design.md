## Context

The `scan-history` change stores NDJSON scan files and `index.json` under a fixed path in Electron's `userData` directory. This change decouples the storage root from that hardcoded location by introducing an app-wide settings layer. The settings layer is minimal for now (one key: `historyPath`) but designed to hold additional preferences in future.

## Goals / Non-Goals

**Goals:**
- Persist app preferences to a `settings.json` file in `app.getPath('userData')` (this is always app-controlled, separate from the history data itself)
- Expose a Settings panel in the UI with a folder picker for the history storage location
- Make `historyStore.js` read the active path from settings at runtime rather than having it hardcoded
- Default to `app.getPath('userData')/scan-history` when no preference has been saved
- Detect inaccessible configured paths on startup and surface an actionable error

**Non-Goals:**
- Migrating existing history data when the user changes the path (user is responsible for moving files manually in v1)
- Supporting multiple simultaneous history locations
- Syncing settings across machines

## Decisions

**1. Settings stored in `settings.json` in `app.getPath('userData')` — always, regardless of history path**
`userData` is the correct place for application configuration on all platforms. The history *data* may move, but the pointer to it stays in `userData`. This avoids a chicken-and-egg problem (needing to read settings before knowing where settings are).

**2. `settings.json` schema: flat key-value JSON object**
```json
{ "historyPath": "D:/my-scan-history" }
```
Simple, human-readable, easy to inspect or manually edit. No schema versioning needed for v1.

**3. `historyStore.js` reads `historyPath` from settings on every operation — no in-process caching**
The user could change the path in Settings while the app is open. Reading it fresh per-call ensures the store always uses the current configured location without requiring an app restart.

**Alternative considered**: Restart-required setting with a cached value at startup. Rejected — unnecessary friction; re-reading a single JSON key is negligible overhead.

**4. Settings are managed by a dedicated `settingsStore.js` module in the main process**
A thin module with `get(key)` / `set(key, value)` wrapping `settings.json` read/write. Exposed to the renderer via two IPC handlers: `settings:get` and `settings:set`. This isolates settings I/O from history I/O and keeps the pattern extensible.

**5. Inaccessible path check on app startup and before each history write**
On startup, if `historyPath` is configured but the directory does not exist or is not writable, emit a `settings:pathError` IPC event so the renderer can show a persistent banner prompting the user to open Settings and reconfigure.

**6. No automatic data migration when path changes**
Moving potentially gigabytes of history data silently in the background is risky. A v1 approach: when the user changes the path, display an informational message explaining that existing history at the old location is not moved, and how to do so manually.

## Risks / Trade-offs

- **User sets path to a read-only or network location that becomes unavailable**: History saves will fail silently if not checked. → Mitigation: validate path is writable before confirming the setting; show error if a save fails at runtime.
- **User manually edits `settings.json` to an invalid path**: App startup check catches this and prompts reconfiguration. → Covered by startup validation.
- **No migration in v1 means history is effectively split if user changes path**: → Accepted trade-off; document clearly in the UI message when path changes.
