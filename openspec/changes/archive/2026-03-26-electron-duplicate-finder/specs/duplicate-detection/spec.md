## ADDED Requirements

### Requirement: Files are compared by content using hashing
The application SHALL identify duplicate files by comparing their SHA-256 content hashes, not by name or metadata.

#### Scenario: Two files with identical content are flagged as duplicates
- **WHEN** two or more files produce the same SHA-256 hash
- **THEN** they SHALL be grouped together as a duplicate set

#### Scenario: Files with the same name but different content are not duplicates
- **WHEN** two files share the same filename but have different content
- **THEN** they SHALL NOT be grouped as duplicates

### Requirement: Size bucketing is performed before hashing
The application SHALL group files by byte size first and only hash files that share their size with at least one other file.

#### Scenario: Unique-size files are not hashed
- **WHEN** a file has a byte size that no other scanned file shares
- **THEN** that file SHALL be excluded from the hashing phase

#### Scenario: Multiple files sharing the same size are hashed
- **WHEN** two or more files share the same byte size
- **THEN** all such files SHALL be hashed and compared for content equality

### Requirement: Duplicate groups contain at least two files
The application SHALL only surface groups where two or more files are confirmed duplicates.

#### Scenario: Single file after hashing is not shown
- **WHEN** only one file in a size bucket produces a unique hash
- **THEN** that file SHALL NOT appear in the results view

### Requirement: File reading is streamed to manage memory
The application SHALL read file content using streams when computing hashes, not by loading entire files into memory at once.

#### Scenario: Large file hashing does not exhaust process memory
- **WHEN** a file larger than 100 MB is hashed
- **THEN** the process memory usage SHALL NOT spike proportionally to file size
