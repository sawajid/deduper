## ADDED Requirements

### Requirement: Application has a custom icon in the taskbar and title bar
The application window SHALL display a custom icon (not the default Electron icon) in the Windows taskbar, Alt+Tab switcher, and window title bar.

#### Scenario: App window is open
- **WHEN** the application window is visible
- **THEN** the taskbar button and title bar show the custom Deduper icon, not the default Electron diamond

### Requirement: Installer and executable use the custom icon
The Windows installer (NSIS) and the installed executable SHALL use the custom icon.

#### Scenario: Installer is run
- **WHEN** the user runs the generated NSIS installer
- **THEN** the installer window displays the custom icon

#### Scenario: Installed executable in Explorer
- **WHEN** the user browses to the installed Deduper.exe in Windows Explorer
- **THEN** the file shows the custom icon

### Requirement: Icon assets are generated from an SVG source
The project SHALL include an SVG source file and a build script that generates PNG and ICO assets from it.

#### Scenario: Developer runs the icon build script
- **WHEN** `node scripts/build-icon.js` is executed
- **THEN** `assets/icon.png` (256×256) and `assets/icon.ico` (multi-resolution: 16, 32, 48, 64, 128, 256) are created or overwritten

### Requirement: Icon is legible at small sizes
The icon SHALL remain recognisable at 16×16 pixels (Windows taskbar small-icon mode).

#### Scenario: Icon at 16×16
- **WHEN** the icon is rendered at 16×16
- **THEN** the primary shape is distinguishable and the icon does not appear as an indistinct blob
