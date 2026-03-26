## Why

Users often discover that a duplicate result comes from a folder they never want scanned (a backup copy, a vendor directory, an archive location). The existing "Ignore type" and upcoming "Ignore file" options act on extensions and individual paths — neither lets a user say "never scan anything inside this folder again." An "Ignore folder" button on each result entry fills this gap.

## What Changes

- Add a persistent "Ignored Folders" list storing absolute folder paths
- Add an "Ignore folder" button on each file entry in results — the folder is the immediate parent directory of that file (`path.dirname`)
- During traversal, any directory that is at or under an ignored folder is skipped entirely (recursive exclusion)
- Settings panel gets an "Ignored Folders" section to review and remove entries
- All files whose path falls under an ignored folder are removed from the current results when the button is clicked

## Capabilities

### New Capabilities
- `ignored-folders`: Persistent folder ignore list — storage, IPC, scanner enforcement (directory-level skip), results UI, and settings management

### Modified Capabilities

## Impact

- `src/settingsStore.js`: Add `getIgnoredFolders()`, `addIgnoredFolder(dirPath)`, `removeIgnoredFolder(dirPath)`
- `src/main.js`: Add IPC handlers `ignore-folder:list`, `ignore-folder:add`, `ignore-folder:remove`; pass `ignoredFolders` array to scanner
- `src/preload.js`: Expose `ignoreFolderList`, `ignoreFolderAdd`, `ignoreFolderRemove`
- `src/scanner.js`: In `traverse()`, before recursing into a directory, check if it is at or under any ignored folder
- `src/renderer/renderer.js`: "Ignore folder" button in `buildFileEntry`; `removeIgnoredFolderFromResults(folderPath)`; settings load/render
- `src/renderer/index.html`: `#ignored-folders-list` section in settings panel
- `src/renderer/style.css`: No new styles needed
