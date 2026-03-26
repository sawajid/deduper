## ADDED Requirements

### Requirement: Files matched by a discovered ignore file are excluded from scanning
The application SHALL exclude any file or directory that is matched by an active ignore pattern loaded from a `.*ignore` file in an ancestor directory, in addition to the existing static blocklist exclusions.

#### Scenario: File matched by ignore pattern is not scanned
- **WHEN** a `.*ignore` file in an ancestor directory contains a pattern that matches a given file
- **THEN** that file SHALL be excluded from traversal and SHALL NOT be passed to the hashing or name-detection pipeline

#### Scenario: Directory matched by ignore pattern is skipped entirely
- **WHEN** a `.*ignore` file contains a pattern matching a subdirectory (e.g., `logs/`)
- **THEN** the entire subdirectory and all its contents SHALL be skipped without entering
