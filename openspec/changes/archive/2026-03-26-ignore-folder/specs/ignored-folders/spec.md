## ADDED Requirements

### Requirement: User can permanently ignore the parent folder of a result file
Each file entry in content-duplicate and name-duplicate groups SHALL have an "Ignore folder" button. Clicking it SHALL add the file's parent directory path to a persistent ignored-folders list and remove all result entries under that folder from the current results.

#### Scenario: User clicks Ignore folder on a result entry
- **WHEN** user clicks "Ignore folder" on a file entry
- **THEN** the parent directory of that file is added to the ignored-folders list and all entries under that folder are removed from the current results

#### Scenario: Ignoring a folder collapses affected groups
- **WHEN** ignoring a folder removes enough entries that a group drops below 2 files
- **THEN** that group is removed from the results entirely

### Requirement: Ignored folders are excluded recursively during traversal
The scanner SHALL skip any directory that is at or under an ignored folder path, preventing any file within the subtree from appearing in results.

#### Scenario: File in an ignored folder is encountered during scan
- **WHEN** a scan traverses a directory whose path equals or starts with an ignored folder path
- **THEN** the directory and all its contents are skipped

#### Scenario: File in a subdirectory of an ignored folder
- **WHEN** a scan encounters a file three levels deep inside an ignored folder
- **THEN** the file is excluded from results

### Requirement: Ignored folders are stored persistently
The application SHALL persist the ignored-folders list across sessions.

#### Scenario: App restarts after a folder was ignored
- **WHEN** the application is restarted after a folder was ignored
- **THEN** the folder remains in the ignored list and new scans exclude it

### Requirement: Settings panel shows ignored folders with option to remove
The Settings panel SHALL display an "Ignored Folders" section listing all ignored folder paths, each with a Remove button.

#### Scenario: User views ignored folders in settings
- **WHEN** user opens the Settings tab
- **THEN** all ignored folder paths are listed under "Ignored Folders"

#### Scenario: User removes a folder from the ignore list
- **WHEN** user clicks Remove next to an ignored folder path
- **THEN** the path is removed and future scans will include files from that folder

#### Scenario: No folders are ignored
- **WHEN** the ignored-folders list is empty
- **THEN** the Settings panel shows an empty-state message in the Ignored Folders section

### Requirement: Folder paths are matched case-insensitively on Windows
Folder path comparison SHALL be case-insensitive so that `C:\Foo\Bar` and `c:\foo\bar` are treated as the same folder.

#### Scenario: Folder stored with different casing
- **WHEN** a folder path is in the ignored list and a scan encounters a path in different case
- **THEN** the folder and its contents are still excluded
