## ADDED Requirements

### Requirement: File entries display action buttons
Each file entry in a duplicate group SHALL include a Delete button and a Show in Folder button rendered inline alongside the file path and size.

#### Scenario: Both action buttons are visible on every file entry
- **WHEN** a duplicate group is rendered in the results view
- **THEN** each file entry SHALL display a "Delete" button and a "Show in Folder" button

#### Scenario: Action buttons are not shown when there are no duplicate groups
- **WHEN** the results view displays the "No duplicates found" message
- **THEN** no action buttons SHALL be rendered
