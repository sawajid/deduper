## 1. Define CSS Custom Properties

- [x] 1.1 Add `:root` block at the top of `style.css` with all dark-theme colour tokens: `--bg`, `--bg-surface`, `--bg-surface-2`, `--bg-input`, `--border`, `--text`, `--text-muted`, `--accent`, `--accent-hover`, `--danger`, `--danger-bg`, `--warning-bg`, `--warning-border`, `--warning-text`, `--success-text`, `--tab-bar`

## 2. Restyle Base and Layout

- [x] 2.1 Replace `body` background (`#f5f5f5`) and color (`#222`) with `var(--bg)` and `var(--text)`
- [x] 2.2 Replace tab bar background (`#1e1e2e`) with `var(--tab-bar)`
- [x] 2.3 Replace `.tab` color (`#aaa`) with `var(--text-muted)` and hover/active colours with `var(--text)` and `var(--accent)`

## 3. Restyle Inputs and Buttons

- [x] 3.1 Replace all input borders (`#ccc`), backgrounds (`#fff`), and text with `var(--border)`, `var(--bg-input)`, `var(--text)`
- [x] 3.2 Replace select background and border with `var(--bg-input)` and `var(--border)`
- [x] 3.3 Replace primary button background (`#0078d4`) / hover with `var(--accent)` / `var(--accent-hover)`
- [x] 3.4 Replace disabled button background (`#aaa`) with a dark muted value
- [x] 3.5 Replace cancel/new-scan button background (`#555`) and hover (`#333`) with darker surface tokens
- [x] 3.6 Replace `.btn-action` background (`#f0f0f0`), color (`#333`), border (`#ccc`) with dark surface equivalents

## 4. Restyle Results and Groups

- [x] 4.1 Replace `#results-summary` background (`#fff`) and border (`#ddd`) with `var(--bg-surface)` and `var(--border)`
- [x] 4.2 Replace `.group` background (`#fff`) and border (`#ddd`) with `var(--bg-surface)` and `var(--border)`
- [x] 4.3 Replace `.group-header` background (`#eaf3fb`), color (`#004a80`), border (`#c9e2f7`) with dark surface tokens
- [x] 4.4 Replace `.group-files li` border (`#f0f0f0`) with `var(--border)`
- [x] 4.5 Replace `.file-path` color (`#333`) with `var(--text)` and `.file-size` color (`#777`) with `var(--text-muted)`
- [x] 4.6 Replace `.btn-delete` and `.entry-error` hardcoded danger colours with `var(--danger)` and `var(--danger-bg)`

## 5. Restyle Status and Utility Elements

- [x] 5.1 Replace progress count color (`#555`) and spinner border (`#ddd`) with dark tokens
- [x] 5.2 Replace `#no-dupes` and `.empty-state` color (`#555`, `#777`) with `var(--text-muted)`
- [x] 5.3 Replace `#save-status` color (`#555`) with `var(--text-muted)`
- [x] 5.4 Replace `.section-heading` color (`#333`) with `var(--text)`
- [x] 5.5 Replace path-error banner background (`#fff3cd`), border (`#ffc107`), text (`#856404`) with `var(--warning-bg)`, `var(--warning-border)`, `var(--warning-text)`
- [x] 5.6 Replace `.success-msg` color (`#155724`) with `var(--success-text)`
- [x] 5.7 Replace `.section-hint` color (`#666`) with `var(--text-muted)`

## 6. Restyle History, Compare, and Settings

- [x] 6.1 Replace `.history-row` background (`#fff`) and border (`#ddd`) with dark surface tokens
- [x] 6.2 Replace `.history-meta` and `.compare-hint` colors (`#777`, `#555`) with `var(--text-muted)`
- [x] 6.3 Replace `.compare-check-row` background (`#fff`) and border (`#ddd`) with dark surface tokens
- [x] 6.4 Replace `.compare-warning` background (`#fff8e1`), border (`#ffe082`), text (`#7a5c00`) with warning tokens
- [x] 6.5 Replace `.ignored-type-chip` background (`#eef2f7`), border (`#c9d6e8`), color (`#2c4a7a`) with dark surface tokens
- [x] 6.6 Replace `.ignored-type-row` border (`#f0f0f0`) with `var(--border)`
- [x] 6.7 Replace `.btn-ignore` and `.btn-ignore-remove` hardcoded colours with dark-appropriate equivalents
- [x] 6.8 Replace `#sort-bar` color (`#555`) and select background (`#fff`) with `var(--text-muted)` and `var(--bg-input)`
