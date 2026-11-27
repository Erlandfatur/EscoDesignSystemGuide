# Layout, Spacing, Shape, Elevation & Responsive Behavior (Web)

## Application Shell

Every Esco web module uses the same shell geometry (modules change destinations, never shell dimensions):

| Shell Part | Size | Behavior |
| --- | --- | --- |
| **Navbar** | `64px` (`--navbar-h`) | Sticky global top bar on every page |
| **Sidebar** | `240px` (`--sidebar-w`), collapsed `72px` (`--sidebar-w-collapsed`) | Nav items: `8px` padding, `12px` icon gap, `8px` between items. Below `900px`: `260px` off-canvas drawer under navbar |
| **Page header** | Title left (`--fs-page`), primary action far right | Entity scope sits directly before the primary action |
| **Toolbar** | Single row when it fits (`min-height: 54px`, `--h-md: 36px` controls) | `8px` between related controls; whitespace or single divider between groups |
| **Page gutter** | `24px` (`--gutter`), drops to `16px` (`--gutter-sm`) below `640px` | Consistent horizontal frame padding |

## Content Regions & Detail Read Order

- **40:60 split**: Report detail/form (`40%`) beside Document viewer (`60%`) on wide desktop with a single divider; stacks below `900px` with the active pane first.
- **Full-width long values**: Addresses, instructions, and descriptions take a full-width row, never squeezed into narrow columns.
- **Repeated records**: Use a Table (Service Report register pattern), not a vertical stack of identical cards (cards are for a handful of records needing multiple actions or drag/selection).

### 6-Step Detail Screen Read Order (Top to Bottom)
1. **Where am I?** Back action, record identity, date
2. **What is the state?** Status pill and priority flag
3. **Who and when?** Engineer and schedule range
4. **What work?** Work order, unit, service jobs
5. **What else do I need?** Address, contact, instructions, notes, tools
6. **Anything related?** Related schedules behind progressive disclosure

Row grammar for repeated records: icon/number -> primary identity -> time or customer -> metadata -> status pinned right.

---

## 4px Spacing Scale (8px Layout Rhythm)

Every gap must be on the scale — no off-scale values (`10px`, `14px`, `18px` unless explicitly specified in a component spec table).

| Relationship | Token | Value |
| --- | --- | --- |
| Text to its metadata | `--sp-1` | `4px` |
| Label to field, gap between related buttons/controls | `--sp-2` | `8px` |
| Icon to label | `--sp-3` | `12px` |
| Card padding, between form fields, mobile gutter | `--sp-4` | `16px` |
| Page gutter, between sections, dialog body | `--sp-5` | `24px` |
| Large section break | `--sp-6` | `32px` |
| Page block separation | `--sp-7` | `40px` |

Deliberate exceptions: `0px` for joined segmented controls and `1–2px` optical alignment offsets.

---

## Shape (5 Radii by Role) & Elevation (Near-Flat)

### Radii
- `--radius-tick` (`4px`): Checkbox, micro badge
- `--radius-control` (`6px`): Compact button, pager, menu item, clickable `.statectl`
- `--radius-field` (`8px`): Inputs, selects, textareas, standard buttons
- `--radius-card` (`10px`): Every raised surface — card, panel, dialog, popover, menu
- `--radius-pill` (`20px`): Status pills and chips **only** (NEVER pill-radius buttons)
- **Rule**: Nest radii so inner radius < outer radius.

### Elevation
1. **Flat (`none`)** — Default for sections, tables, grouped content (hierarchy via spacing + 1px `--border` hairlines).
2. **Resting (`--shadow-sm`)** — Selectable/repeatable record cards at rest.
3. **Raised (`--shadow`)** — Raised control or actively dragged item.
4. **Overlay (`--shadow-lg` + `--scrim`)** — Floating popovers, menus, dialogs ONLY. Never nest modals inside modals or popovers inside popovers.

---

## Responsive Breakpoints & Container Queries

CSS custom properties cannot be used inside `@media` rules; mirror literal values in `lib/breakpoints.ts` (`assets/breakpoints.ts`):

| Width | Name | Mandatory Layout Behavior |
| --- | --- | --- |
| `>= 1180px` | Desktop | Full multi-panel layouts, side-by-side split views |
| `< 1180px` | Small laptop | Multi-column detail grids and KPI bands collapse to 1 column |
| `< 900px` | Tablet | Sidebar becomes `260px` off-canvas drawer; split views stack; tables scroll sideways |
| `< 780px` | Narrow tablet | Toolbars move optional controls to overflow (search, scope, primary action remain); form grids -> 1 column |
| `< 640px` | Phone (web) | `16px` gutters; dialogs become full-width bottom sheets (top corners rounded, `94dvh` max); controls grow to `44px` (`--h-xl`); pager hides Go to below `600px` |

- **Reflow, never squeeze**: Use CSS Container Queries (`container-type: inline-size`) for reusable cards/components so they adapt to their container width, not device assumptions.
- **No fixed heights on text containers**: Text must wrap and scale up to `200%` browser zoom without clipping.
- **Test widths**: `1440`, `1180`, `900`, `780`, `640`, `360`, and `200%` zoom.

