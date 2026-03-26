## ADDED Requirements

### Requirement: Completed scan results can be saved to history
The application SHALL allow the user to explicitly save a completed scan's results to the local history store after the scan finishes.

#### Scenario: Save to history button is shown after scan completes
- **WHEN** a scan completes and results are displayed
- **THEN** a "Save to History" button SHALL be visible in the results view

#### Scenario: Saving records all file entries with metadata
- **WHEN** the user clicks "Save to History"
- **THEN** the application SHALL persist each scanned file's absolute path, SHA-256 hash, byte size, scan root, and the scan timestamp to the local history store

#### Scenario: Save confirmation is shown
- **WHEN** the save completes successfully
- **THEN** the UI SHALL display a confirmation message indicating the scan was saved

### Requirement: History list shows all saved scans
The application SHALL provide a History view that lists all previously saved scans.

#### Scenario: History view shows scan metadata
- **WHEN** the user opens the History view
- **THEN** each saved scan SHALL be listed with its scan root path, scan date/time, and total file count

#### Scenario: Empty history shows a message
- **WHEN** no scans have been saved yet
- **THEN** the History view SHALL display a message indicating no history exists

### Requirement: Individual saved scans can be deleted
The application SHALL allow the user to delete a saved scan from history.

#### Scenario: Delete removes the scan from the list
- **WHEN** the user deletes a saved scan
- **THEN** it SHALL be removed from the history list and its stored data SHALL be permanently deleted from disk

#### Scenario: Delete requires confirmation
- **WHEN** the user initiates deletion of a saved scan
- **THEN** the application SHALL prompt for confirmation before permanently deleting the data

### Requirement: History is persisted across application restarts
Saved scan history SHALL survive closing and reopening the application.

#### Scenario: History is present after restart
- **WHEN** the user saves a scan, closes the application, and reopens it
- **THEN** the saved scan SHALL appear in the History view
