## Context

Brand new Electron application targeting Windows. No existing codebase. The app needs to scan large directory trees efficiently, detect duplicate files by content, respect OS file exclusions, and expose a size filter — all within a desktop GUI.

## Goals / Non-Goals

**Goals:**
- Single-window Electron app (main + renderer process)
- Recursive file traversal starting from a user-selected folder
- Content-based duplicate detection using SHA-256 hashing
- Exclude OS/system files and directories (e.g., `$RECYCLE.BIN`, `System Volume Information`, `pagefile.sys`, hidden system dirs)
- Min/max file size filter applied before hashing to avoid processing unwanted files
- Display results grouped by duplicate set, showing each file's path and size
- Windows-only packaging via electron-builder

**Non-Goals:**
- File deletion or moving (read-only scanner in v1)
- Cloud storage scanning
- macOS / Linux support
- Real-time folder watching
- Network/UNC path scanning

## Decisions

**1. Hash algorithm: SHA-256 via Node.js built-in `crypto`**
SHA-256 provides collision resistance sufficient for duplicate detection without external dependencies. MD5 would be faster but has known collision vulnerabilities. We use streaming reads (`fs.createReadStream`) to avoid loading entire files into memory.

**2. Two-pass hashing: size bucketing first, then hash**
Files are first grouped by byte size. Only files that share a size with at least one other file are hashed. This avoids hashing unique-size files (the majority in most trees), dramatically reducing I/O.

**3. Electron architecture: main process owns all file I/O, renderer is display-only**
File scanning runs entirely in the main process (Node.js environment). The renderer communicates via `ipcRenderer`/`ipcMain`. This keeps the renderer responsive and avoids exposing Node APIs to the renderer context (security best practice with `contextIsolation: true`).

**4. Progress streaming via IPC events**
Scanning large trees can take time. The main process emits incremental progress events (`scan:progress`) over IPC so the renderer can show a live file count / progress indicator without blocking.

**5. OS file exclusion via blocklist**
A static blocklist of known Windows system paths and filename patterns is applied during traversal (skip entire directories like `System Volume Information`, `$RECYCLE.BIN`, `Windows`; skip files matching system file patterns). Hidden files (attributes checked via `fs.stat` / `FILE_ATTRIBUTE_HIDDEN` on Windows) are also excluded.

**6. UI framework: vanilla HTML/CSS/JS in renderer**
Keeping the renderer dependency-free avoids bundler complexity for v1. A simple table/list layout is sufficient for the results view.

## Risks / Trade-offs

- **Very large trees (100k+ files)**: Holding all file metadata in memory before grouping could spike RAM. → Mitigation: Stream traversal results into a Map keyed by size; discard single-entry size buckets early.
- **Slow hashing on large files**: Hashing a 10GB file blocks the scan pipeline. → Mitigation: Use async streaming; consider a configurable max-file-size cap to skip very large files from hashing.
- **False negatives from OS exclusion blocklist**: Hardcoded blocklist may miss obscure system files or future Windows paths. → Mitigation: Log skipped paths to a debug log; allow power users to inspect skips.
- **Electron security**: `nodeIntegration: false`, `contextIsolation: true`, and a `contextBridge` preload are mandatory to avoid RCE via renderer.
