# Interaction States, Motion, Accessibility & Iconography (Web)

## The 7 + 2 Interaction States

States are part of a component's public API. A component shipped without all applicable states is incomplete.

| State | Rule | Token / Implementation |
| --- | --- | --- |
| **Rest** | Shape and label visible without hover | Border (`--border` / `--border-input`), fill, chevron, or underline at rest |
| **Hover** | Quiet gray fill or stronger border — **never blue** | `--muted`, `--row-hover`, `--border-hover` |
| **Pressed** | Subtle tactile confirmation | Optional `transform: translateY(1px)` on buttons |
| **Focus** | Always visible on keyboard navigation | Global `:focus-visible { outline: var(--focus-ring); outline-offset: var(--focus-offset); }` (uses `outline` so `overflow: hidden` panes never clip it). Text inputs/selects/textareas draw inset `box-shadow: 0 0 0 2px var(--primary)` on `:focus` |
| **Selected** | Soft blue fill + text/icon cue (never thick blue outline) | `--row-sel` or `--primary-50` + check icon or bold text |
| **Disabled** | Visibly inactive, no pointer events | `opacity: 0.5`, native `disabled` attribute |
| **Loading** | Keeps exact resting width & height (no layout shift) | `aria-busy="true"`, inline spinner, accessible label stays in DOM |
| **Empty** | State what appears here + one action (or Reset filters) | Never a blank white box |
| **Error** | Plain explanation + what to fix or Try again | Text + icon (never color alone); focus first invalid field |

---

## Motion & Reduced Motion

Motion answers a user action — it confirms what happened and where it went. It never decorates, loops, or delays a result.

| Use | Duration | Easing |
| --- | --- | --- |
| Color, border, background, hover/press | `120–200ms` | `ease` |
| Dialogs, sheets, page/panel reveals | `320ms` (`--motion-duration`) | `cubic-bezier(.22, 1, .36, 1)` (`--motion-ease`) |
| Scrim fade-in | `150ms` | `ease` |
| Accordion chevron | `180ms` | `cubic-bezier(.22, 1, .36, 1)` |

**Mandatory reduced-motion reset** (included in `assets/tokens.css`):
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation: none !important;
    transition: none !important;
    scroll-behavior: auto !important;
  }
}
```
Reduced motion removes nonessential transitions entirely rather than merely shortening them.

---

## Accessibility Acceptance Criteria (WCAG 2.2 AA)

These 9 criteria are mandatory release gates:

1. **Contrast**: Body text >= `4.5:1` (`--fg` through `--fg-4`); large text and UI boundaries >= `3:1`.
2. **Visible keyboard focus**: `:focus-visible` ring (`2px solid #00467F`, `2px` offset) is never suppressed.
3. **Programmatic names**: Every input has a visible `<label htmlFor>` wired with `useId()`; every icon-only button has `aria-label` + `title`.
4. **Target sizes**: `40px` (`--h-lg`) desktop default, `44px` (`--h-xl`) on touch/phone web (`<640px`).
5. **Color never alone**: Statuses and validation errors pair color with words, dots, or icons.
6. **Table structure**: Sticky headers (`<th scope="col">`), `aria-sort`, scrollable `role="region" tabIndex={0}` wrapper at narrow widths.
7. **Full value reachable**: Truncated text provides detail view route, `title`, or accessible label.
8. **Dialog focus lifecycle**: Focus enters first meaningful control, traps inside (`showModal()`), closes on Escape, and restores focus to trigger.
9. **Scaling & motion**: Usable at `200%` browser zoom without clipping; honors `prefers-reduced-motion`.

### Keyboard Interaction Baseline
- **Button / Link**: `Tab` to reach, `Enter` or `Space` (button) to activate.
- **Dialog**: `Tab` / `Shift+Tab` stays inside; `Escape` closes and returns focus to trigger.
- **Popover / Menu**: Arrow keys move, `Enter` selects, `Escape` closes and returns focus to trigger.
- **Search suggestions**: `Up` / `Down` move through max 6 suggestions, `Enter` opens, `Escape` closes.
- **Tabs / Segmented control**: Arrow keys move between options; state exposed via `aria-selected` / `aria-pressed`.

### Verification Stack
- Automated CI: `@axe-core/playwright` with tags `["wcag2a", "wcag2aa", "wcag22aa"]` + `eslint-plugin-jsx-a11y`.
- Manual: Keyboard-only Tab walkthrough + VoiceOver / NVDA pass.

---

## Iconography

- **Family**: Single **Lucide-style outline** icon set only. Never mix icon libraries, filled icon packs, or emoji.
- **Geometry**: `24x24` viewBox, `stroke-width: 1.9`, `stroke-linecap="round"`, `stroke-linejoin="round"`, `fill="none"`, `stroke="currentColor"` (inherits surrounding text color).
- **Sizes**:
  - `12–13px`: Inline with metadata, inside status pills, flags, sort arrows, table cells
  - `14px`: Inside buttons (e.g., `Export all`, bulk bar actions)
  - `16px`: Web default — toolbar icon buttons, row icons, view switch
- **Placement**:
  - Action icons sit **before** the label.
  - Trailing chevron/arrow is reserved strictly for disclosure, menus, or navigation — never decoration.
  - Hide decorative icons alongside text with `aria-hidden="true"`.
- **Icon-only controls**: Restricted to universal actions (`search`, `close`, `refresh`, `settings`, `more`) and ALWAYS require `aria-label` + `title`.

