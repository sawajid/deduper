## Context

The traversal pipeline in the main process walks directories recursively with a static blocklist (OS files, compiled artifacts). This change introduces dynamic per-directory exclusions driven by ignore files found on disk. The canonical format is `.gitignore`, but other `.*ignore` files (`.npmignore`, `.dockerignore`) follow the same glob pattern syntax and should be treated identically.

## Goals / Non-Goals

**Goals:**
- Detect any `.*ignore` file in each directory during traversal
- Parse its glob patterns and apply them to entries (files and subdirectories) within the scope of that directory and below
- Support standard gitignore glob semantics: `*`, `**`, `?`, negation (`!pattern`), directory-only patterns (`dir/`)
- Stack ignore contexts as traversal descends — a child directory inherits its parent's ignore rules plus any of its own

**Non-Goals:**
- Supporting non-gitignore formats (`.clangignore`, custom syntax)
- Exposing ignore file contents or matched patterns in the UI
- Allowing the user to specify a custom ignore filename in this change
- Parsing `.gitignore` global user config (`~/.gitignore_global`)

## Decisions

**1. Use the `ignore` npm package for pattern matching**
Implementing gitignore semantics correctly (negation ordering, `**` matching, path anchoring) from scratch is error-prone. The `ignore` package is the de-facto standard, well-tested, and has no native dependencies — safe for Electron main process use.

**Alternative considered**: `minimatch` or manual glob matching. Rejected — neither handles gitignore's full semantics (especially negation and anchoring) correctly out of the box.

**2. Ignore context is a stack scoped to the traversal path**
As the recursive traversal descends into a directory, it checks for `.*ignore` files, parses their patterns, and pushes a new ignore context onto a stack. Patterns are evaluated relative to the directory containing the ignore file. When traversal backtracks out of a directory, that context is popped.

This mirrors how git itself evaluates ignore rules and correctly handles overrides in subdirectories.

**3. Multiple `.*ignore` files in the same directory are all read**
If a directory contains both `.gitignore` and `.npmignore`, both are read and their patterns are merged into the same ignore context for that directory level. There is no precedence between them — combined union of all patterns applies.

**4. Ignore file matching uses the pattern `.*ignore` (starts with dot, ends with `ignore`)**
This covers `.gitignore`, `.npmignore`, `.dockerignore`, `.eslintignore`, etc. The dot prefix is required to distinguish from non-ignore files that happen to have `ignore` in the name.

**5. Ignore files themselves are not included in the file list passed to duplicate detection**
Ignore files (`.gitignore`, etc.) are dotfiles excluded by the existing hidden-file rule. No special handling needed.

## Risks / Trade-offs

- **Negation patterns (`!pattern`) can un-exclude files previously excluded by a parent**: This is correct gitignore semantics but may surprise users who expect a parent `.gitignore` to be absolute. → Accepted; document the behavior as standard gitignore semantics.
- **Large ignore files or deeply nested trees**: Reading and parsing many ignore files adds minor I/O overhead during traversal. → Low impact in practice; ignore files are tiny and reading them is O(depth), not O(file count).
- **`ignore` package adds a runtime dependency**: Increases Electron bundle size marginally. → Acceptable trade-off for correctness.
