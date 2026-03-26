## MODIFIED Requirements

### Requirement: History is persisted across application restarts
Saved scan history SHALL survive closing and reopening the application. History data SHALL be stored at the path configured in app settings, defaulting to `app.getPath('userData')/scan-history` when no preference has been set.

#### Scenario: History is present after restart
- **WHEN** the user saves a scan, closes the application, and reopens it
- **THEN** the saved scan SHALL appear in the History view

#### Scenario: History is stored at the user-configured path
- **WHEN** the user has set a custom history storage path in Settings
- **THEN** all scan NDJSON files and `index.json` SHALL be written to and read from that configured path

#### Scenario: History falls back to default path when no preference is set
- **WHEN** no history path preference has been saved
- **THEN** history data SHALL be stored in `app.getPath('userData')/scan-history`
