# Esco Design System — AI Agent Skill

Official multi-agent engineering skill for building Esco Lifesciences web applications (**React 19, Next.js App Router, TypeScript, CSS Custom Properties, and Tailwind CSS v3/v4**) grounded verbatim in [Esco Design System](https://designsystem-pearl.vercel.app/).

Built to stop AI UI slop and enforce Esco's **quiet operational clarity** across Antigravity, Claude Code, Cursor, Trae, Codex, and any tool supporting the open `SKILL.md` standard.

## What's Inside

```text
skills/
├── esco-design-system/
│   ├── SKILL.md                    # Lean cognitive kernel (<200 lines) loaded on trigger
│   ├── references/
│   │   ├── anti-slop-playbook.md   # Visual, structural, code & Esco copy anti-slop guide
│   │   ├── foundations/            # Tokens, color/status, typography/content, layout/responsive, states/motion/a11y/icons, UX hierarchy & non-regression
│   │   ├── platforms/              # Web React 19 + Next.js App Router architecture & 9-check PR gate
│   │   ├── components/             # All 26 Web components (Usage, Style tokens, HTML/React API, A11y)
│   │   └── patterns/               # Upstream tracking for upcoming /patterns/* pages
│   ├── assets/                     # Drop-in SSOT tokens, Tailwind v4/v3 themes, 15 golden TSX primitives, PR & AGENTS snippets
│   └── scripts/
│       ├── init-esco-web.mjs       # 1-command project bootstrapper (tokens, Tailwind, components/ui, PR template)
│       ├── audit-esco-ui.mjs       # Zero-dependency CLI scanner (16 compliance & anti-slop rules + --changed)
│       └── sync-docs-check.mjs     # Detects new tokens or newly published pages on designsystem-pearl.vercel.app
├── esco-design-system-flutter/     # Mobile Flutter (Material 3, Dart 3, Light/Dark ThemeExtension, Dart auditor)
│   ├── SKILL.md
│   ├── references/flutter-guide.md
│   ├── assets/                     # lib/design/* (tokens, status, theme) + lib/widgets/* + AGENTS_SNIPPET.md
│   └── scripts/                    # init-esco-flutter.mjs & audit-esco-flutter.mjs
├── esco-design-system-ios/         # Mobile iOS Native (SwiftUI, Apple HIG, Dynamic Type, Colors.xcassets generator, Swift auditor)
│   ├── SKILL.md
│   ├── references/ios-swiftui-guide.md
│   ├── assets/                     # Design/*.swift, Components/*.swift, COLORS_XCASSETS_SPEC.json, AGENTS_SNIPPET.md
│   └── scripts/                    # init-esco-ios.mjs & audit-esco-ios.mjs
└── uiux-dev-alignment/             # Companion skill: UI/UX <-> Dev functional discovery, state matrix & async question sheets
    ├── SKILL.md                    # 2 modes (Designer->Dev & AI Pre-Build) + anti-interrogation rules
    ├── references/
    │   └── question-playbook.md    # Pattern-specific dev questions (Tables, Forms, Workflows, Search, Bulk/Export)
    └── assets/
        └── DEV_ALIGNMENT_TEMPLATE.md
```

---

## Install for Your AI Coding Tool

### Option 1 — Plugin Bundle + Interactive MCP App Dashboard (Claude Code & Antigravity)
Installs all 4 skills (`esco-design-system`, `esco-design-system-flutter`, `esco-design-system-ios`, `uiux-dev-alignment`), slash commands (`/esco-init`, `/esco-audit`, `/esco-align`), and the **self-contained Esco MCP App Dashboard** (zero `npm install` needed — pre-bundled in `mcp-server/bundle/`):

```bash
/plugin marketplace add Erlandfatur/EscoDesignSystemGuide
/plugin install esco-design-system@esco-design-system-marketplace
```

*(Antigravity also discovers [plugin.json](plugin.json) + [mcp_config.json](mcp_config.json) + `assets/logo.svg` + `skills/` directly, adding the **Esco Design System** dashboard to the side pane `+` menu and left sidebar.)*

### Option 2 — Cross-Agent Skills CLI (`npx skills`)
Works with Antigravity, Claude Code, Cursor, Codex, Trae, and other Agent Skills clients:

```bash
# Esco Design System — Web (React / Next.js + 15 golden TSX components + 16-rule auditor)
npx skills add Erlandfatur/EscoDesignSystemGuide --skill esco-design-system

# Esco Design System — Flutter (Material 3, Light/Dark ThemeExtension, Dart bootstrapper & auditor)
npx skills add Erlandfatur/EscoDesignSystemGuide --skill esco-design-system-flutter

# Esco Design System — iOS Native (SwiftUI, HIG, Colors.xcassets generator & Swift auditor)
npx skills add Erlandfatur/EscoDesignSystemGuide --skill esco-design-system-ios

# Companion UI/UX <-> Dev functional alignment skill (question sheets, state matrix, pre-build checks)
npx skills add Erlandfatur/EscoDesignSystemGuide --skill uiux-dev-alignment
```

### Option 3 — Per-Repository Install (Recommended for Team Projects)
Copy `skills/esco-design-system/` directly into your Esco web repo so every developer and agent picks it up automatically from Git:

- **Antigravity / Codex / Trae (`.agents/skills/`)**:
  ```bash
  # macOS / Linux
  mkdir -p .agents/skills && cp -R path/to/EscoDesignSystemGuide/skills/esco-design-system .agents/skills/

  # Windows (PowerShell)
  New-Item -ItemType Directory -Force -Path .agents\skills | Out-Null
  Copy-Item -Recurse path\to\EscoDesignSystemGuide\skills\esco-design-system .agents\skills\
  ```

- **Claude Code (`.claude/skills/`)**:
  ```bash
  # macOS / Linux
  mkdir -p .claude/skills && cp -R path/to/EscoDesignSystemGuide/skills/esco-design-system .claude/skills/

  # Windows (PowerShell)
  New-Item -ItemType Directory -Force -Path .claude\skills | Out-Null
  Copy-Item -Recurse path\to\EscoDesignSystemGuide\skills\esco-design-system .claude\skills\
  ```

### Option 4 — Global Machine-Local Install
- **Antigravity**: Copy `skills/esco-design-system/` into `~/.gemini/config/skills/esco-design-system`
- **Claude Code**: Copy `skills/esco-design-system/` into `~/.claude/skills/esco-design-system`

---

## Project Starter Setup (Web React / Next.js)

### 1-Command Bootstrap (Recommended)
Auto-detects `src/` layout and Tailwind v4 / v3 / plain CSS, never overwrites existing files unless `--force` is passed:

```bash
# Preview what will be copied
node .agents/skills/esco-design-system/scripts/init-esco-web.mjs --all --dry-run

# Bootstrap tokens, styling theme, golden components/ui/*, and PR template
node .agents/skills/esco-design-system/scripts/init-esco-web.mjs --all
```

Flags: `--styling=auto|tailwind-v4|tailwind-v3|css`, `--with-components`, `--with-pr-template`, `--all`, `--src` / `--no-src`, `--force`, `--dry-run`.

### Prevent AI Under-Triggering (`AGENTS.md` / `CLAUDE.md`)
Paste [assets/AGENTS_SNIPPET.md](skills/esco-design-system/assets/AGENTS_SNIPPET.md) into your project's root `AGENTS.md`, `CLAUDE.md`, or `GEMINI.md` so AI agents always load `esco-design-system` and run `audit-esco-ui.mjs --changed` even on short UI prompts.

### Manual Copy Reference
- `assets/tokens.css` -> `styles/tokens.css` (imported at top of `app/globals.css`)
- `assets/tokens.ts` -> `lib/tokens.ts` (typed mirror for charts/canvas + `familyOf()` status mapper)
- `assets/breakpoints.ts` -> `lib/breakpoints.ts` (`1180`, `900`, `780`, `640`)
- `assets/tailwind-v4-theme.css` (Tailwind v4) or `assets/tailwind-v3-preset.ts` (Tailwind v3)
- `assets/components/` -> `components/ui/` (`AppShell.tsx`, `Breadcrumb.tsx`, `Button.tsx`, `Field.tsx`, `Checkbox.tsx`, `StatusPill.tsx`, `Tag.tsx`, `Tabs.tsx`, `RecordCard.tsx`, `RegisterTable.tsx`, `Pagination.tsx`, `Dialog.tsx`, `Menu.tsx`, `Toast.tsx`, `Skeleton.tsx`) + `styles/esco-ui.css`
- `assets/PULL_REQUEST_TEMPLATE.md` -> `.github/PULL_REQUEST_TEMPLATE.md`

### Visual Component Catalog (`preview/index.html`)
Open `preview/index.html` directly in any browser to inspect and interact with live Esco tokens (`assets/tokens.css`) and golden component styles (`assets/components/esco-ui.css`) — buttons, loading states, forms, indeterminate checkboxes, status pills, tabs, sortable register table with selection bar, record cards, native `<dialog>`, anchored menus, and toasts — without setting up Next.js. This preview lives outside `assets/` so `init-esco-web.mjs` never copies it into production repositories.

---

## Deterministic UI Auditor (`audit-esco-ui.mjs`)

Agents using this skill are required to run the auditor before declaring UI work complete. You can also run it locally or in CI (zero npm dependencies, Node 18+):

```bash
# Scan src/ or specific changed files
node skills/esco-design-system/scripts/audit-esco-ui.mjs src/

# Scan only Git-modified / staged / untracked UI files (ideal for legacy repos)
node skills/esco-design-system/scripts/audit-esco-ui.mjs --changed

# In PR CI: scan all UI files changed since origin/main
node skills/esco-design-system/scripts/audit-esco-ui.mjs --changed --base origin/main

# Strict mode (fail on WARN as well as ERROR)
node skills/esco-design-system/scripts/audit-esco-ui.mjs --changed --strict

# Machine-readable JSON output for CI
node skills/esco-design-system/scripts/audit-esco-ui.mjs src/ --json
```

If a rule needs a deliberate, reversible exception (Rule 10 of the Esco contract), document it directly on or above the line with `// esco-exception: <reason>` (or `/* esco-exception: <reason> */`).

---

## Tracking Upstream Design System Updates

When the Esco Design System site publishes new tokens, components, or the 11 upcoming `/patterns/*` guides, detect drift with:

```bash
node skills/esco-design-system/scripts/sync-docs-check.mjs
```

After updating the references/assets to match upstream, refresh the baseline manifest:

```bash
node skills/esco-design-system/scripts/sync-docs-check.mjs --write-manifest
```

---

## Roadmap

- **V1.7 (Current)**: Multi-agent **Plugin & Marketplace Bundle** + **Interactive MCP App Dashboard** (`mcp-server/bundle/server.mjs` + self-contained CSP-safe `dashboard.html` with Live Audit Board, Web/Flutter/iOS Token & Component Explorer, 1-Click Bootstrapper, and Upstream Sync Monitor) alongside all 4 skills (**Web**, **Flutter**, **iOS SwiftUI**, **UI/UX <-> Dev Alignment**).
- **Next**: Sync `/patterns/*` guides once published upstream on `designsystem-pearl.vercel.app`.

