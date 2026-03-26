## 1. Dependency Setup

- [x] 1.1 Add the `ignore` npm package to `package.json` (`npm install ignore`)
- [x] 1.2 Verify the package loads correctly in the Electron main process context

## 2. Ignore Context Stack

- [x] 2.1 Implement an ignore context stack data structure that holds one `ignore` instance per directory level
- [x] 2.2 Implement `pushIgnoreContext(dir)`: scan `dir` for files matching `.*ignore`, read each, add their patterns to a new `ignore` instance that inherits parent rules, and push onto the stack
- [x] 2.3 Implement `popIgnoreContext()`: remove the top context when backtracking out of a directory
- [x] 2.4 Implement `isIgnored(filePath)`: test a path against all active contexts in the stack using paths relative to each context's directory

## 3. Traversal Integration

- [x] 3.1 Integrate `pushIgnoreContext` / `popIgnoreContext` calls into the recursive traversal function at directory enter/exit points
- [x] 3.2 Before processing each directory entry (file or subdirectory), call `isIgnored` and skip the entry if matched
- [x] 3.3 Ensure ignored directories are skipped without descending (do not push a context for an ignored directory)
- [x] 3.4 Ensure ignore files themselves (`.gitignore`, etc.) are not passed to the hashing pipeline (already covered by hidden-file rule — verify)

## 4. Verification

- [x] 4.1 Verify that a `.gitignore` containing `*.log` causes all `.log` files in its directory tree to be absent from results
- [x] 4.2 Verify that a negation pattern (`!important.log`) correctly un-excludes a file excluded by a parent rule
- [x] 4.3 Verify that a directory pattern (`dist/`) causes the entire subtree to be skipped
- [x] 4.4 Verify that rules from a parent `.gitignore` are still active in a subdirectory that has its own `.gitignore`
