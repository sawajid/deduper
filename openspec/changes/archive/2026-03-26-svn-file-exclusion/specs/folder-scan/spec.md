## ADDED Requirements

### Requirement: SVN metadata directories are excluded from scanning
The application SHALL automatically skip `.svn` directories and all their contents during recursive traversal.

#### Scenario: .svn directory is skipped entirely
- **WHEN** the traversal encounters a directory named `.svn`
- **THEN** the directory and all its contents SHALL be skipped without entering

#### Scenario: Nested .svn directories in older SVN working copies are skipped
- **WHEN** traversal enters a subdirectory of an SVN working copy that contains its own `.svn` metadata directory (pre-SVN 1.7 layout)
- **THEN** each `.svn` directory encountered SHALL be skipped entirely at every level of the tree
