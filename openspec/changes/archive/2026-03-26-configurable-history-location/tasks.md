## 1. Settings Store — Data Layer

- [x] 1.1 Create `settingsStore.js` in the main process: read/write `settings.json` at `app.getPath('userData')/settings.json`
- [x] 1.2 Implement `getSetting(key, defaultValue)`: return stored value or `defaultValue` if key is absent
- [x] 1.3 Implement `setSetting(key, value)`: write updated value to `settings.json`
- [x] 1.4 Implement `getHistoryPath()`: return `getSetting('historyPath', path.join(app.getPath('userData'), 'scan-history'))`

## 2. IPC Wiring — Settings

- [x] 2.1 Expose `settings:get` and `settings:set` IPC handlers in the main process
- [x] 2.2 Add corresponding `contextBridge` bindings in the preload script

## 3. History Store — Use Configured Path

- [x] 3.1 Replace the hardcoded `userData` path in `historyStore.js` with a call to `settingsStore.getHistoryPath()` on every read/write operation
- [x] 3.2 Ensure the history directory is created (`fs.mkdirSync` with `recursive: true`) at the configured path before any write if it does not yet exist

## 4. Path Validation

- [x] 4.1 Implement `validateHistoryPath(dirPath)` in the main process: check directory exists (or can be created) and is writable; return `{ valid: boolean, error?: string }`
- [x] 4.2 Call `validateHistoryPath` before saving a new path via `settings:set`; return the validation result to the renderer and do not persist if invalid
- [x] 4.3 On app startup, call `validateHistoryPath(getHistoryPath())` and emit a `settings:pathError` IPC event to the renderer if validation fails

## 5. Settings UI Panel

- [x] 5.1 Add a "Settings" tab/panel to the main window navigation
- [x] 5.2 Render the current history path in a read-only text field with a "Browse" button alongside it
- [x] 5.3 Wire "Browse" to `dialog.showOpenDialog` (directory picker) via IPC; on selection call `settings:set` with the chosen path
- [x] 5.4 Display validation error message in the Settings panel if the selected path fails validation
- [x] 5.5 Display informational message when path changes successfully: explain existing history at the old location is not moved

## 6. Startup Warning Banner

- [x] 6.1 Listen for `settings:pathError` event in the renderer and display a persistent warning banner
- [x] 6.2 Banner SHALL include a link/button that navigates the user directly to the Settings panel
- [x] 6.3 Dismiss the banner automatically if the user saves a valid path via Settings
