## MODIFIED Requirements

### Requirement: OS and system files are excluded
The application SHALL automatically exclude known Windows OS and system files and directories, as well as compiled output artifacts for Java and Python, from scanning.

#### Scenario: Known system directories are skipped
- **WHEN** the traversal encounters a directory named `System Volume Information`, `$RECYCLE.BIN`, `Windows`, or `Program Files`
- **THEN** the directory and all its contents SHALL be skipped entirely

#### Scenario: Hidden system files are excluded
- **WHEN** a file has the Windows hidden+system attributes set
- **THEN** that file SHALL be excluded from the scan

#### Scenario: Normal hidden files are excluded
- **WHEN** a file or directory name begins with a dot (`.`)
- **THEN** it SHALL be excluded from the scan

#### Scenario: Java compiled output directories are skipped
- **WHEN** the traversal encounters a directory named `target`, `build`, `out`, `.gradle`, or `.mvn`
- **THEN** the directory and all its contents SHALL be skipped entirely

#### Scenario: Java class files are excluded
- **WHEN** a file has the extension `.class`
- **THEN** that file SHALL be excluded from the scan

#### Scenario: Python compiled output directories are skipped
- **WHEN** the traversal encounters a directory named `__pycache__`, `dist`, or any directory whose name ends with `.egg-info`
- **THEN** the directory and all its contents SHALL be skipped entirely

#### Scenario: Python bytecode files are excluded
- **WHEN** a file has the extension `.pyc`, `.pyo`, or `.pyd`
- **THEN** that file SHALL be excluded from the scan

#### Scenario: Directory name matching is case-insensitive
- **WHEN** a blocked directory name is encountered in any casing (e.g., `Target`, `BUILD`)
- **THEN** it SHALL still be matched and skipped
