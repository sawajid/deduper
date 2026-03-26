## Why

Identifying duplicates is only half the job — users need to act on them. Without in-app delete and folder-navigation actions, users must manually locate each file in Explorer to clean up, which is slow and error-prone. Adding these actions directly in the results view completes the deduplication workflow.

## What Changes

- Each file entry in a duplicate group gains two action buttons: **Delete** and **Show in Folder**
- **Delete** moves the file to the Windows Recycle Bin (recoverable) with a confirmation prompt; the entry is removed from the UI on success
- **Show in Folder** opens Windows Explorer with the file highlighted in its parent directory
- After a deletion, if only one file remains in a group, the group is automatically removed from the results view (no longer a duplicate set)
- The results summary recalculates reclaimable space after each deletion
- The `results-view` capability is extended to include per-file action controls

## Capabilities

### New Capabilities

- `file-delete`: Send a file to the Windows Recycle Bin from within the app, with confirmation and UI feedback
- `show-in-folder`: Open the parent directory of a file in Windows Explorer with the file highlighted

### Modified Capabilities

- `results-view`: Each file entry must now render Delete and Show in Folder action buttons; group and summary must update after a deletion
