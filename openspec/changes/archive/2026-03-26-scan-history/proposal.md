## Why

A single scan only finds duplicates within one folder at a time. Users often have copies of the same files spread across multiple drives or scan roots that were scanned at different times. Persisting scan results (file paths + SHA-256 hashes) and comparing them across sessions lets users discover cross-drive duplicates without rescanning everything from scratch.

## What Changes

- Each completed scan is saved to a local history store (file path, hash, size, drive/root, scan timestamp)
- A new "Cross-drive comparison" view lets the user select two or more past scans and compare their hash sets to surface files that exist in multiple scan roots
- Scan history is viewable — users can see past scans, their root path, date, and file count
- Individual past scans can be deleted from history
- The `results-view` capability is extended to offer a "Save to history" action after a scan completes

## Capabilities

### New Capabilities

- `scan-history-store`: Persist scan results (path, hash, size, root, timestamp) to a local JSON database; support listing, retrieving, and deleting past scans
- `cross-drive-comparison`: Load two or more saved scans, compare their hash sets, and display files that share a hash across different scan roots

### Modified Capabilities

- `results-view`: After a scan completes, the user SHALL be offered the option to save the scan results to history
