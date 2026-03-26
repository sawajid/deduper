## Why

The app already has a dark tab bar but light content areas, creating a jarring contrast. A consistent dark theme is more comfortable for extended use, matches the aesthetic of most developer tools, and aligns with what users expect from a modern Windows utility.

## What Changes

- Restyle all content areas to a dark palette — dark backgrounds, muted borders, light text
- Dark theme is the default; no toggle is required
- All panels covered: scan, progress, results, history, compare, settings, path-error banner

## Capabilities

### New Capabilities
- `dark-theme`: CSS custom-property-based dark colour scheme applied to all UI surfaces

### Modified Capabilities

## Impact

- `src/renderer/style.css`: All hardcoded light colours replaced with CSS custom properties; `:root` defines dark-theme values
- No JS changes required
- No new dependencies
