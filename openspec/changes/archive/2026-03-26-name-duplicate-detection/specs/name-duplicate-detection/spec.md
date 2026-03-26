## ADDED Requirements

### Requirement: Name-duplicate detection is opt-in via a toggle
The application SHALL provide a checkbox or toggle labeled "Find name duplicates" in the scan configuration UI. Name-based duplicate detection SHALL only run when this toggle is enabled.

#### Scenario: Toggle is off by default
- **WHEN** the application starts or the UI is reset
- **THEN** the name-duplicate toggle SHALL be unchecked/disabled by default

#### Scenario: Scan with toggle disabled skips name detection
- **WHEN** the user starts a scan with the name-duplicate toggle disabled
- **THEN** no name-based grouping SHALL be performed and no name-duplicate results SHALL be returned

#### Scenario: Scan with toggle enabled performs name detection
- **WHEN** the user starts a scan with the name-duplicate toggle enabled
- **THEN** the scan payload SHALL include `findNameDuplicates: true` and name-duplicate groups SHALL be computed

### Requirement: Files are grouped by normalized filename
The application SHALL group files by their filename (basename including extension), normalized to lowercase, across the entire scanned directory tree.

#### Scenario: Same filename in different directories are grouped
- **WHEN** two files at different paths share the same filename (case-insensitive)
- **THEN** they SHALL appear together in a name-duplicate group

#### Scenario: Filename comparison is case-insensitive
- **WHEN** one file is named `Report.pdf` and another is named `report.PDF`
- **THEN** they SHALL be treated as the same name and grouped together

#### Scenario: Different extensions are not grouped
- **WHEN** two files share the same base name but have different extensions (e.g., `data.csv` and `data.txt`)
- **THEN** they SHALL NOT be grouped together

### Requirement: Only groups with two or more files are shown
The application SHALL only surface name-duplicate groups where at least two files share the same normalized filename.

#### Scenario: Unique filename is not shown
- **WHEN** only one file in the scanned tree has a given normalized filename
- **THEN** that file SHALL NOT appear in the name-duplicate results

### Requirement: Name-duplicate detection runs on already-traversed file list
The application SHALL perform name-based grouping as a second pass over the traversal results, without performing additional filesystem I/O.

#### Scenario: No extra disk reads during name detection
- **WHEN** name-duplicate detection runs
- **THEN** it SHALL group files using metadata already collected during traversal (path, size) and SHALL NOT open or read any file content
