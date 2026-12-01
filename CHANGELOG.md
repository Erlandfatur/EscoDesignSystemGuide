# Changelog

All notable changes to the Esco Design System AI Skill repository are documented here.

## [1.7.0] - 2026-12-01

### Added
- **Interactive MCP App Dashboard (`mcp-server/`, `mcp_config.json`, `.mcp.json`)**: Pre-bundled zero-install MCP App server (`mcp-server/bundle/server.mjs`) and self-contained CSP-compliant HTML UI (`ui://esco/dashboard.html`, MIME `text/html;profile=mcp-app`) for Antigravity (`aux_pane` & `global` sidebar entrypoints) and Claude Code.
- **Dashboard Capabilities**: Live Multi-Platform Audit Board (`esco_run_audit` + "Ask AI to fix" via `app.sendMessage`), Web/Flutter/iOS Tokens & Golden Components Explorer (Light/Dark host-theme aware), 1-Click Dry-Run/Apply Bootstrapper (`esco_bootstrap_project`), and Live Upstream Sync Monitor (`esco_check_upstream`).
- **End-to-End MCP Stdio Protocol Verification**: Added real JSON-RPC stdio server integration test in `evals/test-auditor.mjs` verifying `initialize`, `tools/list`, `resources/read` (`ui://esco/dashboard.html`), `open_esco_dashboard`, and `esco_run_audit`.

## [1.6.0] - 2026-12-01

### Added
- **Multi-Agent Plugin & Marketplace Packaging**: Added root `plugin.json` + `assets/logo.svg` (Antigravity native plugin format) and `.claude-plugin/plugin.json` + `.claude-plugin/marketplace.json` (Claude Code `/plugin marketplace add Erlandfatur/EscoDesignSystemGuide`) bundling all 4 skills (`esco-design-system`, `esco-design-system-flutter`, `esco-design-system-ios`, `uiux-dev-alignment`) as a single installable unit.
- **Slash Commands (`commands/`)**: Added `/esco-init`, `/esco-audit`, and `/esco-align` plugin commands for 1-step multi-platform bootstrapping, changed-file compliance auditing, and pre-build UI/UX-to-Dev alignment.
- **CI Manifest Validation**: Added automated JSON and logo validation in `.github/workflows/ci.yml`.

## [1.5.0] - 2026-12-01

### Added
- **Flutter Platform Skill (`skills/esco-design-system-flutter/`)**: Grounded verbatim in `/get-started/flutter` — explicit Light/Dark `ColorScheme` (`esco_tokens.dart`, `esco_status.dart` `ThemeExtension` + `familyOf()`, `esco_theme.dart` with zero `ColorScheme.fromSeed`), golden Dart widgets (`EscoStatusPill`, `EscoField`, `showEscoPickerSheet` / `SheetHeader`), `init-esco-flutter.mjs` bootstrapper, `audit-esco-flutter.mjs` static Dart auditor, and `AGENTS_SNIPPET.md`.
- **iOS Native SwiftUI Platform Skill (`skills/esco-design-system-ios/`)**: Grounded verbatim in `/get-started/ios` — `EscoTokens.swift`, Dynamic Type `EscoFont.swift`, `EscoStatus.swift` + `familyOf()`, `COLORS_XCASSETS_SPEC.json`, golden SwiftUI components (`EscoStatusPill`, `EscoField`, `EscoPrimaryButton`, `EscoRecordActionButton`), `init-esco-ios.mjs` (auto-generates all 20 Light/Dark Xcode `Colors.xcassets/*.colorset/Contents.json` files), `audit-esco-ios.mjs` static Swift auditor, and `AGENTS_SNIPPET.md`.
- **CI & Automated Regression Coverage**: Extended `evals/test-auditor.mjs` (+4 Flutter/iOS auditor & bootstrapper test suites = 22 assertions total) and `.github/workflows/ci.yml` to verify all 4 skills and strict asset audits across Web, Flutter, and iOS.

## [1.4.1] - 2026-12-01

### Added
- **Greenfield Intake Check (`skills/uiux-dev-alignment/SKILL.md`)**: Instructs AI agents to scan the repository first (`docs/`, `PRD*`, `prisma/schema.prisma`, API specs) and, when missing on a new project/module, ask once for Minimum Viable Context (short PRD/brief, data schema/fields, optional API/wireframe) with a non-blocking 3–5 question fallback.

## [1.4.0] - 2026-12-01

### Added
- **Companion Skill `uiux-dev-alignment` (`skills/uiux-dev-alignment/`)**: Framework-agnostic UI/UX <-> Dev functional alignment skill with two operating modes — *Designer -> Dev Async Question Sheet + State Matrix* and *AI Pre-Build Functional Contract Check* — governed by anti-interrogation rules (skip trivial tweaks, inspect codebase first, cap to 3–7 high-impact questions with recommended defaults).
- **Pattern Question Playbook & Handoff Template**: Added `references/question-playbook.md` (Tables, Forms, Detail/Status Workflows, Search/Filters, Bulk/Export, Permissions, Effort-vs-Impact phrasing) and `assets/DEV_ALIGNMENT_TEMPLATE.md`.
- **Multi-Skill CI & Docs**: Extended `.github/workflows/ci.yml` frontmatter verification and `README.md` install instructions to cover both `esco-design-system` and `uiux-dev-alignment`.

## [1.3.0] - 2026-12-01

### Added
- **11 Additional Golden TSX Primitives (`skills/esco-design-system/assets/components/`)**: Expanded starter `components/ui/` library from 4 to 15 production-ready, zero-`any` primitives — adding `AppShell.tsx` (`AppNavbar`, `Sidebar` with high-contrast navy focus ring, `PageHeader`), `Breadcrumb.tsx`, `Checkbox.tsx` (native `indeterminate` + `CheckboxGroup`), `Tag.tsx` (`Flag`, `CountChip`, `ToolChip`), `Tabs.tsx` (roving tabindex keyboard navigation + `TabPanel`), `RecordCard.tsx` (`RecordCard`, `PanelCard`), `RegisterTable.tsx` (`RegisterTable`, `SelectionBar`, `EmptyState`), `Pagination.tsx` (register footer + rail variant), `Menu.tsx` (anchored keyboard menu + radio items), `Toast.tsx` (single polite `aria-live` region + `InlineBanner`), `Skeleton.tsx`, plus `SelectField` in `Field.tsx`.
- **Canonical CSS Harmonization (`assets/components/esco-ui.css`)**: Added token-pure styles for all 15 golden primitives and aliased `.freq`/`.fhelp`/`.ferr`/`.b-open` so canonical docs snippets and TSX components stay 1:1 aligned.
- **Standalone Visual Component Catalog (`preview/index.html`)**: Zero-dependency browser QA showcase importing `assets/tokens.css` + `assets/components/esco-ui.css` directly (kept outside `assets/` so `init-esco-web.mjs` never copies it into production apps).

### Changed
- Updated `init-esco-web.mjs`, `SKILL.md`, `AGENTS_SNIPPET.md`, `README.md`, and `evals/test-auditor.mjs` to bootstrap, enforce reuse of, and verify all 15 golden components.

## [1.2.0] - 2026-11-27

### Added
- **UX Craftsmanship, Visual Hierarchy & Non-Regression Foundation (`references/foundations/ux-hierarchy-and-non-regression.md`)**: Codifies the 5-Point Existing-Value Inventory (preserving fields, actions, interaction models, edge states, and zero click-tax when iterating on existing screens), the 3-Second Scan Test, Esco's 5 Visual Hierarchy levers (>= 2x proximity ratio, type + `--fg`..`--fg-4` ink pairing, max 2 elevation planes, single focal point), and operational UX ergonomics.
- **Kernel & Playbook Integration**: Embedded Non-Regression UX and Visual Hierarchy mandates directly into `SKILL.md` (kernel + Anti-Slop Intercept table + Pre-Ship Verification Gate), `references/anti-slop-playbook.md`, `assets/AGENTS_SNIPPET.md`, and `assets/PULL_REQUEST_TEMPLATE.md`.

## [1.1.0] - 2026-11-27

### Added
- **Golden Starter UI Primitives (`skills/esco-design-system/assets/components/`)**: Production-ready, zero-`any` `Button.tsx` (`Button` + `IconButton`), `Field.tsx` (`TextField` + `TextAreaField`), `StatusPill.tsx` (`StatusPill` + `StateControl`), `Dialog.tsx` (native `<dialog>` + `showModal()` + focus restore), and `esco-ui.css` — all passing `audit-esco-ui.mjs --strict`.
- **1-Command Web Bootstrapper (`scripts/init-esco-web.mjs`)**: Auto-detects `src/` and Tailwind v4 / v3 / plain CSS, supports `--all`, `--with-components`, `--with-pr-template`, `--dry-run`, and safe skip-existing defaults.
- **Auditor Upgrades (`scripts/audit-esco-ui.mjs`)**: Added `--changed` & `--base <ref>` Git diff modes, `ESCO-A11Y-005` (catches non-native `<div role="dialog">`), and `ESCO-PRI-001` (catches multiple filled primary buttons in the same action region).
- **Anti-Under-Trigger Snippet (`assets/AGENTS_SNIPPET.md`)**: Drop-in rule block for project `AGENTS.md` / `CLAUDE.md` / `GEMINI.md` files.
- **Automated Regression Suite (`evals/test-auditor.mjs`)**: 18 end-to-end assertions verifying all 16 auditor rules, inline `esco-exception:` suppression, `--changed` Git diff mode, golden starter assets, and `init-esco-web.mjs` bootstrap behavior — wired into GitHub Actions CI.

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

