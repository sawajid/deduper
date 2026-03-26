## Context

The folder-scan traversal already maintains a blocklist for Windows OS/system paths. Compiled language artifacts need to be excluded by the same mechanism. The primary languages in scope are Java (the user's main stack) and Python (secondary). Both produce well-known output directories and file extensions that are safe to unconditionally exclude.

## Goals / Non-Goals

**Goals:**
- Extend the existing traversal blocklist to skip Java and Python compiled artifacts
- Cover directory-level exclusions (skip entire subtree) and file-extension exclusions (skip individual files)
- Applied automatically — no user toggle required

**Non-Goals:**
- Supporting other languages (JavaScript `node_modules`, C++ object files, etc.) in this change
- Making the compiled-file blocklist user-configurable
- Detecting compiled files by content/magic bytes (extension/name matching is sufficient)

## Decisions

**1. Extend the existing blocklist structure, not a separate system**
The OS file blocklist applied during traversal already handles directory skips and per-file checks. Adding compiled artifact patterns to the same blocklist (split into `BLOCKED_DIRS` and `BLOCKED_EXTENSIONS` sets) keeps the exclusion logic in one place.

**Alternative considered**: A separate compiled-file filter pass after traversal. Rejected — filtering post-traversal wastes time enumerating files that will never be used.

**2. Directory-level blocklist entries for output directories**

Java: `target`, `build`, `out`, `.gradle`, `.mvn`
Python: `__pycache__`, `*.egg-info`, `.eggs`, `dist`, `build`

Directories are matched by their final path segment (basename), case-insensitive on Windows. When a blocked directory is encountered during traversal, the entire subtree is skipped.

**Note**: `build` and `dist` appear in both Java and Python — a single entry covers both.

**3. Extension-level blocklist for compiled file types**

Java: `.class`
Python: `.pyc`, `.pyo`, `.pyd`

Extensions are matched case-insensitively.

**4. `*.egg-info` directories matched by suffix, not exact name**
Egg-info directories include the package name in their path (e.g., `mypackage.egg-info`). The blocklist check for directories SHALL match any name ending in `.egg-info` rather than an exact string.

## Risks / Trade-offs

- **`build` and `target` as directory names in non-build contexts**: A user folder literally named `target` or `build` would be skipped. → Accepted trade-off; these names are overwhelmingly build output in practice. Document the behavior.
- **New Java/Python build tools with different output paths**: Gradle, Maven, and pip cover the vast majority of cases. Unusual setups (e.g., custom output dirs) won't be covered. → Low risk for v1; the blocklist can be extended later.
