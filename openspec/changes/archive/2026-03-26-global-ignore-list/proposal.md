## Why

Users repeatedly see the same unwanted file types (e.g., `.tmp`, `.log`, `.bak`) in duplicate results and have to manually skip them every scan. A persistent global ignore list lets users banish specific extensions once from the results view and never see them again, with a dedicated Settings view to review and manage those rules.

## What Changes

- Each file entry in the results view gains an "Ignore type" action button that adds the file's extension to the global ignore list
- The global ignore list is persisted to `settings.json` (alongside other app preferences) and applied during traversal — files matching ignored extensions are excluded from scanning
- A new "Ignored Types" section in the Settings panel shows all currently ignored extensions and allows individual removal
- The `app-settings` capability is extended: it now manages a `ignoredExtensions` list in addition to the history path
- The `folder-scan` capability's exclusion requirement is extended to apply the global ignore list at traversal time

## Capabilities

### New Capabilities

- `global-ignore-list`: Persist a user-managed list of ignored file extensions; apply it during traversal; expose add/remove/list operations via IPC

### Modified Capabilities

- `app-settings`: Must now store and retrieve `ignoredExtensions` (array of lowercase dot-prefixed extensions, e.g. `[".tmp", ".log"]`) alongside other settings
- `folder-scan`: File exclusion must apply the global ignore list extension filter during traversal
- `results-view`: Each file entry must include an "Ignore type" action button that adds the file's extension to the global ignore list
