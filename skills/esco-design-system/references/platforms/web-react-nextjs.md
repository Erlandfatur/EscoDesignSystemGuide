# Web Platform Guide — React 19 & Next.js App Router

Contract for building Esco web products with **React 19, Next.js App Router, TypeScript (`strict`), and `eslint-plugin-jsx-a11y`**.

## 1. Canonical Project Layout

Tokens, Noto Sans, and shared UI primitives live once at the root. Module folders only compose — never duplicate `components/ui/` with module-prefixed copies.

```text
app/
  layout.tsx            # Root layout: next/font Noto Sans, shell, tokens
  globals.css           # Imports styles/tokens.css + base resets (+ Tailwind v4 @theme if used)
  (modules)/
    schedule/           # One folder per product module
components/
  ui/                   # Shared canonical primitives: Button, Field, StatusPill, Dialog, Table...
  schedule/             # Module compositions ONLY (no restyled copies of ui/)
styles/
  tokens.css            # Every design token (from assets/tokens.css), nothing else
lib/
  tokens.ts             # Typed JS mirror for charts/canvas + StatusFamily + familyOf()
  breakpoints.ts        # Literal breakpoints mirrored with CSS @media (1180/900/780/640)
```

## 2. Font & Root Setup (`app/layout.tsx`)

Self-host **Noto Sans** with `next/font/google` to prevent layout shift and expose `--font-noto`:

```tsx
import { Noto_Sans } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-noto",
  display: "swap",
});

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={noto.variable}>
      <body>{children}</body>
    </html>
  );
}
```

## 3. Styling Layer (CSS Custom Properties + Optional Tailwind v3/v4)

- **Source of truth**: `styles/tokens.css` (copy verbatim from `assets/tokens.css`).
- **Approved approaches**:
  1. Plain CSS / CSS Modules using `var(--token)` and canonical Esco classes.
  2. Tailwind CSS v4 (`@import "./styles/tokens.css";` + `@theme` from `assets/tailwind-v4-theme.css`) or Tailwind v3 (`presets: [escoPreset]` from `assets/tailwind-v3-preset.ts`), so every utility resolves to `var(--*)`.
- **Forbidden**: Runtime CSS-in-JS (`styled-components`, `@emotion/*`, `styled-jsx`) — incompatible with Server Components and duplicates the token layer. Raw Tailwind default palettes (`bg-blue-600`, `text-gray-500`) and arbitrary hex (`bg-[#...]`) are banned.
- **JS-only consumers (charts/canvas)**: Read from `lib/tokens.ts` (`assets/tokens.ts`).

## 4. Server & Client Component Boundaries

Components are **Server Components by default**. Add `"use client"` ONLY to the smallest interactive leaf.

| Keep on Server | Push `"use client"` to Leaf |
| --- | --- |
| `page.tsx`, `layout.tsx`, register shell, detail view | `Dialog`, `Menu`, `Popover`, search with suggestions |
| Data fetching, reading cookies/headers | Interactive UI state, keyboard/pointer listeners |
| `StatusPill`, field labels, read-only cards | Table settings popover, `DatePicker`, toast queue |

Never slap `"use client"` on an entire `page.tsx` just to wire one button or modal trigger.

## 5. Canonical Shared Primitives

### Button & IconButton (`components/ui/Button.tsx`)
- One `Button` component with `variant: "primary" | "secondary" | "ghost" | "danger" | "solid-danger"`, `size: "sm" | "md" | "lg"`, `loading?: boolean`, `type?: "button" | "submit"` (default `"button"`).
- `solid-danger` is reserved **strictly** for the final confirmation action inside a confirmation dialog.
- `IconButton` requires a mandatory `label: string` prop wired to both `aria-label` and `title`.
- Loading sets `disabled` + `aria-busy="true"`, preserves width/height, and keeps the label in the DOM.

### Fields & Forms (`components/ui/Field.tsx`)
- Visible `<label>` above input; helper note below; error replaces helper text with an icon + plain actionable sentence (`role="alert"` on submit errors).
- Wire `id` and `${id}-note` via React `useId()` to `htmlFor`, `aria-invalid`, and `aria-describedby`.
- Validate on submit or blur (not on every keystroke). Move focus to the first invalid field on failed submit.
- Placeholder is an example only, never the label.

### Status Pills (`components/ui/StatusPill.tsx`)
- Centralize all business-word-to-family mapping in `familyOf(label)` -> `"issued" | "approved" | "revision" | "rejected" | "pending"`. Components never pick status colors ad hoc.
- Read-only status uses `.pill.b-*`; interactive status uses `<button type="button" className="statectl b-*" aria-haspopup="menu">` with trailing chevron.

### Dialogs (`components/ui/Dialog.tsx`)
- Use native `<dialog>` + `showModal()` so the browser makes background inert, handles `::backdrop` (`--scrim`), and supports `Escape`.
- Capture `document.activeElement` before `showModal()` and restore `.focus()` inside `onClose`.
- Canonical anatomy: `.mh` (30px icon tile + single concise heading + 32px close `IconButton`) -> `.mb` (only scrolling region) -> `.mf` (right-aligned: secondary first, primary last).
- Widths: `440–560px` default, `.wide` `620–760px`, `.xl` `min(1040px, 94vw)`; `24px` viewport margin; below `640px` full-width bottom sheet with `44px` footer buttons.
- Never nest modals inside modals or popovers inside popovers — use an inline child view with a visible Back button instead.

### Tables & Registers (Copy Service Report Register)
- Wrap in `<div className="sr-table-scroll" role="region" aria-label="..." tabIndex={0}>`.
- `table-layout: fixed` with explicit `<colgroup>` widths, sticky `<thead>`, `<th scope="col" aria-sort="...">`, one principal value per cell, `tabular-nums` for dates/numbers.
- Selection column (`64px` track, `40px` hit box, `18px` checkbox) + selection bar (`.sr-bulk`) under the table above the pager only when rows are picked.
- Single-destination rows make the row/record number the route — no eye icon or kebab menu on every row.
- Narrow screens scroll horizontally (`<900px`); never shrink font size.
- Pager footer order: Rows per page, page numbers, Go to, scope, then `Showing X–Y of Z`.

## 6. Responsive, Performance & Automated A11y

- **Breakpoints**: Pages use literal `@media` mirrored in `lib/breakpoints.ts` (`1180`, `900`, `780`, `640`); reusable cards/components use `@container` queries (`container-type: inline-size`).
- **Next.js Performance**:
  - `next/font` for self-hosted Noto Sans (zero CLS).
  - `next/image` for sized, lazy product photos and logos.
  - `next/dynamic` for heavy viewers (PDF viewer, charts, rich editors).
  - Per-icon named imports from `lucide-react` (never barrel-import all icons).
  - Server-side pagination for registers; skeletons sized to final layout to prevent CLS.
- **Playwright + axe-core CI**:
```ts
import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("register has no WCAG 2.2 AA violations", async ({ page }) => {
  await page.goto("/service-reports");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
```

## 7. Pre-Review Web Checklist (9 Checks)

1. Tokens from `styles/tokens.css` (or Esco-mapped Tailwind theme) only — zero hardcoded hex or magic px in components.
2. Shared `components/ui/` primitives reused; module folders only compose.
3. `"use client"` placed only on interactive leaves.
4. Real `<button type="...">` elements, verb + result labels, strictly one primary button per action region.
5. Fields have visible label above, helper/error below, wired with `useId` + `aria-describedby`.
6. Dialogs use native `<dialog>` + `showModal()`, trap & restore focus, follow header/body/footer anatomy, never nest.
7. Tables match the Service Report register and scroll horizontally on narrow viewports without shrinking text.
8. `audit-esco-ui.mjs` passes with 0 errors; axe-core, keyboard-only Tab, and screen reader pass done.
9. Checked at `1440`, `1180`, `900`, `780`, `640`, `360` widths and `200%` browser zoom.

