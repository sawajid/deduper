# Deduper

A Windows desktop app for finding and cleaning up duplicate files.

## Features

- **Content duplicates** — finds files with identical content using SHA-256 hashing
- **Name duplicates** — finds files sharing the same filename across different folders
- **Size filter** — limit scans to files within a min/max size range
- **Sort results** — sort duplicate groups by wasted space (largest or smallest first)
- **Collapsible groups** — click any group header to collapse/expand its file list
- **Per-file actions** — Show in Folder, Ignore file, Ignore folder, Delete (to Recycle Bin)
- **Ignore lists** — persistently exclude file extensions, specific files, or entire folders from all future scans
- **`.gitignore`-style exclusions** — respects `.gitignore`, `.npmignore`, and similar ignore files found during traversal
- **Scan history** — save scans and browse past results
- **Cross-drive comparison** — compare two or more saved scans to find duplicates across different locations
- **Dark theme**

## Requirements

- Windows
- Node.js 20+

## Development

```bash
npm install
npm start
```

## Build installer

```bash
npm run dist
```

Output goes to `dist/`.
