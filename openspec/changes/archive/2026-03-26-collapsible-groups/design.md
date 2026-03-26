## Context

Each duplicate group is a `<div class="group">` containing a `<div class="group-header">` and a `<ul class="group-files">`. Groups are built in three places in `renderer.js`:
1. `renderResults()` — initial content-duplicate rendering
2. The `sortOrder` change handler — re-renders content-duplicate groups after sort
3. `renderResults()` — name-duplicate group rendering

All three call `div.appendChild(ul)` after building the `ul`. The collapse logic attaches to the header after the group is fully built.

## Goals / Non-Goals

**Goals:**
- Click on group header toggles the file list hidden/visible
- Chevron icon rotates to indicate state (▶ collapsed, ▼ expanded)
- Groups start expanded
- Works for both content-dupe and name-dupe groups

**Non-Goals:**
- Persist collapse state across page reloads or new scans
- Collapse-all / expand-all buttons (kept simple)
- Animated height transition (CSS `max-height` animation adds complexity for no functional benefit)

## Decisions

**1. Pure CSS class toggle — `.group.collapsed .group-files { display: none }`**

Adding/removing a `collapsed` class on the `.group` div is the simplest approach. No inline style manipulation needed. The CSS rule hides the `ul` when the parent has `.collapsed`.

**2. Chevron via CSS `::before` pseudo-element on `.group-header`**

Add a `::before` content of `▼` on `.group-header`, and `▶` when `.group.collapsed .group-header::before`. No extra HTML elements. No SVG dependency.

**3. Extract `attachCollapse(groupDiv)` helper**

A single small function adds the click listener to a group's header. Called from all three group-building sites (initial render, sort re-render, name-dupe render). Keeps the change DRY.

**4. `cursor: pointer` on `.group-header`**

Signals interactivity. The header already has a background colour that distinguishes it; pointer cursor is the only additional affordance needed.

## Risks / Trade-offs

- [User collapses a group then deletes/ignores a file from it] → The in-memory group is still updated correctly — the click handlers on action buttons continue to work regardless of visual state. The group collapses/expands independently of its data.
