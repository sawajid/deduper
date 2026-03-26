## Context

The current stylesheet hardcodes light colours throughout (`#fff`, `#f5f5f5`, `#ddd`, `#333`, etc.) while the tab bar is already dark (`#1e1e2e`). This creates an inconsistent half-dark appearance. All colour tokens need to be centralised and replaced with a coherent dark palette.

## Goals / Non-Goals

**Goals:**
- Consistent dark appearance across every surface
- All colours defined as CSS custom properties on `:root` — single place to change values
- No JS required

**Non-Goals:**
- Light theme toggle (dark is the only theme)
- System `prefers-color-scheme` media query support
- Per-component theming or CSS-in-JS

## Decisions

**1. CSS custom properties on `:root`**

All colour values become `var(--token)` references. The `:root` block sets dark defaults. This is the simplest approach: no JS, no class toggling, one source of truth.

Alternative considered: separate `dark.css` file — adds load complexity for no benefit when dark is the only theme.

**2. Dark palette tokens**

| Token | Value | Usage |
|---|---|---|
| `--bg` | `#1a1a2e` | Page background |
| `--bg-surface` | `#16213e` | Cards, panels, inputs |
| `--bg-surface-2` | `#0f3460` | Group headers, hover states |
| `--bg-input` | `#1e2a45` | Text inputs, selects |
| `--border` | `#2a3a5c` | All borders |
| `--text` | `#e0e0e0` | Primary text |
| `--text-muted` | `#8892a4` | Secondary text, meta |
| `--accent` | `#0078d4` | Buttons, active tab underline (kept) |
| `--accent-hover` | `#005fa3` | Button hover |
| `--danger` | `#e74c3c` | Delete, error text |
| `--danger-bg` | `#2d1515` | Error backgrounds |
| `--warning-bg` | `#2a2000` | Warning banner background |
| `--warning-border` | `#5a4400` | Warning banner border |
| `--warning-text` | `#ffd166` | Warning banner text |
| `--success-text` | `#4caf50` | Success messages |
| `--tab-bar` | `#0d0d1a` | Tab bar background |

**3. Keep accent blue (`#0078d4`)**

The Windows-style blue accent on buttons and the active tab is recognisable and works well against dark backgrounds. No need to change it.

## Risks / Trade-offs

- [Hardcoded colours in HTML inline styles] → `sort-bar` has `style="display:none"` — this is a display toggle, not a colour, so it's unaffected
- [Contrast ratios] → `--text` (`#e0e0e0`) on `--bg-surface` (`#16213e`) gives ~9:1 — well above WCAG AA
