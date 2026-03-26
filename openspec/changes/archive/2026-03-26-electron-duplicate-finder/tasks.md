## 1. Project Setup

- [x] 1.1 Initialize npm project and install Electron, electron-builder dependencies
- [x] 1.2 Create main process entry point (`main.js`) with basic BrowserWindow configuration (contextIsolation, nodeIntegration disabled)
- [x] 1.3 Create preload script with contextBridge exposing IPC channels to renderer
- [x] 1.4 Create renderer HTML/CSS skeleton (folder picker, size filter inputs, scan button, results area)
- [x] 1.5 Configure electron-builder for Windows (win32, NSIS installer target)

## 2. Folder Scan

- [x] 2.1 Implement OS/system file blocklist (directories: `System Volume Information`, `$RECYCLE.BIN`, `Windows`, `Program Files`, `Program Files (x86)`; hidden+system attribute check)
- [x] 2.2 Implement recursive directory traversal using `fs.promises` with the blocklist applied at each directory entry
- [x] 2.3 Emit `scan:progress` IPC events with current file count during traversal
- [x] 2.4 Wire up cancellation flag so the renderer's "Cancel" button stops traversal mid-scan
- [x] 2.5 Expose `dialog.showOpenDialog` via IPC for the renderer's folder picker button

## 3. Size Filter

- [x] 3.1 Implement size unit parser (bytes, KB, MB, GB → bytes)
- [x] 3.2 Implement validation: reject negative values, reject min > max
- [x] 3.3 Apply size filter to enumerated files before they enter the hashing pipeline
- [x] 3.4 Wire size filter inputs in the renderer to IPC scan invocation payload

## 4. Duplicate Detection

- [x] 4.1 Implement size-bucketing pass: group files by byte size, discard buckets with only one file
- [x] 4.2 Implement SHA-256 streaming hash function using `crypto.createHash` + `fs.createReadStream`
- [x] 4.3 Hash all files in multi-file size buckets and group by hash value
- [x] 4.4 Discard hash groups with only one file (unique content despite shared size)
- [x] 4.5 Return structured duplicate groups `{ hash, size, files: [path, ...] }` to renderer via IPC

## 5. Results View

- [x] 5.1 Render duplicate groups in the UI: group header with hash snippet, file count, reclaimable space
- [x] 5.2 Render each file entry within a group with full path and human-readable size
- [x] 5.3 Display results summary (total groups, total duplicate files, total reclaimable space)
- [x] 5.4 Show "No duplicates found" message when result set is empty
- [x] 5.5 Implement "New Scan" / clear button that resets UI back to folder selection state

## 6. Polish & Build

- [x] 6.1 Show scan progress indicator (file count, spinner) in the renderer during active scan
- [x] 6.2 Handle and surface errors (permission denied, path not found) gracefully in the UI
- [x] 6.3 Verify electron-builder produces a working Windows installer
