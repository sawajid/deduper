## Why

The `scan-history` change hardcodes history storage to `app.getPath('userData')`, which is a hidden system folder users cannot easily access or back up. Users need to choose where history is stored — for example, on a secondary drive, a shared network path, or alongside their project files — so they control the data and can manage it directly.

## What Changes

- A Settings view is introduced where the user can configure the history storage location via a folder picker
- The chosen path is persisted in app preferences and used as the root for all history read/write operations
- On first launch (or when no location is set), the app defaults to `app.getPath('userData')/scan-history` and prompts the user to optionally change it
- If the configured location becomes inaccessible (drive removed, path deleted), the app shows a clear error and prompts the user to reconfigure
- The `scan-history-store` capability's persistence requirement is modified: storage location is now user-defined, not fixed

## Capabilities

### New Capabilities

- `app-settings`: Store and retrieve persistent application preferences (initially: history storage path); provide a Settings UI panel for the user to configure them

### Modified Capabilities

- `scan-history-store`: History persistence location is now read from app settings rather than hardcoded to `app.getPath('userData')`
