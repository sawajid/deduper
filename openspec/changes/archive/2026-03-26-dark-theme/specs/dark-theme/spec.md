## ADDED Requirements

### Requirement: All UI surfaces use a dark colour scheme by default
The application SHALL render all content areas (scan panel, results, history, compare, settings) with dark backgrounds and light text without any user configuration.

#### Scenario: App loads for the first time
- **WHEN** the application window opens
- **THEN** the background is dark and all text is light-coloured

#### Scenario: All panels are dark
- **WHEN** the user navigates between the Scan, History, Compare, and Settings tabs
- **THEN** every panel displays a consistent dark background with no light-coloured surfaces

### Requirement: All colour values are defined as CSS custom properties
The stylesheet SHALL define all colours as CSS custom properties on `:root` with no hardcoded colour values remaining in component rules.

#### Scenario: Developer changes a surface colour
- **WHEN** a developer updates a `--token` value in the `:root` block
- **THEN** the change is reflected everywhere that token is used without editing individual component rules

### Requirement: Text remains legible against dark backgrounds
All text SHALL maintain a contrast ratio of at least 4.5:1 against its background (WCAG AA).

#### Scenario: Primary text on surface background
- **WHEN** primary text (`--text`) is rendered on a card background (`--bg-surface`)
- **THEN** the contrast ratio is at least 4.5:1

### Requirement: Interactive elements adapt to the dark theme
Buttons, inputs, selects, and action buttons SHALL use dark-theme-appropriate colours for their default, hover, and disabled states.

#### Scenario: Text input is focused
- **WHEN** the user clicks into a text input
- **THEN** the input background remains dark and the text is readable

#### Scenario: Disabled button state
- **WHEN** a button is disabled
- **THEN** it is visually distinct from enabled buttons but not bright white
