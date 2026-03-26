## 1. Blocklist Update

- [x] 1.1 Add `.svn` to the `BLOCKED_DIRS` set in the traversal blocklist
- [x] 1.2 Verify the match is case-insensitive (consistent with existing blocklist behaviour)

## 2. Verification

- [x] 2.1 Manually verify that scanning an SVN working copy root skips all `.svn` directories and their contents
- [x] 2.2 Verify that files in sibling directories of `.svn` (normal source files) are still scanned correctly
