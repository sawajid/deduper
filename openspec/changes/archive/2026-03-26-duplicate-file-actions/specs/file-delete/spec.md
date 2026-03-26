## ADDED Requirements

### Requirement: User can delete a duplicate file to the Recycle Bin
The application SHALL allow the user to move any individual file in a duplicate group to the Windows Recycle Bin from within the results view.

#### Scenario: Delete button is present on each file entry
- **WHEN** the results view displays a duplicate group
- **THEN** each file entry SHALL show a "Delete" button

#### Scenario: Confirmation is required before deletion
- **WHEN** the user clicks the "Delete" button on a file entry
- **THEN** the application SHALL prompt the user to confirm before proceeding with deletion

#### Scenario: Confirmed deletion moves file to Recycle Bin
- **WHEN** the user confirms the deletion prompt
- **THEN** the file SHALL be moved to the Windows Recycle Bin and SHALL NOT be permanently deleted

#### Scenario: Deleted file entry is removed from the results view
- **WHEN** a file is successfully deleted
- **THEN** the file entry SHALL be removed from its duplicate group in the UI

#### Scenario: Group with one remaining file is removed
- **WHEN** a deletion leaves only one file in a duplicate group
- **THEN** the entire group SHALL be removed from the results view

#### Scenario: Results summary updates after deletion
- **WHEN** a file is successfully deleted
- **THEN** the results summary SHALL recalculate and display the updated group count, file count, and reclaimable space

#### Scenario: Delete failure is surfaced in the UI
- **WHEN** deletion fails (e.g., file is locked or already gone)
- **THEN** the application SHALL display an error message and the file entry SHALL remain in the results view
