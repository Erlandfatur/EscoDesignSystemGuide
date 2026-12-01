---
name: esco-design-system
description: >-
  Official Esco Lifesciences Web Design System contract (React, Next.js App Router, TypeScript, CSS Custom Properties, and Tailwind CSS v3/v4).
  Use this skill whenever creating, modifying, styling, refactoring, or auditing ANY Esco web UI — including pages, layouts, registers/tables, forms, dialogs, modals, popovers, menus, buttons, status pills, cards, navbars, sidebars, toolbars, notifications, empty/loading/error states, design tokens, Tailwind theme setup, or interface copy — even if the user does not explicitly mention "design system" or "tokens".
  Enforces quiet operational clarity, scarce navy (#00467F), strict token usage, anti-slop UI/copy rules, WCAG 2.2 AA accessibility, and a mandatory mechanical audit gate before shipping.
---

# Esco Design System (Web — React & Next.js)

Source of truth: [Esco Design System](https://designsystem-pearl.vercel.app/) (`NPD-FSM/styles.css` web contract).

## Precedence & Aesthetic Mandate

When working on an Esco Lifesciences web product, **this skill overrides default LLM aesthetics, generic Tailwind palettes, and general-purpose design skills** (`ui-ux-pro-max`, `frontend-design`, generic `design-system`).

**One-sentence design language — Quiet operational clarity:**
White and very light gray surfaces build the structure (~70% surfaces, ~20% grays). Brand navy (`#00467F`) is scarce (~5%) and marks only what you can act on or where you are. Five soft pastel families communicate record status with dark AA ink. Hierarchy comes from Noto Sans typography, 4px-grid spacing, and 1px `#E2E8F0` hairlines — never from stacked cards, heavy shadows, or gradients.

Users are coordinators, service engineers, support agents, learners, and planners working under time pressure without formal training. Calm, predictable screens are faster and safer than clever ones.

---

## The 7 Design Principles

Apply these before debating layout or styling choices:

1. **Calm beats clever** — Pick the calmest option that works. No gradients, shouting badges (`NEW`, `HOT`, `!!`), or decorative page-load animations. *Check: remove one decoration; if nothing is lost, leave it out.*
2. **Navy is scarce** — `#00467F` means one thing: **you can act here** or **you are here** (primary button, active nav/tab, link, focus ring). Never a page heading, banner background, card fill, or KPI color.
3. **Structure before decoration** — Use whitespace, alignment, and 1px `--border` hairlines before boxes. Cards (`10px` radius) are only for records a user can select, drag, or repeat — never wrap static sections in nested cards.
4. **Reorganize, never remove** — "Make it clean" means better grouping, ordering, and progressive disclosure, never deleting business fields.
5. **Show each fact once** — Every status or value lives in its strongest place once. Repeating a status in adjacent bands creates noise and distrust.
6. **Visible before hover** — Every action has a visible shape, label, chevron, or underline at rest. Hover only confirms. Never hide row actions behind hover.
7. **One primary action** — Every page header, dialog footer, or form step has **exactly one** filled navy primary button. Everything else is secondary, ghost, or a link.

---

## 10 Non-Negotiable Code Review Rules

A pull request that violates any of these is rejected:

1. **Reuse `components/ui/`** — Never write a module-prefixed copy of an existing shared component. Module folders only compose.
2. **Zero raw values in components** — No hardcoded hex/rgb/hsl colors, magic px values, raw Tailwind default palette classes (`bg-blue-600`, `text-gray-400`), or font names in components. Reference Esco tokens only.
3. **One filled primary per action region** — Page header, dialog footer, or form step.
4. **Real semantic elements** — Use `<button type="button">`, `<a href>`, `<dialog>` with `showModal()`. Never clickable `<div>` or `<span>`.
5. **Status is a pill with text** — Map business words to the 5 families in one helper (`familyOf()`). Color is never the sole cue.
6. **Nothing hover-only** — Never hide controls with `opacity-0 group-hover:opacity-100` or similar.
7. **Every icon-only control is named** — Mandatory `aria-label` (describing the result) + `title` tooltip. Universal actions only (search, close, refresh, settings).
8. **Never shrink text to fit** — Meaningful web text never drops below `11.5px` (`--fs-help`). Let tables scroll horizontally and layouts reflow.
9. **Never drop business data** — Regroup or place secondary details behind disclosure.
10. **Exceptions are documented beside the code** — Small, reversible, with rationale in code comment and PR `Exceptions (and why)` section.

---

## UX Excellence, Visual Hierarchy & Non-Regression

Token compliance alone is not good UX. Every change must pass both **Non-Regression** and **3-Second Visual Hierarchy**:

### Non-Regression UX (Preserve Existing Value)
- **Solve the new problem without breaking or degrading working functionality.** Before editing an existing screen, inventory its current **business fields, actions, filters/sorts, URL/prop contracts, keyboard paths, and edge states** (loading, empty, error, disabled).
- **Preserve muscle memory & task efficiency**: Never silently remove working controls/fields to "make it cleaner", break selection/pagination persistence, alter an existing interaction model without explicit approval, or add unnecessary clicks/modals to fast 1-click workflows.
- **Prefer surgical, additive improvements**: Reorganize via grouping, spacing, hierarchy, and progressive disclosure while keeping existing working behavior 100% intact.

### Visual Hierarchy (The 3-Second Scan Test)
Operators must identify **where they are, the primary value, the status, and the next action** within 3 seconds using Esco's 5 ordered levers:
1. **Scan order**: Page identity top-left (`--fs-page`), scope + single primary CTA top-right, status & primary values first, secondary metadata & disclosures below.
2. **Proximity contrast (>= 2x ratio)**: Never use uniform spacing everywhere — keep outer section gaps (`--sp-5` 24px) at least 2x–3x larger than inner related gaps (`--sp-1`/`--sp-2` 4–8px).
3. **Type + ink contrast**: Primary values lead in `--fg` (`#393939`) with stronger weight/size; labels and metadata step down cleanly to `--fg-2`/`--fg-3` (`#4D4D4F`/`#616161`) and `--fg-4` for nulls. On read-only detail views, values must read stronger than their labels.
4. **Surface restraint**: Maximum 2 elevation planes at once; separate sections with whitespace + 1px `--border` hairlines before reaching for cards.
5. **Single focal point**: One filled `#00467F` action and one status pill per record — quiet neutral surroundings prevent visual competition.

Full guide: `references/foundations/ux-hierarchy-and-non-regression.md`.

---

## Anti-Slop Intercept Table

Catch default LLM habits before writing a single line of code (full catalog: `references/anti-slop-playbook.md`):

| Default AI Slop Habit | Mandatory Esco Standard |
| --- | --- |
| `bg-blue-600`, `#2563EB`, `text-slate-500`, `bg-[#...]` | Esco tokens only: `var(--primary)` / `bg-primary`, `var(--fg-3)` / `text-fg-3` |
| Gradient headers, glowing drop shadows, `NEW`/`HOT` badges | Flat `--bg` / `--muted`, `--shadow-sm` at rest, `--shadow-lg` only for floating overlays |
| Nested rounded-xl cards around every form section | Whitespace + 1px `--border` hairline for sections; `10px` cards only for records |
| Multiple filled primary buttons side by side | 1 filled `.btn-primary`; supporting actions use `.btn` (secondary) or `.btn-ghost` |
| Hover-only edit/delete buttons or kebab + eye icon on every row | Actions visible at rest; single-destination table rows are the route itself |
| `<div onClick={...}>` or custom `<div className="modal">` backdrop | `<button type="button">` and native `<dialog>` with `showModal()` + focus return |
| `Inter` / `Roboto` / `Poppins` / `Geist` or Title Case labels | `Noto Sans` (`400`, `500`, `600`) via `next/font/google`; sentence case everywhere |
| `rounded-full` buttons or arbitrary radii (`rounded-xl`, `rounded-2xl`) | Role radii only: `4px` tick, `6px` compact, `8px` field/button, `10px` card/modal, `20px` pill (status/chip only) |
| Blue fill on hover (`hover:bg-blue-50`) or thick blue card border for selected | Hover = quiet gray (`--muted`, `--row-hover`); selected = soft fill (`--row-sel`, `--primary-50`) + check/text cue |
| Emoji icons, filled icon sets, or mixed icon libraries | Lucide outline ONLY (`stroke-width: 1.9`, round caps/joins, `14px` buttons, `16px` web default) |
| Runtime CSS-in-JS (`styled-components`, `@emotion/*`) or `"use client"` on `page.tsx` | CSS Custom Properties (`styles/tokens.css`) or Tailwind mapped to `var(--*)`; Server Components by default, `"use client"` on interactive leaves only |
| Redesign that drops existing fields/filters/shortcuts or adds click-tax modals | **Non-Regression UX**: preserve every working field, action, state, and interaction model; solve the new problem without breaking existing value |
| Flat visual hierarchy (uniform 16px gaps everywhere, metadata darker than primary values) | **>= 2x proximity ratio** (`4–8px` inner vs `24px` section gap), primary answer in `--fg` ahead of `--fg-3`/`--fg-4` metadata, 1 focal CTA |
| Copy slop: `"Submit"`, `"Job detail"`, `"Edit"` (report), `"Delete schedule"`, `"Invalid input detected"`, `"Error!! Something went wrong!"` | `"Save schedule"`, `"Schedule detail"`, `"Update"`, `"Cancel schedule"`, plain actionable error (`"The report didn't save. Try again."`) |

---

## Web Styling Modes (Dual Support)

Esco's Single Source of Truth on web is `styles/tokens.css` (CSS Custom Properties). Two styling workflows are approved — detect which one the target repo uses and follow it strictly:

1. **Canonical CSS / CSS Modules** (docs default): Import `assets/tokens.css` in `app/globals.css` and compose canonical classes (`.btn`, `.finp`, `.pill`, `.sr-table`, `.modal`) using `var(--token)`.
2. **Tailwind CSS (v3 or v4)**: Import `assets/tokens.css`, then wire `assets/tailwind-v4-theme.css` (`@theme`) or `assets/tailwind-v3-preset.ts` so utilities (`bg-primary`, `text-fg-2`, `border-border-input`, `rounded-field`, `h-ctrl-lg`, `p-sp-4`) resolve 1:1 to `var(--*)`. Never use raw Tailwind color palettes (`blue-*`, `slate-*`, `gray-*`, `indigo-*`) or arbitrary hex values (`bg-[#...]`).
3. **JS-only consumers (charts / canvas)**: Import from `lib/tokens.ts` (copied from `assets/tokens.ts`). Never duplicate hex values inside components.

---

## Core Web Token Quick-Reference

Full table in `references/foundations/tokens.md` and `assets/tokens.css`.

- **Brand / Primary**: `--primary: #00467F`, `--primary-700: #003559` (hover/pressed), `--primary-100: #CFE0EF` (tint border), `--primary-50: #EBF0F7` (selected tint / icon tile).
- **Text (all >= 4.5:1 AA on white)**: `--fg: #393939` (titles/values), `--fg-2: #4D4D4F` (body/labels), `--fg-3: #616161` (metadata), `--fg-4: #737373` (**contrast floor** — captions/nulls). Never use `--hairline` (`#C3C3C3`) or `--icon-quiet` (`#949494`) for text.
- **Surfaces & Borders**: `--bg: #FFFFFF`, `--muted: #F9FAFB`, `--muted-2: #EEF1F4`, `--surface-2: #FBFCFE`, `--row-hover: #F0F3F7`, `--row-sel: #E9F1F9`, `--border: #E2E8F0`, `--border-input: #CBD2D9`, `--border-hover: #C9D3DD`, `--scrim: rgba(17,32,44,.42)`.
- **5 Status Families (no more — map via `familyOf()`)**:
  - `issued` (`#E6F0FA` / `#0A5187`): Issued, Confirmed, Dispatched
  - `approved` (`#E7F6ED` / `#15803D`): Approved, Completed, Closed, Open
  - `revision` (`#FDF2E1` / `#B45309`): Tentative, Revision, Awaiting parts
  - `rejected` (`#FDEAEA` / `#C2362F`): Rejected, Cancelled, Failed (`--error`, hover `--error-700: #A92C26`, line `--error-line: #F0C8C5`)
  - `pending` (`#EEF1F5` / `#4A5B69`): Pending, Rescheduled, Draft
- **Typography (`Noto Sans`, weights `400/500/600`, sentence case, `tabular-nums` for dates/times/counts)**:
  - `--fs-page: 19px (400)`, `--fs-section: 16px (500-600)`, `--fs-card: 14px (600)`, `--fs-body: 13.5px (400-500)`, `--fs-sub: 12.5px`, `--fs-label: 12px (600)`, `--fs-help: 11.5px (400)`, `--fs-micro: 11px (600, structural only)`.
- **Spacing (4px scale, 8px rhythm)**: `--sp-1: 4px`, `--sp-2: 8px`, `--sp-3: 12px`, `--sp-4: 16px`, `--sp-5: 24px`, `--sp-6: 32px`, `--sp-7: 40px`. Gutters: `--gutter: 24px`, `--gutter-sm: 16px` (`<640px`).
- **Control Heights**: `--h-xs: 28px`, `--h-sm: 32px`, `--h-md: 36px` (toolbar), `--h-lg: 40px` (**default**), `--h-xl: 44px` (tabs / `<640px` touch).
- **Radii (by role)**: `--radius-tick: 4px`, `--radius-control: 6px`, `--radius-field: 8px` (inputs & buttons), `--radius-card: 10px` (every raised surface), `--radius-pill: 20px` (status pills & chips ONLY).
- **Focus & Motion**: `--focus-ring: 2px solid var(--primary)`, `--focus-offset: 2px` (inputs use inset `box-shadow: 0 0 0 2px var(--primary)`). State transitions `120-200ms ease`; reveals/dialogs `320ms cubic-bezier(.22, 1, .36, 1)`; `prefers-reduced-motion: reduce` disables nonessential transitions completely.
- **Breakpoints (`lib/breakpoints.ts`)**: `1180` (desktop), `900` (tablet — sidebar -> 260px drawer, split stacks, table scrolls), `780` (narrow tablet — toolbar overflow), `640` (phone — 16px gutter, full-width bottom dialog, 44px touch targets).

---

## Intent -> Web Component Quick Map

| User Intent | Canonical Web Component | Reference to Read First |
| --- | --- | --- |
| Primary / Secondary / Ghost / Destructive action | `<Button variant="...">` (`.btn`, `.btn-primary`, `.btn-ghost`, `.btn-danger`, `.btn-solid-danger`) | `references/components/actions.md` |
| Universal icon-only action (close, refresh, settings) | `<IconButton label="..." icon={...} />` (`.icon-btn`) | `references/components/actions.md` |
| Switch view / mode (Register vs Split) | `.viewsw` Segmented control | `references/components/actions.md` |
| Form inputs, select, checkbox, radio, switch, search, date range | `TextField` (`.finp`), `Select`, `Checkbox`, `Radio`, `Switch`, `Search`, `DatePicker` | `references/components/inputs.md` |
| App shell, top bar, sidebar, tabs, breadcrumbs, pager | `Navbar` (64px), `Sidebar` (240px / 72px), `Tabs`, `Breadcrumb`, `Pagination` | `references/components/navigation.md` |
| Operational data list / register | `Table` (`.sr-table`, copy Service Report register) | `references/components/data-display.md` |
| Selectable / repeatable record, status, secondary attribute | `Card`, `StatusPill` (`.pill.b-*` / `.statectl`), `Tag` (flag / chip) | `references/components/data-display.md` |
| Alerts, toast, loading/skeleton, tooltip | `Notification`, `Toast`, `Progress`, `Tooltip` | `references/components/feedback.md` |
| Focused task / confirmation / anchored choice / action menu | `Dialog` (native `<dialog>` + `showModal()`), `Popover`, `Menu` | `references/components/overlays.md` |

---

## Progressive Disclosure Router (Read Before Coding)

Do **not** guess component classes, measurements, ARIA wiring, or token names from memory. Before writing or refactoring UI, read ONLY the relevant reference file(s) below:

- **Project setup, App Router boundaries, `next/font`, Service Report register, Perf, 9-item Web checklist**: `references/platforms/web-react-nextjs.md`
- **UX craftsmanship, 3-second visual hierarchy & Non-Regression UX protocol**: `references/foundations/ux-hierarchy-and-non-regression.md`
- **All design tokens (complete Web table)**: `references/foundations/tokens.md`
- **Color ratio, WCAG contrast floors, 5 status families**: `references/foundations/color-and-status.md`
- **Noto Sans scale, voice & tone, retired vocabulary, message & date formats**: `references/foundations/typography-and-content.md`
- **App shell, 4px spacing, 40:60 split, 6-step detail read order, 5 breakpoints**: `references/foundations/layout-spacing-responsive.md`
- **7+2 interaction states, motion, 9 WCAG 2.2 AA criteria, Lucide 1.9 icons**: `references/foundations/states-motion-a11y-icons.md`
- **Component specs (Usage, Style tokens, Web HTML/React API, Accessibility)**:
  - Actions (Button, Icon button, Segmented control): `references/components/actions.md`
  - Inputs (Text field, Select, Checkbox, Radio, Switch, Search, Date picker): `references/components/inputs.md`
  - Navigation (Navbar, Sidebar, Tabs, Breadcrumb, Pagination): `references/components/navigation.md`
  - Data display (Table, Card, Status pill, Tag): `references/components/data-display.md`
  - Feedback (Notification, Toast, Progress & loading, Tooltip): `references/components/feedback.md`
  - Overlays (Dialog, Popover, Menu): `references/components/overlays.md`
- **Anti-slop UI & copy audit reference**: `references/anti-slop-playbook.md`
- **Starter files & golden primitives (always reuse before writing new UI)**: `assets/tokens.css`, `assets/tailwind-v4-theme.css`, `assets/tailwind-v3-preset.ts`, `assets/tokens.ts`, `assets/breakpoints.ts`, `assets/PULL_REQUEST_TEMPLATE.md`, `assets/AGENTS_SNIPPET.md`, and `assets/components/` (`AppShell.tsx`, `Breadcrumb.tsx`, `Button.tsx`, `Field.tsx`, `Checkbox.tsx`, `StatusPill.tsx`, `Tag.tsx`, `Tabs.tsx`, `RecordCard.tsx`, `RegisterTable.tsx`, `Pagination.tsx`, `Dialog.tsx`, `Menu.tsx`, `Toast.tsx`, `Skeleton.tsx`, `esco-ui.css`). Bootstrap an entire web repo in one command with `node <skill-dir>/scripts/init-esco-web.mjs --all`.

---

## Mandatory Pre-Ship Verification Gate

Before declaring ANY Esco UI task complete, execute all three checks:

### 1. Run the Deterministic Auditor
Run the bundled zero-dependency scanner against every UI file you created or modified:

```bash
# Audit explicit paths you created or modified
node <skill-dir>/scripts/audit-esco-ui.mjs <path-to-changed-files-or-dir>

# Or audit only Git-changed UI files (ideal for legacy repos migrating incrementally)
node <skill-dir>/scripts/audit-esco-ui.mjs --changed
```

- **Zero `ERROR` findings required** to proceed (exit code `0`).
- Review every `WARN`: fix it, or add an explicit inline justification comment (`/* esco-exception: <reason> */` or `// esco-exception: <reason>`) if genuinely unavoidable.

### 2. Pass the 7-Principle + Web PR Self-Check
Verify every item honestly:
- [ ] **Non-regression verified**: every pre-existing field, action, filter, keyboard path, and handled edge state remains intact (zero accidental removal or added click-tax).
- [ ] **3-second visual hierarchy verified**: primary answer (`--fg`) reads clearly ahead of metadata (`--fg-3`/`--fg-4`), section gaps >= 2x inner gaps, one focal point per region.
- [ ] Calmest version that works (no gradients, shouting badges, or decorative loops).
- [ ] Every navy element is actionable or marks active location; **exactly one** filled primary button per action region.
- [ ] Whitespace + 1px hairlines used for sections; cards only for repeatable/selectable records.
- [ ] All business fields remain reachable; each status/value appears once.
- [ ] Every control is visible at rest (nothing hover-only) and icon-only controls have `aria-label` + `title`.
- [ ] All relevant states implemented: rest, hover, focus-visible, selected, disabled, loading (fixed size), empty, error.
- [ ] Semantic HTML (`<button type>`, `<dialog>` with focus return, `useId` + `aria-describedby` on fields), `"use client"` on interactive leaves only.
- [ ] Copy uses sentence case, verb + result button labels, Esco vocabulary (no retired words), and `tabular-nums` for dates/times/counts.

### 3. Report Verification Honestly
In your final response, report the `audit-esco-ui.mjs` result (files scanned, error/warning counts) and note any checks not yet executed in a live browser (e.g., axe Playwright test, 200% zoom, keyboard walkthrough).

