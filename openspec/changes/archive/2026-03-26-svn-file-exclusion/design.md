## Context

The traversal blocklist already handles Windows OS directories, compiled Java/Python artifacts, and dotfiles. SVN metadata is a small, well-known addition to the same mechanism. SVN stores all metadata inside `.svn` subdirectories, making directory-level blocking sufficient for the vast majority of cases.

## Goals / Non-Goals

**Goals:**
- Add `.svn` to `BLOCKED_DIRS` so the entire metadata subtree is skipped during traversal
- Add SVN-specific file patterns to `BLOCKED_EXTENSIONS` / filename blocklist for any stray metadata files that may appear outside `.svn`

**Non-Goals:**
- Supporting other VCS metadata exclusions (`.git`, `.hg`) in this change
- Making the VCS exclusion list user-configurable

## Decisions

**1. Directory-level block on `.svn` is sufficient for the core case**
SVN places all its metadata (pristine copies, wc.db, locks, entries) inside `.svn` at each working-copy directory. Blocking the `.svn` directory name covers essentially all SVN metadata without needing file-level pattern matching.

**SVN-specific files outside `.svn`**:
In older SVN working copies (pre-1.7), each subdirectory had its own `.svn`. In SVN 1.7+, there is a single `.svn` at the root. The directory block handles both. No commonly encountered SVN files live outside `.svn` in normal usage.

**2. Extend existing `BLOCKED_DIRS` — no new mechanism needed**
Adding `.svn` to the same set used for `target`, `__pycache__`, etc. keeps exclusion logic consolidated. The matching is already case-insensitive, which is correct for Windows.

## Risks / Trade-offs

- **A user directory literally named `.svn` would be skipped**: Highly unlikely outside an actual SVN working copy. Accepted trade-off, consistent with how `.git` would be treated.
- **SVN externals pointing outside the scanned tree**: Not affected — externals are separate paths and would only be scanned if the user selects them explicitly as the root.
