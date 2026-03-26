## 1. Results View — Sort Control HTML

- [x] 1.1 Add a `<div id="sort-bar">` with a `<select id="sort-order">` containing options "Largest first" (value `desc`) and "Smallest first" (value `asc`) inside `#results-panel` in `index.html`, above the groups container
- [x] 1.2 Hide `#sort-bar` by default (display: none) so it only appears when results are present

## 2. Renderer — Sort Logic

- [x] 2.1 In `renderResults()` in `renderer.js`, sort the incoming `groups` array by wasted size (`size * (files.length - 1)`) descending before rendering group divs
- [x] 2.2 Show `#sort-bar` at the start of `renderResults()` and hide it when results are cleared (on new scan start or empty results)
- [x] 2.3 Wire the `change` event on `#sort-order`: read current direction, re-sort `activeGroups` in place, clear and re-render the groups container, re-run `renderSummary()`

## 3. Styling

- [x] 3.1 Add CSS for `#sort-bar` in `style.css`: align it with the results area, modest padding, label and select inline
