## ADDED Requirements

### Requirement: User can open the parent folder of a file in Windows Explorer
The application SHALL allow the user to open the containing folder of any file entry in the results view, with the file highlighted in Explorer.

#### Scenario: Show in Folder button is present on each file entry
- **WHEN** the results view displays a duplicate group
- **THEN** each file entry SHALL show a "Show in Folder" button

#### Scenario: Clicking Show in Folder opens Explorer with the file highlighted
- **WHEN** the user clicks the "Show in Folder" button on a file entry
- **THEN** Windows Explorer SHALL open with the file's parent directory as the current location and the file selected/highlighted

#### Scenario: Show in Folder works for files on any local drive
- **WHEN** the file path refers to a file on any locally accessible drive
- **THEN** Explorer SHALL open successfully at that location
