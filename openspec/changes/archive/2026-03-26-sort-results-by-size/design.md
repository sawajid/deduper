## Context

The results view renders duplicate groups as a flat list in scan order. Groups can number in the hundreds for large scans. Users have no way to prioritize which groups to act on — they must scroll to find large duplicates.

## Goals / Non-Goals

**Goals:**
- Sort duplicate groups by wasted size (group size × duplicate count) in the rendered list
- Provide descending (largest first) and ascending (smallest first) toggle
- Default to descending so the most impactful duplicates appear at the top
- Persist sort direction for the session (not across restarts)

**Non-Goals:**
- Sorting by other criteria (file count, name, date)
- Sorting files within a group
- Persisting sort preference across restarts

## Decisions

**Client-side sort, no backend changes**
Sorting is purely a renderer concern. `activeGroups` already holds all group data including `size`. Sorting is applied in `renderResults()` before building the DOM. No IPC or scanner changes needed.

**Sort metric: wasted bytes = size × (files.length − 1)**
This represents actual recoverable space — the size of the redundant copies. Sorting by raw group size would rank a group with 100 small files below a single large-file pair, which is misleading.

**Sort control: a `<select>` dropdown above the results list**
A simple `<select>` with two options ("Largest first" / "Smallest first") is sufficient. No need for a multi-column sort UI.

**Re-sort on control change without re-scanning**
When the user changes sort direction, re-render the group list from the existing `activeGroups` array. This is fast and requires no IPC round-trip.

## Risks / Trade-offs

- [Sort state is lost on new scan] → Acceptable; the control resets naturally when `renderResults()` is called with new data. The default (largest first) is the most useful starting point anyway.
- [Re-rendering all groups on sort change could be slow for very large result sets] → Acceptable for v1; the app is single-window and results rarely exceed a few hundred groups.
