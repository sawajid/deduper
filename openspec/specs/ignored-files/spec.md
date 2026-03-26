## ADDED Requirements

### Requirement: User can permanently ignore a specific file from results
Each file entry in content-duplicate and name-duplicate groups SHALL have an "Ignore file" button that adds that file's absolute path to a persistent ignore list and removes it from the current results.

#### Scenario: User clicks Ignore file on a result entry
- **WHEN** user clicks "Ignore file" on a file entry
- **THEN** the file path is added to the ignored-files list and the entry is immediately removed from the current results

#### Scenario: Ignored file causes group to drop below 2 files
- **WHEN** ignoring a file leaves fewer than 2 files in its group
- **THEN** the entire group is removed from the results

#### Scenario: Ignored file is excluded from future scans
- **WHEN** a scan is run after a file has been added to the ignored-files list
- **THEN** that file is not included in the scan results regardless of its content or extension

### Requirement: Ignored files are stored persistently
The application SHALL persist the ignored-files list across sessions in the same settings store as ignored extensions.

#### Scenario: App restarts after files were ignored
- **WHEN** the application is restarted after a file was ignored
- **THEN** the previously ignored file is still excluded from new scans

### Requirement: Settings panel shows ignored files with option to remove
The Settings panel SHALL display an "Ignored Files" section listing all ignored file paths, each with a Remove button.

#### Scenario: User views ignored files in settings
- **WHEN** user opens the Settings tab
- **THEN** all ignored file paths are listed under "Ignored Files"

#### Scenario: User removes a file from the ignore list
- **WHEN** user clicks Remove next to an ignored file path
- **THEN** the path is removed from the list and future scans will include that file again

#### Scenario: No files are ignored
- **WHEN** the ignored-files list is empty
- **THEN** the Settings panel shows an empty-state message in the Ignored Files section

### Requirement: File paths are matched case-insensitively on Windows
The ignored-files list SHALL compare paths case-insensitively so that `C:\Foo\bar.txt` and `c:\foo\bar.txt` are treated as the same file.

#### Scenario: Path stored with different casing
- **WHEN** a file path is added to the ignored list and a scan encounters the same path in different case
- **THEN** the file is still excluded from the scan results
