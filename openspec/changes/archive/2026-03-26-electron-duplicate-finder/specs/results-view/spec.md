## ADDED Requirements

### Requirement: Duplicate groups are displayed after scan completes
The application SHALL display all detected duplicate groups in the UI once the scan and hashing phase are complete.

#### Scenario: Each group shows all duplicate file paths
- **WHEN** the scan completes and duplicate groups are available
- **THEN** each group SHALL display the full absolute path of every file in the group

#### Scenario: Each file entry shows its size
- **WHEN** a duplicate group is displayed
- **THEN** each file entry in the group SHALL show the file size in a human-readable format (e.g., KB, MB)

### Requirement: Results are grouped by duplicate set
The application SHALL organize results so that files sharing the same content appear together under a single group heading.

#### Scenario: Groups are visually distinct
- **WHEN** multiple duplicate groups are shown
- **THEN** each group SHALL be visually separated from adjacent groups in the UI

#### Scenario: Group shows total wasted space
- **WHEN** a duplicate group is displayed
- **THEN** the group header SHALL show the total reclaimable space (size × (count − 1))

### Requirement: Results summary is shown
The application SHALL display a summary of the scan results at the top of the results view.

#### Scenario: Summary shows total duplicates found
- **WHEN** the results view is displayed
- **THEN** the summary SHALL show the total number of duplicate groups and the total number of duplicate files found

#### Scenario: No duplicates found message
- **WHEN** the scan completes with zero duplicate groups
- **THEN** the UI SHALL display a message indicating no duplicates were found

### Requirement: Results can be cleared to start a new scan
The application SHALL allow the user to clear the current results and return to the scan configuration state.

#### Scenario: Clear results resets the UI
- **WHEN** the user clicks "New Scan" or "Clear"
- **THEN** the results SHALL be cleared and the UI SHALL return to the folder selection state
