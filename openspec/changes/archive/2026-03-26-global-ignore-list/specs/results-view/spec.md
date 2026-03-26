## ADDED Requirements

### Requirement: File entries display an Ignore type action button
Each file entry in a duplicate group SHALL include an "Ignore type" button that adds the file's extension to the global ignore list.

#### Scenario: Ignore type button is visible on every file entry with a known extension
- **WHEN** the results view displays a file entry for `report.tmp`
- **THEN** an "Ignore type" button SHALL be present on that entry

#### Scenario: Clicking Ignore type removes all matching entries from current results
- **WHEN** the user clicks "Ignore type" on any `.tmp` file entry
- **THEN** all file entries with extension `.tmp` SHALL be removed from the results view, groups with fewer than 2 remaining files SHALL be collapsed, and the summary SHALL update
