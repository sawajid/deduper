## 1. CSS — Collapsed State and Chevron

- [x] 1.1 Add `cursor: pointer; user-select: none;` to `.group-header` in `style.css`
- [x] 1.2 Add `.group-header::before { content: '▼'; margin-right: 8px; font-size: 11px; }` to show expanded chevron
- [x] 1.3 Add `.group.collapsed .group-header::before { content: '▶'; }` for collapsed state
- [x] 1.4 Add `.group.collapsed .group-files { display: none; }` to hide file list when collapsed

## 2. renderer.js — attachCollapse Helper

- [x] 2.1 Add `function attachCollapse(groupDiv)` that adds a `click` listener to `groupDiv.querySelector('.group-header')` which toggles the `collapsed` class on `groupDiv`

## 3. renderer.js — Wire attachCollapse to All Group-Building Sites

- [x] 3.1 Call `attachCollapse(div)` after building each content-duplicate group `div` in `renderResults()`
- [x] 3.2 Call `attachCollapse(div)` after building each group `div` in the `sortOrder` change handler
- [x] 3.3 Call `attachCollapse(div)` after building each name-duplicate group `div` in `renderResults()`
