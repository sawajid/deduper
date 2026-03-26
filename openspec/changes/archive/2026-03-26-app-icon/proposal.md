## Why

Deduper currently ships with the default Electron icon, which makes it indistinguishable from other Electron apps in the taskbar, Alt+Tab switcher, and installer. A custom icon establishes identity and makes the app feel finished.

## What Changes

- Create a custom application icon representing the deduplication concept (two overlapping documents, one eliminated)
- Generate required asset sizes: 256×256 PNG and ICO (multi-size: 16, 32, 48, 64, 128, 256)
- Wire the icon into electron-builder (installer + exe) and the BrowserWindow (taskbar/title bar)

## Capabilities

### New Capabilities
- `app-icon`: Custom icon asset pipeline — SVG source → PNG → ICO, referenced in build config and main window

### Modified Capabilities

## Impact

- `assets/icon.svg`: New source file (vector, hand-authored)
- `assets/icon.png`: Generated 256×256 PNG
- `assets/icon.ico`: Generated multi-resolution ICO for Windows
- `scripts/build-icon.js`: Node script that renders SVG → PNG → ICO
- `package.json`: `build.win.icon` and `build.icon` set to `assets/icon.ico`; new `build:icon` npm script
- `src/main.js`: `BrowserWindow` gets `icon` option pointing to `assets/icon.png`
- Dev dependencies: `sharp`, `png-to-ico`
