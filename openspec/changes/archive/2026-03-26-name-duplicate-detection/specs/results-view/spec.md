## MODIFIED Requirements

### Requirement: Results summary is shown
The application SHALL display a summary of the scan results at the top of the results view, covering both content-duplicate and name-duplicate findings.

#### Scenario: Summary shows total duplicates found
- **WHEN** the results view is displayed
- **THEN** the summary SHALL show the total number of content-duplicate groups, the total number of content-duplicate files, and (if name detection was enabled) the total number of name-duplicate groups and name-duplicate files

#### Scenario: No duplicates found message
- **WHEN** the scan completes with zero content-duplicate groups and zero name-duplicate groups
- **THEN** the UI SHALL display a message indicating no duplicates were found

## ADDED Requirements

### Requirement: Name-duplicate results are shown in a separate section
The application SHALL display name-duplicate groups in a visually distinct section, separate from content-duplicate results.

#### Scenario: Name-duplicate section only appears when toggle was enabled
- **WHEN** the scan was run with name-duplicate detection disabled
- **THEN** the name-duplicate section SHALL NOT appear in the results view

#### Scenario: Name-duplicate section appears when toggle was enabled
- **WHEN** the scan was run with name-duplicate detection enabled
- **THEN** a "Name Duplicates" section SHALL appear below the content-duplicate results

### Requirement: Name-duplicate groups show filename and all matching paths
Each name-duplicate group SHALL display the shared filename as the group heading and list the full absolute path of every matching file.

#### Scenario: Group header shows the shared filename
- **WHEN** a name-duplicate group is rendered
- **THEN** the group header SHALL display the shared normalized filename

#### Scenario: Each file entry shows its path and size
- **WHEN** a name-duplicate group is rendered
- **THEN** each file entry SHALL show the full absolute path and file size in human-readable format
