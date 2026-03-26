## Why

When a scan returns many duplicate groups, users have no way to prioritize which duplicates to review first. Sorting by size lets users immediately identify which duplicate groups consume the most disk space so they can reclaim storage efficiently.

## What Changes

- Add a sort control to the results view that orders duplicate groups by total wasted size (largest first by default, toggleable to smallest first)
- The sort applies to the rendered group list; individual files within a group remain in their original order

## Capabilities

### New Capabilities
- `results-sort`: Sort duplicate groups in the results view by wasted size (descending or ascending)

### Modified Capabilities

## Impact

- `src/renderer/renderer.js` — `renderResults()` and sort control event wiring
- `src/renderer/index.html` — sort control UI element
- `src/renderer/style.css` — sort control styling
