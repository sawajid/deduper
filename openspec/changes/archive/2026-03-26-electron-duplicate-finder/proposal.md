## Why

Users accumulate duplicate files across directories over time, wasting disk space and making file management harder. A dedicated desktop tool that scans folders recursively and surfaces exact duplicates — with filtering by file size — gives users clear visibility and control over redundant files on Windows.

## What Changes

- New Electron-based Windows desktop application from scratch
- Recursive folder scanning with configurable entry point selected by the user
- Duplicate detection by file content (hash-based), grouped by duplicate set
- OS-level system files are excluded from scanning automatically
- File size filter to limit scanning scope (min/max size bounds)
- Results view showing duplicate groups with file paths and sizes

## Capabilities

### New Capabilities

- `folder-scan`: Recursively scan a user-selected folder, enumerate files, exclude OS/system files
- `duplicate-detection`: Hash files and group them by identical content to identify duplicates
- `size-filter`: Filter scanned files by configurable minimum and/or maximum file size before duplicate analysis
- `results-view`: Display duplicate groups in the UI with file paths, sizes, and selection controls

### Modified Capabilities

## Impact

- New project — no existing code affected
- Dependencies: Electron, Node.js `crypto` (built-in for hashing), `fs`/`path` (built-in for traversal)
- Windows-targeted build pipeline (electron-builder targeting win32)
