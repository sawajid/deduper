## ADDED Requirements

### Requirement: Global ignore list extensions are excluded during traversal
The application SHALL exclude any file whose extension (case-insensitive) matches an entry in the global ignore list, applied during traversal before any other processing.

#### Scenario: File with globally ignored extension is excluded from scan
- **WHEN** the global ignore list contains `.tmp` and the traversal encounters `cache.tmp`
- **THEN** `cache.tmp` SHALL be skipped and SHALL NOT be passed to the size filter or hashing pipeline

#### Scenario: Extension matching is case-insensitive
- **WHEN** the global ignore list contains `.tmp` and the traversal encounters `Cache.TMP`
- **THEN** `Cache.TMP` SHALL be excluded from the scan
