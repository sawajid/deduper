## Why

The default Electron application menu (File | Edit | View | Window | Help) is irrelevant for a single-purpose desktop utility and clutters the UI. Additionally, name-duplicate groups currently show file paths only — users have no way to act on them (delete or reveal in Explorer), making them read-only results.

## What Changes

- Remove the default Electron menu bar entirely
- Add "Delete" and "Show in Folder" actions to each file entry in name-duplicate groups (mirroring what content-duplicate groups already have)

## Capabilities

### New Capabilities
- `name-dupe-file-actions`: Delete and Show-in-Folder buttons on each file in name-duplicate result groups

### Modified Capabilities
- `electron-menu`: Remove the default application menu bar

## Impact

- `src/main.js`: suppress default menu via `Menu.setApplicationMenu(null)`
- `src/renderer/renderer.js`: name-dupe group rendering — replace plain `<li>` with `buildFileEntry`-style entries (reuse or refactor `buildFileEntry` to support size-optional mode)
- `src/renderer/style.css`: no new styles needed (reuses existing `.btn-action`, `.btn-delete`)
