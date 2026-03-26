## ADDED Requirements

### Requirement: Application menu bar is suppressed
The application SHALL NOT display the default Electron menu bar (File | Edit | View | Window | Help).

#### Scenario: App starts
- **WHEN** the application launches
- **THEN** no menu bar is visible in the application window

#### Scenario: Menu bar is absent on all windows
- **WHEN** any application window is open
- **THEN** no menu bar is rendered for any window
