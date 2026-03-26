## Context

The existing duplicate-finder app detects content duplicates via SHA-256 hashing. This change adds a second detection mode: name-based grouping, where files sharing the same filename (case-insensitive) are surfaced regardless of content. The feature is controlled by a UI toggle so users can opt into it without disrupting the default content-duplicate workflow. Both modes can produce results in the same scan run.

## Goals / Non-Goals

**Goals:**
- Add a "Find name duplicates" toggle to the scan configuration UI
- When enabled, group files by normalized (lowercased) filename after the traversal phase
- Display name-duplicate groups in a clearly separated section from content-duplicate groups
- Update the results summary to include name-duplicate counts

**Non-Goals:**
- Fuzzy or similarity-based name matching (exact normalized match only)
- Comparing file extensions separately from the full filename
- Merging name-duplicate groups with content-duplicate groups

## Decisions

**1. Detection runs as a second pass over the already-traversed file list**
The traversal result (list of `{ path, size, name }` objects) is already collected for content detection. Name detection simply re-groups that list by `path.basename(f).toLowerCase()` — no additional I/O required.

**Alternative considered**: A separate traversal pass for name detection. Rejected — redundant I/O, and keeping one traversal keeps the scan pipeline simple.

**2. Name comparison is case-insensitive, full filename including extension**
`Report.pdf` and `report.PDF` are the same name on Windows (case-insensitive FS). Extension is included: `data.csv` and `data.txt` are different names.

**3. Results are returned as two separate arrays over IPC**
The main process returns `{ contentDuplicates: [...], nameDuplicates: [...] }`. The renderer handles them independently in two collapsible sections.

**Alternative considered**: A unified type field per group. Rejected — complicates renderer logic and makes the separation less obvious in the UI.

**4. Toggle state is part of the scan request payload, not a global setting**
The flag is sent with each scan invocation (`{ folder, minSize, maxSize, findNameDuplicates: bool }`). This keeps scan config self-contained and stateless on the main process side.

## Risks / Trade-offs

- **Large flat directories with many same-named files**: Name grouping is O(n) over file count — negligible cost, but groups could be very large (e.g., thousands of `Thumbs.db` entries). → Mitigation: OS/system file blocklist already filters common system filename noise; consider sorting groups by count descending in the UI.
- **Results view complexity**: Two sections increase UI surface area. → Mitigation: Collapsible sections with counts in headers keep the view manageable when only one type has results.
