## ADDED Requirements

### Requirement: User can select saved scans for cross-drive comparison
The application SHALL allow the user to select two or more saved scans from history to compare against each other.

#### Scenario: At least two scans must be selected
- **WHEN** the user attempts to start a comparison with fewer than two scans selected
- **THEN** the application SHALL display an error and SHALL NOT proceed

#### Scenario: Scans from different roots can be compared
- **WHEN** the user selects two scans with different scan root paths
- **THEN** the comparison SHALL proceed and identify files whose SHA-256 hash appears in both scan results

### Requirement: Comparison identifies files with matching hashes across scan roots
The application SHALL compute the intersection of SHA-256 hashes across the selected scans and group matching files by hash.

#### Scenario: File present in multiple scan roots is surfaced
- **WHEN** a file with hash H exists in scan A (path `/DriveC/docs/report.pdf`) and scan B (path `/DriveD/backup/report.pdf`)
- **THEN** both files SHALL appear together in a cross-drive duplicate group

#### Scenario: File unique to one scan root is not shown
- **WHEN** a file's hash appears in only one of the selected scans
- **THEN** that file SHALL NOT appear in the comparison results

### Requirement: Comparison results show origin scan for each file
Each file entry in a cross-drive duplicate group SHALL indicate which saved scan (by root path and scan date) it originated from.

#### Scenario: File entry shows its scan origin
- **WHEN** a cross-drive duplicate group is displayed
- **THEN** each file entry SHALL show the file's absolute path and the scan root and date of the scan it came from

### Requirement: Comparison results note that paths reflect historical state
The application SHALL display a warning in the comparison results view that file paths reflect the state at the time each scan was saved and may no longer be current.

#### Scenario: Historical state warning is shown
- **WHEN** cross-drive comparison results are displayed
- **THEN** a notice SHALL be shown stating that paths are from historical scans and files may have moved or been deleted since
