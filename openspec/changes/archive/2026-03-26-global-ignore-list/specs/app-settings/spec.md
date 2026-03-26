## ADDED Requirements

### Requirement: Settings panel shows the global ignore list
The Settings panel SHALL include an "Ignored Types" section that lists all currently ignored file extensions.

#### Scenario: Ignored extensions are listed in Settings
- **WHEN** the user opens the Settings panel and the ignore list contains `.tmp` and `.log`
- **THEN** both extensions SHALL be displayed in the "Ignored Types" section

#### Scenario: Empty ignore list shows a message
- **WHEN** the ignore list is empty
- **THEN** the "Ignored Types" section SHALL display a message indicating no types are ignored

### Requirement: User can remove an extension from the global ignore list via Settings
The Settings panel SHALL allow the user to remove individual extensions from the ignore list.

#### Scenario: Remove button deletes an extension from the list
- **WHEN** the user clicks the remove button next to `.tmp` in the "Ignored Types" section
- **THEN** `.tmp` SHALL be removed from the ignore list, the Settings view SHALL update, and future scans SHALL no longer exclude `.tmp` files
