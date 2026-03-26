## ADDED Requirements

### Requirement: User can add a file extension to the global ignore list
The application SHALL allow the user to add a file extension to the global ignore list from any file entry in the results view. The extension SHALL be persisted across application restarts.

#### Scenario: Ignore type button is present on each file entry
- **WHEN** the results view displays a duplicate group
- **THEN** each file entry SHALL show an "Ignore type" button

#### Scenario: Clicking Ignore type adds the extension to the global list
- **WHEN** the user clicks "Ignore type" on a file entry with extension `.log`
- **THEN** `.log` SHALL be added to the global ignore list and persisted to settings

#### Scenario: Adding an already-ignored extension is a no-op
- **WHEN** the user clicks "Ignore type" on a file whose extension is already in the ignore list
- **THEN** the list SHALL remain unchanged and no error is shown

#### Scenario: Extension is normalized before storing
- **WHEN** the user adds an extension from a file named `Report.TMP`
- **THEN** the stored extension SHALL be `.tmp` (lowercase, with leading dot)

### Requirement: Ignored extensions are applied during future scans
Files whose extension matches any entry in the global ignore list SHALL be excluded from traversal, identical to the static OS blocklist.

#### Scenario: File with ignored extension is not scanned
- **WHEN** the global ignore list contains `.log` and the scanner traverses a directory containing `debug.log`
- **THEN** `debug.log` SHALL be excluded from the file list and SHALL NOT appear in results

#### Scenario: Empty ignore list has no effect on scanning
- **WHEN** the global ignore list is empty
- **THEN** all files pass the extension filter (other blocklists still apply)

### Requirement: Newly ignored type is immediately removed from current results
After adding an extension to the ignore list, all file entries in the current results view that match that extension SHALL be removed immediately without requiring a new scan.

#### Scenario: Matching entries are removed from current results on ignore
- **WHEN** the user clicks "Ignore type" on a `.tmp` file while results are displayed
- **THEN** all `.tmp` file entries SHALL be removed from the results view and group/summary counts SHALL update

### Requirement: Global ignore list persists across application restarts
The ignore list SHALL survive closing and reopening the application.

#### Scenario: Ignored extensions are present after restart
- **WHEN** the user adds `.bak` to the ignore list and restarts the application
- **THEN** `.bak` SHALL still be in the ignore list and excluded from the next scan
