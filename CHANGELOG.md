# Changelog

All notable changes to the Esco Design System AI Skill repository are documented here.

## [1.0.0] - 2026-11-27

### Added
- **Skill Kernel (`skills/esco-design-system/SKILL.md`)**: Cross-agent trigger metadata, precedence override over generic UI skills, 7 Design Principles, 10 Non-Negotiable Code Review Rules, 12-row Anti-Slop Intercept Table, Web token cheatsheet, Intent -> Component map, progressive-disclosure router, and mandatory pre-ship verification gate.
- **Anti-Slop Playbook (`references/anti-slop-playbook.md`)**: Concrete visual, structural, code, and Esco copywriting anti-slop rules including retired legacy vocabulary (`Job detail`, `Delete schedule`, `Edit` for reports, `Zoom to fit`, `Comments`/`Notes`).
- **Foundations (`references/foundations/`)**: Complete Web foundations extracted verbatim from `https://designsystem-pearl.vercel.app/` and `/product/fsm.css` (tokens, color & 5 status families, Noto Sans typography & writing rules, shell/layout/4px spacing/5 breakpoints, 7+2 states/motion/WCAG 2.2 AA/Lucide 1.9 icons).
- **Web Platform Guide (`references/platforms/web-react-nextjs.md`)**: React 19 + Next.js App Router structure, Server vs Client boundary, `next/font` Noto Sans, canonical primitives, Service Report register anatomy, performance practices, and 9-point pre-review checklist.
- **All 26 Web Components (`references/components/`)**: Complete Usage, Style tokens/measurements, Web HTML/React implementation & props, and WCAG 2.2 AA accessibility across 6 category files (`actions`, `inputs`, `navigation`, `data-display`, `feedback`, `overlays`).
- **Starter Assets (`assets/`)**: `tokens.css` (full production `:root` tokens + focus-visible + reduced-motion contract), `tailwind-v4-theme.css`, `tailwind-v3-preset.ts`, `tokens.ts` (`familyOf()`), `breakpoints.ts`, and `PULL_REQUEST_TEMPLATE.md`.
- **Automation Scripts (`scripts/`)**: Zero-dependency `audit-esco-ui.mjs` (14 compliance rules with inline `esco-exception:` support) and `sync-docs-check.mjs` (live route & token drift monitor against `references/.sync-manifest.json`).
- **Compliance Evals (`evals/`)**: 3 real Esco Web dev prompts + deliberate AI-slop and clean reference fixtures.

