## ADDED Requirements

### Requirement: User can select a folder to scan
The application SHALL provide a folder picker that allows the user to choose any local directory as the scan root.

#### Scenario: Open folder picker
- **WHEN** the user clicks the "Select Folder" button
- **THEN** the OS native folder dialog SHALL open and allow the user to choose a directory

#### Scenario: Folder path is displayed after selection
- **WHEN** the user selects a folder
- **THEN** the selected folder path SHALL be displayed in the UI before scanning begins

### Requirement: Recursive file enumeration
The application SHALL traverse the selected folder recursively and enumerate all files in all subdirectories.

#### Scenario: Files in nested subdirectories are included
- **WHEN** a scan is started on a folder containing nested subdirectories
- **THEN** files at every depth level SHALL be included in the scan results

#### Scenario: Empty subdirectories do not cause errors
- **WHEN** the traversal encounters an empty directory
- **THEN** the scan SHALL continue without error

### Requirement: OS and system files are excluded
The application SHALL automatically exclude known Windows OS and system files and directories from scanning.

#### Scenario: Known system directories are skipped
- **WHEN** the traversal encounters a directory named `System Volume Information`, `$RECYCLE.BIN`, `Windows`, or `Program Files`
- **THEN** the directory and all its contents SHALL be skipped entirely

#### Scenario: Hidden system files are excluded
- **WHEN** a file has the Windows hidden+system attributes set
- **THEN** that file SHALL be excluded from the scan

#### Scenario: Normal hidden files are excluded
- **WHEN** a file or directory name begins with a dot (`.`)
- **THEN** it SHALL be excluded from the scan

### Requirement: Scan progress is reported
The application SHALL report incremental scan progress to the user during traversal.

#### Scenario: File count updates during scan
- **WHEN** a scan is in progress
- **THEN** the UI SHALL display the number of files enumerated so far, updating at regular intervals

#### Scenario: Scan can be cancelled
- **WHEN** the user clicks "Cancel" during an active scan
- **THEN** the scan SHALL stop and the UI SHALL return to the idle state
