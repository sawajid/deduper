## Why

SVN working copies contain `.svn` metadata directories at every level of the repository tree. These directories hold internal version control data (pristine copies, logs, locks) that are never meaningful duplicates and add noise to scan results. Automatically excluding them keeps the scanner focused on user content.

## What Changes

- `.svn` directories are added to the static traversal blocklist and skipped entirely during recursive scanning
- All SVN metadata files that may appear outside `.svn` (e.g., `svn-base` files) are excluded via extension/name pattern
- Exclusion is automatic — no user configuration required
- The `folder-scan` capability's exclusion requirement is extended to cover SVN artifacts

## Capabilities

### New Capabilities

### Modified Capabilities

- `folder-scan`: OS and system file exclusion requirement is extended to also exclude SVN version control metadata directories and files
