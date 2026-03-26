## ADDED Requirements

### Requirement: Each duplicate group header is clickable and toggles the file list
Every content-duplicate and name-duplicate group header SHALL be clickable. Clicking it SHALL toggle the group's file list between visible and hidden.

#### Scenario: User clicks an expanded group header
- **WHEN** user clicks the header of an expanded group
- **THEN** the file list is hidden and the group appears collapsed

#### Scenario: User clicks a collapsed group header
- **WHEN** user clicks the header of a collapsed group
- **THEN** the file list becomes visible and the group appears expanded

### Requirement: Groups start in the expanded state
All groups SHALL be rendered expanded by default when results are first shown or re-sorted.

#### Scenario: Results are rendered after a scan
- **WHEN** scan results are displayed
- **THEN** all group file lists are visible

#### Scenario: Sort order is changed
- **WHEN** user changes the sort order
- **THEN** all groups are re-rendered in the expanded state

### Requirement: A visual indicator shows the collapsed or expanded state
Each group header SHALL display a chevron indicator that reflects the current state of the group.

#### Scenario: Group is expanded
- **WHEN** a group is in the expanded state
- **THEN** the header shows a downward-pointing chevron (▼)

#### Scenario: Group is collapsed
- **WHEN** a group is in the collapsed state
- **THEN** the header shows a right-pointing chevron (▶)

### Requirement: Collapsing a group does not affect its data or action buttons
Collapsing a group SHALL be a visual-only operation. Files within a collapsed group SHALL still be deletable and the group's in-memory state SHALL remain intact.

#### Scenario: File is deleted from a collapsed group
- **WHEN** a user expands a collapsed group and deletes a file
- **THEN** the file is removed and the group updates normally as if it had never been collapsed
