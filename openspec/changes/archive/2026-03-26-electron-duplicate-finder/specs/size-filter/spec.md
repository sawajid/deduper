## ADDED Requirements

### Requirement: User can set a minimum file size filter
The application SHALL allow the user to specify a minimum file size, and files smaller than this threshold SHALL be excluded from duplicate analysis.

#### Scenario: Files below minimum size are excluded
- **WHEN** the user sets a minimum size of N bytes and a scanned file is smaller than N bytes
- **THEN** that file SHALL be excluded from both the hashing phase and the results

#### Scenario: Minimum size of zero disables the lower bound
- **WHEN** the minimum size is set to 0 (or left blank)
- **THEN** no lower bound is applied and all files pass the size filter

### Requirement: User can set a maximum file size filter
The application SHALL allow the user to specify a maximum file size, and files larger than this threshold SHALL be excluded from duplicate analysis.

#### Scenario: Files above maximum size are excluded
- **WHEN** the user sets a maximum size of N bytes and a scanned file is larger than N bytes
- **THEN** that file SHALL be excluded from both the hashing phase and the results

#### Scenario: No maximum size disables the upper bound
- **WHEN** the maximum size field is empty or not set
- **THEN** no upper bound is applied and all files pass the size filter

### Requirement: Size filter accepts human-readable units
The application SHALL accept size inputs in bytes, KB, MB, and GB units.

#### Scenario: User enters size in MB
- **WHEN** the user enters "10 MB" as the minimum size
- **THEN** the filter SHALL treat this as 10,485,760 bytes

### Requirement: Invalid size filter values are rejected
The application SHALL validate size filter inputs and display an error for invalid values.

#### Scenario: Negative size value is rejected
- **WHEN** the user enters a negative number for minimum or maximum size
- **THEN** the application SHALL display a validation error and SHALL NOT start the scan

#### Scenario: Minimum greater than maximum is rejected
- **WHEN** the minimum size is greater than the maximum size
- **THEN** the application SHALL display a validation error and SHALL NOT start the scan
