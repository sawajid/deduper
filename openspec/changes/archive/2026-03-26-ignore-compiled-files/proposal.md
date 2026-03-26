## Why

Scanning source code directories produces noise from compiled output files (`.class`, `.pyc`, `__pycache__`, `target/`, `build/`, etc.) that are regenerated automatically and are never meaningful duplicates. Automatically excluding these files and directories keeps results focused on source and data files that actually matter.

## What Changes

- Compiled output files and directories for Java and Python are excluded from scanning automatically, without user configuration
- The exclusion list covers: Java — `.class` files, `target/` and `build/` directories; Python — `.pyc`/`.pyo` files, `__pycache__` directories, `.egg-info` directories
- Exclusions are applied during traversal (same layer as the existing OS file blocklist), so excluded files never enter the hashing or name-detection pipeline
- The existing `folder-scan` capability's OS exclusion requirement is extended to cover language-compiled artifacts

## Capabilities

### New Capabilities

### Modified Capabilities

- `folder-scan`: OS and system file exclusion requirement is extended to also exclude compiled output files and directories for Java and Python
