# Esco Web Design Tokens (Complete Reference)

Source of truth: `NPD-FSM/styles.css` (mirrored in `assets/tokens.css`). Components reference semantic/component tokens only — raw hex, px, and font names live exclusively in the token file (and `lib/tokens.ts` for charts/canvas).

## Three Token Tiers

| Tier | What it is | Example | Allowed Usage |
| --- | --- | --- | --- |
| **Primitive** | Raw value | `#00467F`, `16px`, `Noto Sans` | Token file only (`styles/tokens.css`) |
| **Semantic** | Role with meaning | `--primary`, `--fg-3`, `--sp-4`, `--border-input` | Every component |
| **Component** | Role inside one component | `--h-lg`, `--pill-h`, `--statectl-h`, `--navbar-h` | That component |

## Brand & Primary

| Token | Value | Use |
| --- | --- | --- |
| `--primary` | `#00467F` | Primary button, active nav/tab, link, keyboard focus ring |
| `--primary-700` | `#003559` | Hover and pressed primary |
| `--primary-100` | `#CFE0EF` | Stronger tint border, selected chip/bar edge |
| `--primary-75` | `#E0EAF5` | Hovered/pressed primary tint |
| `--primary-50` | `#EBF0F7` | Selected background, quiet banner, icon tile, selection bar |
| `--navy` | `#00467F` | Sidebar shell background |
| `--navy-2` | `#003559` | Darker navy surface |
| `--navy-active` | `#146196` | Active sidebar item, active record number link |
| `--navy-hover` | `rgba(20,97,150,.5)` | Hovered sidebar item |
| `--navy-text` | `#FFFFFF` | Sidebar text |
| `--navy-muted` | `#BCBCBC` | Sidebar group labels |
| `--navy-border` | `#365C8E` | Sidebar dividers |

## Text Grays (All WCAG AA >= 4.5:1 on White)

| Token | Value | Contrast on `#FFF` | Use |
| --- | --- | --- | --- |
| `--fg` | `#393939` | 11.5:1 | Titles, primary values, page answer |
| `--fg-2` | `#4D4D4F` | 8.4:1 | Body copy, form labels, control text, table cells |
| `--fg-3` | `#616161` | 6.2:1 | Helper text, metadata, secondary lines |
| `--fg-4` | `#737373` | 4.7:1 | Captions, null values, micro-labels (**lowest legal text gray**) |

## Non-Text Grays (NEVER Use for Text)

| Token | Value | Contrast on `#FFF` | Use |
| --- | --- | --- | --- |
| `--hairline` | `#C3C3C3` | < 3:1 | Bullets, signature rules, bar tracks, dividers inside controls |
| `--icon-quiet` | `#949494` | 3.0:1 | Decorative glyphs only (sort arrows, crumb chevrons, grips) |
| `--idle` | `#8A939C` | 3.1:1 | Passive availability dots |

## Surfaces, Borders & Overlays

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#FFFFFF` | Page and card background |
| `--muted` | `#F9FAFB` | Toolbar, table header, button/card hover, quiet section |
| `--muted-2` | `#EEF1F4` | Secondary muted fill, icon-btn hover, neutral flag |
| `--surface-2` | `#FBFCFE` | Alternating/expanded rows, low-emphasis surface |
| `--row-hover` | `#F0F3F7` | Table row hover (cool gray, never blue) |
| `--row-sel` | `#E9F1F9` | Selected table row |
| `--row-sel-hover` | `#DFEAF5` | Hovered selected row / range day hover |
| `--ink` | `#11202C` | Inverted surface: tooltip, toast, dark bulk bar |
| `--border` | `#E2E8F0` | Component and section borders |
| `--border-2` | `#EEF1F4` | Subtle row separators and inner borders |
| `--border-input` | `#CBD2D9` | Input, select, textarea borders (darker for resting visibility) |
| `--border-hover` | `#C9D3DD` | Hovered control border |
| `--border-dash` | `#C6CFDA` | Dashed drop-zone / placeholder frame |
| `--grid-line` | `#DFE6EF` | Calendar grid rule |
| `--scrim` | `rgba(17,32,44,.42)` | Every modal backdrop overlay |

## Five Canonical Status Families & Semantic Roles

| Family / Role | Background Token | BG Value | Foreground Token | FG Value | Border / Extra |
| --- | --- | --- | --- | --- | --- |
| **Issued** (Informational) | `--issued-bg` | `#E6F0FA` | `--issued-fg` | `#0A5187` | `--info: #146196`, `--info-bg: #E6F0FA` |
| **Approved** (Success) | `--approved-bg` | `#E7F6ED` | `--approved-fg` | `#15803D` | `--success-line: #B5E0C4`, `--success-ink: #126029`, `--open-bg`/`--open-fg` |
| **Revision** (Attention) | `--revision-bg` | `#FDF2E1` | `--revision-fg` | `#B45309` | `--warning-line: #F0DCB4`, `--warning-ink: #8A4208`, `--tentative-border: #B98900` |
| **Rejected** (Error) | `--rejected-bg` | `#FDEAEA` | `--rejected-fg` | `#C2362F` | `--error: #C2362F`, `--error-700: #A92C26`, `--error-bg: #FDEAEA`, `--error-line: #F0C8C5`, `--error-ink: #A02821` |
| **Pending** (Neutral) | `--pending-bg` | `#EEF1F5` | `--pending-fg` | `#4A5B69` | `--neutral: #4A5B69`, `--neutral-bg: #EEF1F5` |

> Special product-owner exceptions (paired with text labels): `--decon: #6D28D9` (decontamination marker only), `--event-bg: #FDEFF2` / `--event-fg: #C2362F`. Score bands: `--band-great: #BFE6CD`, `--band-good: #D9ECDF`, `--band-fair: #FBE6C4`, `--band-poor: #F7CFCC`.

## Typography (`Noto Sans`)

| Role | Token | Size | Weight | Use |
| --- | --- | --- | --- | --- |
| Page title (one per page) | `--fs-page` | `19px` | `400` | Calm operational topbar/page heading |
| Section or dialog title | `--fs-section` | `16px` | `500–600` | Content group, modal header |
| Card title / record identity | `--fs-card` | `14px` | `600` | Record identity on cards |
| Body, table cell, input | `--fs-body` | `13.5px` | `400–500` | Primary prose, inputs, standard controls |
| Secondary line, compact control | `--fs-sub` | `12.5px` | `400–600` | Metadata, `.btn-sm`/`.btn-md` labels |
| Form label | `--fs-label` | `12px` | `600` | Visible label above every field |
| Help text, caption | `--fs-help` | `11.5px` | `400` | Helper notes, captions (**minimum meaningful text**) |
| Micro label | `--fs-micro` | `11px` | `600` | Structural micro-labels & flags only |

Font stack: `--font: var(--font-noto), "Noto Sans", system-ui, -apple-system, sans-serif;` and `--font-mono: ui-monospace, SFMono-Regular, Menlo, monospace;`.

## Spacing, Heights & Status Geometry

| Spacing Token | Value | Relationship |
| --- | --- | --- |
| `--sp-1` | `4px` | Text to its metadata |
| `--sp-2` | `8px` | Label to field, gap between related controls |
| `--sp-3` | `12px` | Icon to label |
| `--sp-4` | `16px` | Card padding, between form fields, mobile gutter (`--gutter-sm`) |
| `--sp-5` | `24px` | Between sections, desktop gutter (`--gutter`), dialog body |
| `--sp-6` | `32px` | Large section break |
| `--sp-7` | `40px` | Page-level block separation |

| Height / Geometry Token | Value | Use |
| --- | --- | --- |
| `--h-xs` | `28px` | In-cell control, micro button |
| `--h-sm` | `32px` | Compact button (`.btn-sm`), pager, compact select, dialog close |
| `--h-md` | `36px` | Toolbar control (`.btn-md`), segmented control, `.icon-btn` |
| `--h-lg` | `40px` | **Default**: input, select, standard/primary button (`.btn`) |
| `--h-xl` | `44px` | Tab bar, large choice, touch targets below 640px |
| `--pill-h` / `--pill-fs` | `22px` / `11.5px` | Tier A: read-only status pill |
| `--flag-h` / `--flag-fs` | `20px` / `11px` | Tier B: secondary boolean attribute flag |
| `--statectl-h` / `--statectl-fs` | `28px` / `11.5px` | Tier C: clickable status control with chevron |
| `--navbar-h` | `64px` | Global top navigation bar |
| `--sidebar-w` / `--sidebar-w-collapsed` | `240px` / `72px` | Left app navigation rail |

## Radius, Elevation, Focus & Motion

| Token | Value | Use |
| --- | --- | --- |
| `--radius-tick` | `4px` | Checkbox, tick box, micro badge |
| `--radius-control` | `6px` | Compact button, pager, menu item, `.statectl` |
| `--radius-field` | `8px` | Input, select, textarea, standard button |
| `--radius-card` / `--radius-panel` | `10px` | Every raised surface: card, panel, dialog, popover, menu |
| `--radius-pill` | `20px` | Status pill, counter, chip ONLY (never buttons) |
| `--shadow-sm` | `0 1px 2px rgba(16,32,44,.04)` | Cards at rest (near-flat) |
| `--shadow` | `0 1px 3px rgba(16,32,44,.08), 0 1px 2px rgba(16,32,44,.04)` | Raised control, dragged item |
| `--shadow-md` | `0 6px 20px rgba(16,32,44,.08)` | Subtle elevated panel |
| `--shadow-lg` | `0 14px 40px rgba(16,32,44,.16)` | Floating overlays: popover, menu, dialog |
| `--focus-ring` / `--focus-offset` | `2px solid var(--primary)` / `2px` | Global `:focus-visible` keyboard ring |
| State transition | `120–200ms ease` | Color, border, background changes |
| `--motion-duration` / `--motion-ease` | `320ms` / `cubic-bezier(.22, 1, .36, 1)` | Dialogs, sheets, reveals |

