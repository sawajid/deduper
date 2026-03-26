## Context

Electron-builder on Windows requires either a `.ico` file (preferred) or a `.png` (auto-converted). The BrowserWindow `icon` option accepts a path to a `.png` or `.ico` and controls the taskbar/title bar icon at runtime. The icon assets need to ship with the app, so they must be inside the `files` glob in `package.json` (`src/**/*` currently — assets will live at `assets/` and need to be added to the glob).

## Goals / Non-Goals

**Goals:**
- A single source of truth (SVG) that generates all raster targets
- Icon renders clearly at 16×16 (taskbar small) through 256×256 (installer)
- Fully automated via an npm script (`npm run build:icon`)

**Non-Goals:**
- macOS `.icns` (Windows-only app)
- Animated or adaptive icons
- Design tooling (Figma, Illustrator) — SVG is hand-authored inline

## Decisions

**1. SVG → PNG via `sharp`**

`sharp` is a fast, zero-native-dependency (pre-built binaries) Node image library. It renders SVG to PNG at arbitrary resolution. Alternative: `canvas` (requires node-gyp native build, fragile on Windows). `sharp` wins on reliability.

**2. PNG → ICO via `png-to-ico`**

`png-to-ico` takes an array of PNG Buffers at different sizes and writes a valid multi-resolution `.ico`. It is pure JS with no native deps. Alternative: `electron-icon-builder` (heavier, also does macOS). Overkill for Windows-only.

**3. Icon concept: two overlapping page shapes, rear one faded, front one has a bold × badge**

- Reads as "duplicate files, one removed" — immediately legible at 32×32
- Flat design, two colors (teal + dark) — stays crisp at small sizes
- No gradients or shadows that become mud at 16×16

**4. Assets directory outside `src/`**

`assets/` at project root keeps non-code resources separate. `package.json` `files` array updated to include `assets/icon.*` so electron-builder packages them.

**5. `scripts/build-icon.js` committed, run once**

The script is committed so any developer can regenerate assets. The generated PNG/ICO are also committed so the build pipeline does not require running the script on every `npm run dist`.

## Risks / Trade-offs

- [`sharp` pre-built binary for the current Node/OS may not exist] → `sharp` provides pre-built binaries for all common Node LTS + Windows x64 combinations; fallback is `npm install --build-from-source`
- [ICO quality at 16×16] → Keep the design simple; test visually after generation

## Migration Plan

1. `npm install --save-dev sharp png-to-ico`
2. Author `assets/icon.svg`
3. `node scripts/build-icon.js` → generates `assets/icon.png` and `assets/icon.ico`
4. Update `package.json` build config and `src/main.js`
5. `npm run dist` to verify icon appears in installer and exe
