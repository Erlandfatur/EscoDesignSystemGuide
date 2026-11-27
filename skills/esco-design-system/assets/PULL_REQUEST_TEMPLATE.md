## Design system

- [ ] Non-regression UX verified: existing fields, actions, filters, edge states, and working workflows remain intact (no lost value or added click-tax)
- [ ] Visual hierarchy verified: primary values (`--fg`) lead clearly over labels/metadata (`--fg-3`/`--fg-4`), >= 2x section-vs-inner spacing contrast, 3-second scan clarity
- [ ] Shared `components/ui/` primitives reused; no module-prefixed duplicate of an existing component
- [ ] Tokens only (`styles/tokens.css` or Esco-mapped Tailwind theme; zero raw hex, magic px, or non-Noto font names in components)
- [ ] One filled primary action (`#00467F`) per action region (page header, dialog footer, form step)
- [ ] All states implemented: rest, hover, focus-visible, selected, disabled, loading (fixed size), empty, error
- [ ] Icon-only controls named (`aria-label` + `title`); nothing reachable only on hover
- [ ] Semantic HTML (`<button type>`, native `<dialog>` with focus restore, `useId` + `aria-describedby`), `"use client"` on interactive leaves only
- [ ] Checked at `1440`, `1180`, `900`, `780`, `640`, and `360` widths, at `200%` zoom, and with `prefers-reduced-motion`
- [ ] `audit-esco-ui.mjs` ran cleanly (0 errors) and screenshots of new/changed states attached

Exceptions (and why):

