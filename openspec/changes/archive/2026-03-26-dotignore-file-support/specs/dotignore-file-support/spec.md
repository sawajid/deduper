## ADDED Requirements

### Requirement: Ignore files are discovered during traversal
The application SHALL check each directory it visits for files matching the pattern `.*ignore` (name starts with a dot and ends with `ignore`) and read their contents before processing that directory's entries.

#### Scenario: .gitignore is discovered and read
- **WHEN** the traversal enters a directory containing a `.gitignore` file
- **THEN** the patterns in `.gitignore` SHALL be loaded and applied to entries in that directory and all its descendants

#### Scenario: Multiple ignore files in the same directory are all read
- **WHEN** a directory contains both `.gitignore` and `.npmignore`
- **THEN** patterns from both files SHALL be merged and applied as a combined exclusion rule for that directory scope

#### Scenario: Directories without an ignore file are not affected
- **WHEN** a directory contains no `.*ignore` file
- **THEN** no additional exclusion rules are applied beyond inherited rules from ancestor directories

### Requirement: Ignore patterns are scoped per directory and inherited by descendants
Ignore rules loaded from a `.*ignore` file SHALL apply to the directory containing the file and all its subdirectories. Rules from parent directories SHALL remain active in child directories.

#### Scenario: Pattern in parent directory excludes file in subdirectory
- **WHEN** a `.gitignore` in directory `A` contains the pattern `*.log`
- **THEN** any `.log` file in `A` or any of its subdirectories SHALL be excluded from the scan

#### Scenario: Child directory rules stack on top of parent rules
- **WHEN** directory `A/.gitignore` excludes `*.log` and directory `A/sub/.gitignore` excludes `*.tmp`
- **THEN** within `A/sub/`, both `*.log` and `*.tmp` files SHALL be excluded

### Requirement: Standard gitignore glob pattern syntax is supported
The application SHALL support the following pattern constructs from the gitignore specification:

- `*` matches any sequence of characters within a path segment
- `**` matches across path segments
- `?` matches any single character
- Patterns starting with `!` negate (un-exclude) a previously matched path
- Patterns ending with `/` match directories only

#### Scenario: Wildcard pattern excludes matching files
- **WHEN** an ignore file contains the pattern `*.class`
- **THEN** all files with the `.class` extension in scope SHALL be excluded

#### Scenario: Negation pattern re-includes a previously excluded file
- **WHEN** an ignore file contains `*.log` followed by `!important.log`
- **THEN** files ending in `.log` SHALL be excluded but `important.log` SHALL be included

#### Scenario: Directory-only pattern excludes a directory and its contents
- **WHEN** an ignore file contains the pattern `logs/`
- **THEN** any directory named `logs` in scope SHALL be skipped entirely along with all its contents

### Requirement: Ignored entries are excluded before hashing and name detection
Files and directories matched by an ignore pattern SHALL be excluded during the traversal phase, not after. They SHALL NOT enter the hashing pipeline or name-duplicate grouping.

#### Scenario: Ignored file does not appear in any results
- **WHEN** a file is matched by an active ignore pattern
- **THEN** that file SHALL NOT appear in content-duplicate results or name-duplicate results
