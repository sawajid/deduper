## ADDED Requirements

### Requirement: Results view provides a sort control for duplicate groups
The results view SHALL include a sort control that orders duplicate groups by wasted size. The default order SHALL be descending (largest wasted size first).

#### Scenario: Default sort is largest first
- **WHEN** a scan completes and results are displayed
- **THEN** duplicate groups SHALL be ordered with the group having the highest wasted size at the top

#### Scenario: User can switch to smallest first
- **WHEN** the user selects "Smallest first" from the sort control
- **THEN** duplicate groups SHALL be re-ordered with the group having the lowest wasted size at the top

#### Scenario: Sort control is hidden when there are no results
- **WHEN** no scan has been run or results are empty
- **THEN** the sort control SHALL NOT be visible

### Requirement: Wasted size is calculated per group as size × (duplicate count − 1)
The sort order SHALL be determined by recoverable bytes: the file size multiplied by the number of redundant copies (total files minus one).

#### Scenario: Groups sorted by recoverable space
- **WHEN** group A has size 1 MB with 3 files and group B has size 5 MB with 2 files
- **THEN** group B (5 MB wasted) SHALL appear above group A (2 MB wasted) in descending order
