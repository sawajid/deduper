## Why

When a scan returns many duplicate groups, the results list becomes very long and hard to navigate. Users need to scroll past groups they have already reviewed to reach ones they haven't. Making each group collapsible lets users fold away resolved groups and focus on what remains.

## What Changes

- Every duplicate group (content-duplicate and name-duplicate) has a clickable header that toggles its file list open or closed
- Groups start expanded by default
- A collapse/expand indicator (chevron) on the header shows current state
- Collapsed state is visual only — no data is lost; groups can be re-expanded at any time

## Capabilities

### New Capabilities
- `collapsible-groups`: Toggle open/closed state on each duplicate group header via click

### Modified Capabilities

## Impact

- `src/renderer/renderer.js`: `buildFileEntry` is unchanged; group-building code in `renderResults` and the `sortOrder` re-render adds a click listener on each `.group-header`
- `src/renderer/style.css`: `.group-header` gets `cursor: pointer` and a chevron indicator; `.group-files` transition for smooth collapse
- No backend changes
