## ADDED Requirements

### Requirement: Results view offers Save to History action
After a scan completes and results are displayed, the application SHALL provide a "Save to History" button that persists the scan to the local history store.

#### Scenario: Save to History button is visible in results view
- **WHEN** a scan completes and the results view is shown
- **THEN** a "Save to History" button SHALL be present alongside other results view actions

#### Scenario: Save to History button is not shown during an active scan
- **WHEN** a scan is in progress
- **THEN** the "Save to History" button SHALL NOT be visible
