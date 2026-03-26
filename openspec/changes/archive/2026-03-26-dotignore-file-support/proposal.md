## Why

Users scanning source repositories often have `.gitignore`, `.npmignore`, or similar ignore files that already define what should be excluded from tooling. Reading these files during traversal lets the scanner automatically respect the project's own exclusion rules without requiring users to manually configure filters in the app.

## What Changes

- During traversal, the scanner detects any file matching the pattern `.*ignore` (e.g., `.gitignore`, `.npmignore`, `.dockerignore`) in each directory it visits
- Patterns from the discovered ignore file are applied to files and subdirectories within that directory and its descendants (scoped per-directory, same semantics as `.gitignore`)
- Standard gitignore glob pattern syntax is supported (wildcards, negation with `!`, directory-only patterns with trailing `/`)
- Ignore file processing is automatic — no user toggle required
- The `folder-scan` capability's exclusion requirement is extended to cover ignore-file-driven exclusions

## Capabilities

### New Capabilities

- `dotignore-file-support`: Discover and parse `.*ignore` files during traversal and exclude matching files/directories from the scan

### Modified Capabilities

- `folder-scan`: Exclusion behavior is extended — files and directories matched by a `.*ignore` file in any ancestor directory SHALL be excluded from scanning

## Impact

- Traversal logic in the main process gains ignore-file discovery and pattern matching
- New dependency: a gitignore-pattern matching library (e.g., `ignore` npm package) to handle glob pattern evaluation correctly
- No UI changes required
