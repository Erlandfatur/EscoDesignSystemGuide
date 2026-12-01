<!-- Paste this block into your project's AGENTS.md, CLAUDE.md, or GEMINI.md -->

## Esco Design System (Mandatory UI Contract)

- For ANY frontend or UI change (pages, components, styles, layouts, tables, forms, dialogs, or UI copy), **always load and follow the `esco-design-system` skill first**.
- Esco Design System rules override default LLM aesthetics, generic Tailwind palettes (`bg-blue-*`, `text-slate-*`), and generic UI skills.
- Tokens live in `styles/tokens.css` (and `lib/tokens.ts` for JS-only charts/canvas). Never hardcode hex colors, non-Noto fonts, or magic px values inside components.
- **Reuse golden primitives first**: Always import shared primitives from `components/ui/` (`AppShell`, `Breadcrumb`, `Button`, `Field`, `Checkbox`, `StatusPill`, `Tag`, `Tabs`, `RecordCard`, `RegisterTable`, `Pagination`, `Dialog`, `Menu`, `Toast`, `Skeleton`) — never invent module-prefixed duplicates. If a project is missing them, bootstrap with `node .agents/skills/esco-design-system/scripts/init-esco-web.mjs --all`.
- **Non-Regression UX & Visual Hierarchy**: When improving or extending existing UI, preserve all working fields, actions, filters, states, and interaction models (never break existing value or add click-tax). Maintain clear 3-second visual hierarchy (primary answer in `--fg`, >= 2x section-vs-inner spacing contrast, one focal primary action per region).
- Before declaring any UI task complete, run the deterministic auditor on changed files and resolve every `ERROR`:
  ```bash
  node .agents/skills/esco-design-system/scripts/audit-esco-ui.mjs --changed
  ```
  *(If installed under Claude Code, replace `.agents/skills/` with `.claude/skills/`.)*

