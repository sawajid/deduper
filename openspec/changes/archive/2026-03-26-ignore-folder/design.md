## Context

The scanner traverses directories recursively. The cleanest place to enforce folder ignores is at directory-entry time in `traverse()`: before recursing into a subdirectory, check whether its full path starts with any ignored folder prefix. This skips the entire subtree in one check rather than filtering individual files after the fact.

The `ignoredFolders` list from settings is an array of lowercase absolute paths. It is passed as a `Set`-like structure to `traverse()`. Because folders can be arbitrarily nested, the check is a prefix test: `ignoredFolders.some(f => fullPath.toLowerCase().startsWith(f + path.sep) || fullPath.toLowerCase() === f)`.

## Goals / Non-Goals

**Goals:**
- Recursive folder exclusion at traversal time (entire subtree skipped)
- "Ignore folder" button derives folder from `path.dirname(filePath)` of the clicked file
- All current result entries under the ignored folder removed from the view immediately
- Settings panel to review and remove ignored folders

**Non-Goals:**
- Glob patterns for folders (e.g., `**/node_modules`)
- Ignoring a folder only at a specific depth
- UI for browsing/picking folders to ignore (only from result entries)

## Decisions

**1. Prefix test at `traverse()` directory-entry time**

When `entry.isDirectory()` is true, check the full path against the ignored folders list before recursing. This is O(n × ignored_folders) per directory entry, which is negligible for typical ignore lists (< 50 entries).

Implementation in `traverse()`:
```js
if (entry.isDirectory()) {
  if (isBlockedDir(entry.name)) continue;
  if (isIgnoredFolder(fullPath, ignoredFolders)) continue;
  count = await traverse(fullPath, ...);
}
```

`isIgnoredFolder(dirPath, ignoredFolders)` normalises `dirPath` to lowercase and checks if any entry in `ignoredFolders` equals it or is a prefix followed by `path.sep`.

**2. Storage key `ignoredFolders` in `settings.json` — array of lowercase absolute path strings**

Mirrors `ignoredExtensions` and `ignoredFiles`. Normalise to lowercase on store (Windows paths are case-insensitive). Include trailing separator stripping to avoid double-separator issues.

**3. `scan()` receives `ignoredFolders` as a plain array; `traverse()` uses it directly**

Unlike `ignoredFiles` (Set for O(1) lookup by exact path), folder matching needs prefix logic, so a plain array of normalised strings is passed and `isIgnoredFolder()` iterates it. For typical list sizes this is fast enough.

**4. `removeIgnoredFolderFromResults(folderPath)` removes all entries under the folder**

Iterates all `li[data-path]` elements; removes any whose path starts with the ignored folder prefix. Updates `activeGroups` and `activeNameGroups` in-memory, collapses single-file groups, calls `renderSummary()`.

**5. Button label: "Ignore folder"**

Placed after "Ignore file" (when that change is also applied) or after "Ignore type", before "Delete". Keeps destructive action last.

## Risks / Trade-offs

- [User accidentally ignores a root drive like `C:\`] → No special guard needed; they can remove it from settings. The folder is derived from `path.dirname` of the file path, so the minimum ignored folder is one level deep from the scan root.
- [Ignored folder that is the scan root itself] → The scan would find no files. Acceptable — user can remove it from settings.
