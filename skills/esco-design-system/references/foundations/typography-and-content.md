# Typography, Content & Writing (Web)

## Typeface & Web Scale

One family across every Esco web product: **Noto Sans** (loaded via `next/font/google`, weights `400`, `500`, `600`, CSS variable `--font-noto`). No second UI font. Hierarchy comes from size and weight, never from color or decorative typefaces.

| Role | Token | Size | Weight | Use |
| --- | --- | --- | --- | --- |
| Page title | `--fs-page` | `19px` | `400` | Strictly one per page — calm operational title, not promotional |
| Section / dialog title | `--fs-section` | `16px` | `500–600` | Content groups, modal headers |
| Card title | `--fs-card` | `14px` | `600` | Record identity on cards |
| Body | `--fs-body` | `13.5px` | `400–500` | Prose, table cells, inputs, standard buttons |
| Secondary | `--fs-sub` | `12.5px` | `400–600` | Metadata, compact buttons (`.btn-sm`, `.btn-md`) |
| Label | `--fs-label` | `12px` | `600` | Form label directly above input |
| Help / caption | `--fs-help` | `11.5px` | `400` | Helper notes, captions, status pills (**minimum for meaningful text**) |
| Micro | `--fs-micro` | `11px` | `600` | Structural flags & micro-labels only (never essential data) |

### Typography Rules
- **Sentence case everywhere**: Titles, buttons, tabs, form labels, and table column headers. Avoid ALL CAPS except existing compact structural flags.
- **Tabular figures (`font-variant-numeric: tabular-nums`)**: Mandatory for dates, times, durations, counts, and numeric table columns so numbers align vertically.
- **Minimum 11.5px**: Never shrink font size to cram columns into narrow viewports; let tables scroll horizontally or layouts reflow.
- **No blind truncation**: Only apply `text-overflow: ellipsis` when the full value is accessible via detail screen, `title`, or accessible label.

---

## Voice, Tone & Product Vocabulary

Write like a **calm, competent colleague**: plain words, short sentences, active voice, and Esco's exact domain terms.

| Principle | Avoid | Write |
| --- | --- | --- |
| Say the result | `Submit` | `Save schedule` |
| Plain words | `Invalid input detected` | `Enter a date after the start date` |
| Sentence case | `Export To Excel` | `Export to Excel` |
| Concise | `Click here in order to apply the selected filters` | `Apply filters` |
| Calm | `Error! Something went wrong!!` | `The report didn't save. Try again.` |

### Mandatory Esco Vocabulary (Glossary)

| Use | Never Use | Why |
| --- | --- | --- |
| `Schedule detail` | `Job detail` | Legacy label retired everywhere |
| `Update` | `Edit` | One verb for changing an existing report |
| `Cancel schedule` | `Delete schedule` | Schedule is cancelled; Work Orders return to Pending |
| `Remarks` | `Comments`, `Notes` | Shared free-text field when closing a schedule |
| `All entities` | `All`, `Everything` | Standard first option of every entity scope filter |
| `Whole page`, `Fit width` | `Fit`, `Zoom to fit` | The two document viewer fit modes |

### Shared Design Brief Vocabulary (Avoid Misinterpretation)
- **"Make it clean"** = more whitespace, tighter alignment, hairline dividers, fewer competing colors (NOT deleting fields).
- **"Minimalist"** = every element earns its place, one accent, flat surfaces (NOT tiny text or low contrast).
- **"Card"** = repeatable/selectable record with white surface and `10px` radius (NOT a box around every section).
- **"Subtle hover"** = light gray fill (`--row-hover`) or `--border-hover` (NOT blue background).
- **"Selected"** = pale blue fill (`--row-sel` / `--primary-50`) + text/icon cue (NOT thick blue outline).

---

## Button Labels, Messages & Formatting

### Buttons & Dialogs
- Start buttons with a **verb + result**: `Save schedule`, `Apply filters`, `Back to calendar`.
- Keep counts inside the action label: `Export selected (3)`, `Download 3 reports`.
- Never use a placeholder as a label.
- Never add a subtitle under a dialog title; place account, date, and counts inside the dialog body (`.mb`).

### Message Patterns

| Situation | Pattern | Example |
| --- | --- | --- |
| Field error | State what to fix | `Enter an email address, like name@company.com` |
| Action failed | What happened. What to do. | `The report didn't send. Check the connection and try again.` |
| Destructive confirm | What happens. That it cannot be undone. | `Cancel this schedule? All 4 Work Orders return to Pending. This can't be undone.` |
| Empty (first use) | What appears here. How to start. | `No service reports for this day. Create one from a schedule.` |
| Empty (filtered) | Nothing matches. Reset action. | `No service report matches this filter. Clear the search or reset filters.` |
| Success toast | Brief past-tense result | `Report sent to customer` |

### Dates, Times & Numbers
- **Date**: `12 Oct 2026` (day, short month, year).
- **Date range**: `1–14 Oct 2026` (en dash).
- **Time (24-hour)**: `09:00 – 11:30` (en dash with spaces).
- **Pagination results**: `Showing 1–25 of 312`.
- **Compared numbers in tables**: Right-aligned, `tabular-nums`, comma separators (`1,204`).

