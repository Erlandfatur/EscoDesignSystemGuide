# UX Craftsmanship, Visual Hierarchy & Non-Regression Contract (Web)

Token compliance alone does not produce good UX. An Esco screen succeeds when an untrained operator under time pressure can **understand the screen in 3 seconds**, act safely without hunting, and **never lose working functionality** during iterations.

---

## 1. Non-Regression UX — Preserve Existing Value

> **Core rule:** Solve the new UX problem without breaking, hiding, removing, or slowing down anything that already works properly.

AI agents routinely introduce *UX regressions* when asked to "clean up", "redesign", or "add a feature" — silently dropping fields, breaking filters, removing keyboard shortcuts, resetting pagination/selection state, or burying 1-click actions behind extra modals.

### Mandatory 5-Point Existing-Value Inventory (Before Editing Any Existing Screen)

Before refactoring or extending an existing UI, explicitly audit and preserve these five dimensions:

| Dimension | What to Inventory Before Changing Code | Non-Regression Requirement |
| --- | --- | --- |
| **1. Data & Business Fields** | Every field, ID, count, timestamp, status, and drill-in link currently shown | Every field remains reachable. Improve density by grouping, reordering, or progressive disclosure — never by deleting data (Principle 4). |
| **2. Actions & Workflows** | Every button, link, bulk action, export, sort, filter, and callback prop | Keep every existing trigger, route, permission check, and callback contract working. |
| **3. Interaction Model & Muscle Memory** | URL query params, selection persisting across sort/filter/page, keyboard shortcuts, form submit/blur timing | Keep the existing interaction model unless a change is explicitly requested. Never silently change URL structure or reset user selection state. |
| **4. Handled Edge States** | Loading skeletons, empty/filtered states, inline validation errors, disabled/permission states, narrow-viewport scroll | Preserve every handled edge state — never regress a working empty/error/loading state into a blank area or unhandled error. |
| **5. Task Efficiency (Zero Click-Tax)** | Click count and scan effort for the primary daily workflow | Never turn a working 1-click flow into a multi-step modal or add unnecessary confirmations to non-destructive actions. |

### How to Solve New Problems Safely (Additive & Surgical UX)

1. **Reorganize before rewriting**: Fix cluttered screens with better section grouping, clearer visual hierarchy, and progressive disclosure (`Show N more details`) while keeping underlying working state and handlers intact.
2. **Isolate new capabilities**: Add new controls into the established slot (page header, toolbar group, overflow menu, or inline disclosure) rather than displacing existing high-frequency controls.
3. **Preserve backward compatibility**: Keep existing component prop names, URL params, and data contracts working when introducing new variants or optional features.
4. **Before-vs-After Diff Check**: Before finishing, verify that a returning operator can complete every task they could perform yesterday in the same or fewer clicks, with every piece of data still reachable.

---

## 2. Visual Hierarchy Craftsmanship (The 3-Second Scan Test)

A user glancing at an Esco screen for 3 seconds must immediately answer: **Where am I? What needs attention? What is the primary value? What do I do next?**

Build hierarchy using Esco's **five ordered levers** — never via loud colors, drop shadows, or decorative boxes:

### Lever 1: Position & Scan Order
Follow natural F-pattern scanning and Esco's 6-Step Detail Read Order:
1. **Top-left**: Context and identity (`--fs-page` 19px 400, optional breadcrumb/back action).
2. **Top-right**: Scope selector (`All entities`) followed by **strictly one** filled primary CTA (`--primary`).
3. **Upper focal band**: Primary record identity + current status pill (answer first, supporting metadata second).
4. **Main work zone**: Register table, form, or 40:60 detail/document split.
5. **Bottom / progressive zone**: Secondary details, related records behind disclosure, or pagination footer.

### Lever 2: Proximity & Spacing Ratio (>= 2x Rule)
Uniform spacing flattens hierarchy — when every gap is `16px`, nothing feels grouped.
- **Maintain at least a 2x ratio** between outer group separation and inner item spacing:
  - Inner related pair (value + metadata): `--sp-1` (`4px`) or `--sp-2` (`8px`).
  - Between sibling form fields / card inner padding: `--sp-4` (`16px`).
  - Between distinct sections: `--sp-5` (`24px`) — **3x** the `8px` label-to-field gap.
  - Major page block separation: `--sp-6` (`32px`) to `--sp-7` (`40px`).

### Lever 3: Typographic & Ink Contrast Pairing
Always pair **size + weight + neutral ink step** so primary answers pull the eye ahead of labels and metadata:

| Visual Layer | Type Token | Ink Token | Example |
| --- | --- | --- | --- |
| **1. Page orientation** | `--fs-page` (`19px` · 400) | `--fg` (`#393939`) | `Service reports` |
| **2. Section / group anchor** | `--fs-section` (`16px` · 600) | `--fg` (`#393939`) | `Customer and site` |
| **3. Primary value / record ID** | `--fs-card` (`14px` · 600) or `--fs-body` (`13.5px` · 500) | `--fg` (`#393939`) or `--navy-active` (link) | `ZWSE-26-0415`, `Acme Labs` |
| **4. Field label / table header** | `--fs-label` (`12px` · 600) | `--fg-2` (`#4D4D4F`) or `--fg-3` (`#616161`) | `Report date`, `Engineer` |
| **5. Secondary metadata / help** | `--fs-sub` (`12.5px`) / `--fs-help` (`11.5px`) | `--fg-3` (`#616161`) | `Site A · 09:00 – 11:30` |
| **6. Null / empty placeholder** | `--fs-help` (`11.5px`) | `--fg-4` (`#737373`, italic when null) | `Not set`, `—` |

> **Anti-pattern check:** Never style a field label larger or darker than the value beneath it (`dt` should be quieter than `dd` on read-only detail views so operators scan the actual data values first).

### Lever 4: Surface Planes & Hairline Restraint
- Keep at most **two elevation planes** visible at once (flat page + resting record cards, or flat page + floating modal/popover).
- Separate static sections with whitespace (`--sp-5`) and a single `1px solid var(--border)` hairline — reserve cards (`10px` radius + `--shadow-sm`) strictly for repeatable, selectable, or draggable records.

### Lever 5: Single Focal Point (Scarce Signal)
- Every region gets **one** unmistakable visual anchor:
  - Action anchor: single filled `--primary` (`#00467F`) button.
  - State anchor: one pastel `.pill` (shown once per record — Principle 5).
- Keep all supporting buttons neutral (`.btn` secondary or `.btn-ghost`), and keep hover states quiet gray (`--muted`, `--row-hover`) so the focal point never loses contrast.

---

## 3. Operational UX Craftsmanship

### Cognitive Load & Scannability
- **Chunk complex forms and detail views** into 3–5 logical groups max, matching the operator's mental workflow rather than database table columns.
- **Align vertical scan axes**: Keep labels, inputs, and table columns on strict vertical tracks. Left-align text, right-align comparable numbers with `tabular-nums`, and keep one principal value per table cell.
- **Progressive disclosure**: Display decision-critical fields first; keep secondary history, logs, or rare options behind an explicit expandable control (`Show 5 more details`) or drawer/split pane.

### Feedback, Affordance & Error Prevention
- **Clear affordance at rest**: Every clickable element looks interactive before hover (border, button fill, link underline/navy, or trailing chevron for menus). Never style read-only pills or static headings like interactive buttons.
- **Honest, stable async feedback**: Keep button/container dimensions fixed during loading (`aria-busy="true"`), preserve user input if submission fails, and confirm success using the exact verb from the triggering button (`Save schedule` -> `Schedule saved`).
- **Safe guardrails without friction**:
  - Reversible/low-risk changes apply immediately with clear undo or clear-filter paths.
  - Destructive/irreversible actions open a native `<dialog>` confirmation naming the record, stating the exact consequence, noting irreversibility, and pairing a safe exit (`Keep schedule`) with a single `.btn-solid-danger` commit button (`Cancel schedule`).
- **Actionable empty & error states**: Never show a dead-end message or blank canvas. State what happened in plain words and place the single recovery button directly below (`Reset filters`, `Create report`, `Try again`).
- **Fitts's Law & Ergonomics**: Maintain `40px` (`--h-lg`) desktop targets and `44px` (`--h-xl`) phone touch targets; keep destructive actions visually separated or lower-emphasis than safe exits until the final confirmation step.
