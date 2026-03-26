## Why

Content-based duplicate detection catches files with identical bytes but different names. Users also need to find files that share the same filename across directories — a common signal for accidental copies or version drift — without necessarily having identical content. A toggleable flag keeps this opt-in so it doesn't clutter content-duplicate results.

## What Changes

- New opt-in "detect by name" mode: when enabled, files sharing the same filename (case-insensitive) are grouped as name-duplicates regardless of content
- Name-duplicate results are displayed in a separate section from content-duplicate results
- A toggle/checkbox in the UI controls whether name-based detection runs alongside or instead of content-based detection
- The existing `results-view` capability is updated to accommodate the new result category

## Capabilities

### New Capabilities

- `name-duplicate-detection`: Group files that share the same filename (case-insensitive) across the scanned directory tree, controlled by a user-facing flag

### Modified Capabilities

- `results-view`: Must now render two distinct result sections — content duplicates and name duplicates — when name detection is enabled
