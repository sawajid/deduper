## ADDED Requirements

### Requirement: User can configure the history storage location
The application SHALL provide a Settings panel where the user can set the folder path used to store scan history data.

#### Scenario: Settings panel is accessible from the main UI
- **WHEN** the user clicks the Settings navigation item
- **THEN** the Settings panel SHALL open showing the current history storage path

#### Scenario: User can change the history storage path via folder picker
- **WHEN** the user clicks "Browse" in the Settings panel
- **THEN** the OS native folder picker SHALL open and allow the user to select any accessible local directory

#### Scenario: Selected path is saved as the new history location
- **WHEN** the user confirms a new folder in the picker
- **THEN** the application SHALL save the selected path to `settings.json` and use it as the history storage root for all subsequent operations

#### Scenario: Path change does not migrate existing history data
- **WHEN** the user changes the history storage path
- **THEN** the application SHALL display an informational message that existing history at the previous location has not been moved and remains accessible only if the user manually moves the files

### Requirement: History storage path defaults to app userData on first launch
The application SHALL use `app.getPath('userData')/scan-history` as the history storage location when no user preference has been saved.

#### Scenario: Default path is used when no setting exists
- **WHEN** the application starts for the first time and no `historyPath` preference is set
- **THEN** history operations SHALL use the default `app.getPath('userData')/scan-history` directory

#### Scenario: Default path is shown in Settings panel
- **WHEN** the user opens Settings for the first time
- **THEN** the current history path field SHALL display the default path

### Requirement: Configured path is validated for accessibility
The application SHALL validate that the configured history storage path is accessible and writable before accepting it.

#### Scenario: Unwritable path is rejected
- **WHEN** the user selects a path that is read-only or to which the app lacks write permission
- **THEN** the application SHALL display an error and SHALL NOT save the path as the new history location

#### Scenario: Inaccessible path on startup triggers a warning
- **WHEN** the application starts and the configured history path does not exist or is not accessible
- **THEN** the application SHALL display a persistent warning banner prompting the user to reconfigure the history location in Settings

### Requirement: App preferences survive application restarts
Settings saved by the user SHALL persist across application close and reopen.

#### Scenario: History path preference is retained after restart
- **WHEN** the user sets a custom history path, closes the application, and reopens it
- **THEN** the previously configured path SHALL still be the active history storage location
