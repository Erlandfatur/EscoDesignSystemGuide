# Esco Anti-Slop Playbook (UI, Code, & Copy)

AI coding agents default to generic SaaS aesthetics ("AI UI slop") and robotic microcopy that directly contradict Esco's design language (**quiet operational clarity**). Use this playbook to catch and eliminate slop before code review.

---

## 1. Visual & Aesthetic Slop

| Slop Pattern | Why It Fails Esco | Esco Fix |
| --- | --- | --- |
| **Navy paint everywhere** (navy page headers, navy KPI tiles, navy card borders, navy toolbar strips) | Breaks *Navy is scarce*. When everything is navy, users cannot tell what is clickable. | Dark neutral text (`--fg: #393939`) on white/muted surfaces. Reserve `#00467F` strictly for: 1 primary button, active nav/tab, links, and focus rings. |
| **Gradients & glassmorphism** (`bg-gradient-to-r`, `backdrop-blur`, translucent pastel cards) | Competes with dense operational data; breaks *Calm beats clever*. | Solid white (`--bg`), quiet gray (`--muted`, `--surface-2`), and 1px `--border` hairlines. |
| **Card-in-card nesting** (wrapping every form group or metadata block in `rounded-xl border shadow-md`) | Visual noise without meaning; breaks *Structure before decoration*. | Group static sections with `--sp-5` (24px) spacing and 1px `--border` dividers. Use `--radius-card` (10px) cards only for selectable, draggable, or repeatable records. |
| **Heavy shadows on resting elements** (`shadow-md`, `shadow-lg` on cards/panels) | Creates false elevation hierarchy. | Default sections are flat (`none`). Resting record cards use `--shadow-sm` only. `--shadow-lg` is reserved exclusively for floating popovers, menus, and dialogs. |
| **Pill-shaped buttons** (`rounded-full` on `<button>`) | Breaks shape recognition — in Esco, `20px` pill radius means read-only status/chip. | Standard buttons use `--radius-field` (`8px`); compact buttons use `--radius-control` (`6px`). |
| **Blue hover backgrounds** (`hover:bg-blue-50`) | Blurs hover with selection. | Hover is always quiet gray (`--muted`, `--row-hover`) or `--border-hover`. Soft blue (`--row-sel`, `--primary-50`) is reserved for **selected** state + check/text cue. |
| **Decorative animations & loops** (entrance fade-ins on every list item, pulsing badges, bouncing icons) | Wastes attention on daily operational tools. | Motion answers user actions only (`120-200ms ease` for state changes; `320ms cubic-bezier(.22,1,.36,1)` for dialogs/reveals). Zero nonessential motion under `prefers-reduced-motion: reduce`. |
| **Emoji or mixed icon styles** (🚀 in headers, filled Heroicons + Lucide outlines) | Looks amateur and breaks visual cohesion. | Single Lucide-style outline icon family ONLY, `stroke-width: 1.9` on 24px grid, round caps/joins, inheriting text color (`14px` in buttons, `16px` web default). |

---

## 2. Structural & Behavioral Slop

| Slop Pattern | Why It Fails Esco | Esco Fix |
| --- | --- | --- |
| **Multiple primary buttons** (e.g., both `Save draft` and `Close order` filled navy) | Forces user to guess what the screen expects next. | Strictly **one** filled `.btn-primary` (or `.btn-solid-danger` inside a confirmation modal) per action region. |
| **Hover-only actions** (`opacity-0 group-hover:opacity-100`) | Unusable on touch/tablet and forces mouse hunting. | Every control is visible at rest. For single-destination table rows, make the row (or record number) the route — no eye icon or kebab button on every row. |
| **Deleting fields to "make it clean"** | Leaves engineers and coordinators missing critical data. | Reorganize, group, and use progressive disclosure (`Show 5 more details`). Keep every business field reachable. |
| **Repeating statuses or KPIs** (status shown in header, banner, AND metadata row) | Makes users compare duplicates and distrust the screen. | Show each fact once in its strongest location. |
| **Shrinking table fonts to avoid scrolling** (`text-[10px]`, `text-xs` tables) | Violates readability and 11.5px floor. | Keep `13.5px` body cells (`13px` in Service Report register) and scroll horizontally inside `.table-scroll` (`tabIndex={0}`, `role="region"`). |
| **Stacking unrelated subtext in table cells** | Destroys vertical column scanning. | One principal value per cell. Put secondary details on the detail view. |
| **Nested overlays** (modal opening another modal, popover inside popover) | Disorienting focus traps. | Replace content in place as a child view with a visible Back control, or expand inline. |
| **Read-only status styled like a dropdown** | Misleads users into clicking non-interactive pills. | Read-only status = `.pill` (`22px`, `20px` radius, no chevron). Clickable status = `<button className="statectl" aria-haspopup="menu">` (`28px`, `6px` radius, trailing chevron). |
| **Destructive "cleanup" redesign (UX regression)** | Breaks working features, deletes filters/fields/shortcuts, or resets selection/URL state while solving a new UI request. | Run the 5-point Existing-Value Inventory first (`references/foundations/ux-hierarchy-and-non-regression.md`). Solve the new problem non-regressively — preserve every working capability and interaction model. |
| **Click-tax inflation** | Turns a fast 1-click workflow into a multi-step modal or adds confirmations to safe, reversible actions. | Keep frequent actions direct and 1-click; reserve confirmation dialogs strictly for destructive/irreversible actions. |
| **Flat visual hierarchy** | Uses uniform `16px` gaps everywhere or makes field labels larger/darker than data values, forcing slow reading. | Enforce >= 2x proximity ratio (`4–8px` inner vs `24px` section gap) and pair `--fg` values ahead of quieter `--fg-3`/`--fg-4` labels and metadata. |

---

## 3. Code & Architecture Slop

| Slop Pattern | Esco Fix |
| --- | --- |
| Hardcoded hex (`#00467F`, `#393939`, `#2563EB`) in `.tsx`/`.css` | Always reference `var(--primary)`, `var(--fg)`, or Esco-mapped Tailwind tokens. Raw hex lives ONLY in `styles/tokens.css` (and `lib/tokens.ts` for charts/canvas). |
| Tailwind default palette (`bg-blue-600`, `text-slate-600`, `border-gray-200`) | Map Tailwind to Esco variables via `assets/tailwind-v4-theme.css` or `assets/tailwind-v3-preset.ts`. |
| Module-prefixed component duplicates (`ScheduleButton.tsx`, `.sr-custom-modal`) | Reuse shared `components/ui/Button.tsx`, `Dialog.tsx`, `StatusPill.tsx`. Module folders only compose. |
| `"use client"` at top of `page.tsx` or `layout.tsx` | Keep routes/layouts/shells as Server Components. Push `"use client"` to the smallest interactive leaf. |
| Runtime CSS-in-JS (`styled-components`, `@emotion/*`) | Banned — breaks Server Components and duplicates the token layer. |
| `<div onClick>` / `<span onClick>` / `<button>` without `type` | Real `<button type="button">` or `<a href>`. Native `<dialog>` + `showModal()` with focus restore. |
| `outline: none` / `outline-none` killing keyboard focus | Never suppress `:focus-visible`. Global `:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }` stays intact; inputs use inset `box-shadow: 0 0 0 2px var(--primary)`. |
| Per-component status color `switch` statements | Centralize all status mappings in `familyOf(label)` -> 5 families (`issued`, `approved`, `revision`, `rejected`, `pending`). |

---

## 4. Copywriting & Microcopy Slop

Write like a **calm, competent colleague**: plain words, short sentences, active voice, sentence case, and Esco's exact vocabulary.

### Retired & Forbidden Terms (Always Replace)

| Never Write (Slop / Legacy) | Write Instead (Esco Standard) | Reason |
| --- | --- | --- |
| `Job detail` | `Schedule detail` | Legacy label retired everywhere |
| `Edit` (for changing an existing report) | `Update` | One verb per intent across all views |
| `Delete schedule` | `Cancel schedule` | Schedules are cancelled; Work Orders return to Pending |
| `Comments`, `Notes` (closing a schedule) | `Remarks` | Shared free-text field name |
| `All`, `Everything` (entity scope) | `All entities` | Standard first option in entity scope selectors |
| `Fit`, `Zoom to fit` (document viewer) | `Whole page`, `Fit width` | Official document viewer fit modes |
| `Submit`, `OK`, `Yes`, `Click here` | Verb + result: `Save schedule`, `Apply filters`, `Export to Excel`, `Cancel schedule` | Button labels must state the exact outcome |
| `Export To Excel` (Title Case) | `Export to Excel` (Sentence case) | Sentence case on all titles, buttons, tabs, labels, and column headers |
| `Invalid input detected` | `Enter a date after the start date` | Say what to fix in plain words |
| `Error! Something went wrong!!` | `The report didn't save. Try again.` | Calm, no exclamations, state what happened + next step |
| `Placeholder as label` (`<input placeholder="Customer name" />` without `<label>`) | Visible `<label>` above input; placeholder is an example only | Placeholders vanish when typing |
| Subtitle under a dialog title | Concise single title; put account/date/count in `.mb` body | Keeps modal header scannable |
| Promotional AI filler (`"Seamlessly manage..."`, `"Unlock insights..."`, `"No data yet! Let's get started!"`) | Plain operational fact + action (`"No service reports for this day. Create one from a schedule."`) | Respects daily operators' time |

### Formatting Standards

- **Dates**: `12 Oct 2026` (day, short month, year). Ranges: `1–14 Oct 2026` (en dash).
- **Times**: 24-hour with spaced en dash: `09:00 – 11:30`.
- **Counts inside actions**: `Export selected (3)`, `Download 3 reports`.
- **Pagination results**: `Showing 1–25 of 312`.
- **Numbers in tables**: `font-variant-numeric: tabular-nums`, right-aligned when compared.
- **Destructive confirmation**: State the record, what happens, and that it cannot be undone (e.g., `"Cancel this schedule? All 4 Work Orders return to Pending. This can't be undone."`). Secondary exit button keeps the record (`Keep schedule`), final button is `.btn-solid-danger` (`Cancel schedule`).

