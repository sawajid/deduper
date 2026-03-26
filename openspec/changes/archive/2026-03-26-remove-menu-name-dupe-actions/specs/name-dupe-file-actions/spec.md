## ADDED Requirements

### Requirement: Name-dupe file entries have Delete action
Each file listed in a name-duplicate group SHALL have a Delete button that moves the file to the Recycle Bin.

#### Scenario: User deletes a file from a name-dupe group
- **WHEN** user clicks "Delete" on a file in a name-duplicate group
- **THEN** a confirmation dialog is shown before proceeding

#### Scenario: Confirmed delete succeeds
- **WHEN** user confirms the delete
- **THEN** the file is moved to the Recycle Bin and its entry is removed from the group

#### Scenario: Group collapses after delete leaves fewer than 2 files
- **WHEN** a delete leaves only one file remaining in a name-duplicate group
- **THEN** the entire group is removed from the results

#### Scenario: Delete fails
- **WHEN** the delete operation returns an error
- **THEN** an inline error message is shown on the entry and the entry remains visible

### Requirement: Name-dupe file entries have Show in Folder action
Each file listed in a name-duplicate group SHALL have a "Show in Folder" button that reveals the file in the OS file explorer.

#### Scenario: User clicks Show in Folder
- **WHEN** user clicks "Show in Folder" on a file in a name-duplicate group
- **THEN** the OS file explorer opens with the file selected

### Requirement: Name-dupe file entries show individual file size
Each file entry in a name-duplicate group SHALL display the size of that individual file.

#### Scenario: Files with different sizes in a name-dupe group
- **WHEN** a name-duplicate group contains files of different sizes
- **THEN** each entry displays its own size independently
