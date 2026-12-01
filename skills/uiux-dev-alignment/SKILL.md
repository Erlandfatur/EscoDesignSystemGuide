---
name: uiux-dev-alignment
description: >-
  Bridges UI/UX design and engineering by surfacing data constraints, edge-case states, permissions,
  and technical feasibility BEFORE high-fidelity design or frontend implementation begins.
  Use this skill whenever designing a new screen, flow, form, table/register, bulk action, or complex
  UI feature; preparing a UI/UX-to-developer handoff or list of questions to ask developers ("tanya ke dev",
  "handoff dev", "cek feasibility", "edge cases", "state matrix", "functional spec"); or before an AI
  agent starts coding an ambiguous or multi-state UI screen so it does not invent happy-path-only
  assumptions. Skip for trivial visual tweaks (spacing, color, copy) where behavior is already settled.
---

# UI/UX ↔ Dev Functional Alignment

Prevents the #1 source of expensive UI rework: designing or building a **happy-path-only** screen that breaks on real data, ignores permissions or backend limits, or forces developers into unnecessary engineering complexity.

This skill composes naturally with visual/component design skills (such as `esco-design-system`): run functional alignment **before** locking visual specs or writing complex UI code.

---

## Core Discipline (Read First — Anti-Interrogation Rules)

Good alignment feels like working with a senior product designer or staff engineer, never like filling out a 30-question form:

1. **Skip trivial work** — Do not trigger discovery interviews for small, unambiguous visual fixes (padding, alignment, color token swap, label rename) where functionality is already clear.
2. **Inspect the codebase first** — When working inside a repository, read existing schemas (`prisma/schema.prisma`, SQL, TypeScript types, API routes, existing components) to answer data-shape, validation, and capability questions yourself. Ask the user or developer **only about genuine gaps** not settled in code.
3. **Cap questions and bring a default** — Group questions cleanly into **at most 3–7 high-impact questions** (never 20). Pair each question with a **recommended default** so the developer or stakeholder can reply *"go with defaults"* or correct just one item.
4. **Ask early, not after hi-fi is locked** — Frame questions around *data, states, business rules, and effort trade-offs*, never around low-level code syntax (e.g., ask *"Can this table hold >1,000 rows so we need server pagination?"*, not *"Are you using `useMemo`?"*).

---

## New Project / New Module Intake Check

Before asking ad-hoc questions or inventing requirements on a greenfield project or brand-new module:

1. **Scan the repository silently first** for existing product & data sources (`docs/`, `PRD*`, `prisma/schema.prisma`, SQL/migrations, `types/`, API routes/OpenAPI specs, `AGENTS.md`).
2. **If those sources are missing**, pause **once** at the start and ask the user for whichever Minimum Viable Context they already have:
   - **Short PRD / Feature Brief** — user roles, key screens & flows, valid status transitions, destructive rules, and role permissions.
   - **Data Schema / Field Spec** — `schema.prisma`, ERD, or a simple field list (required vs nullable, max lengths, expected row scale).
   - *(Optional)* **API Contract** (supported sort/filter/search/error formats) and/or **rough wireframe / column priority order**.
3. **Always offer a zero-friction fallback** — explicitly tell the user: *"If you don't have these documents yet, no problem — just answer 3–5 quick questions and I'll draft the brief + state matrix before we design or build."* Never hard-block a user just because formal docs don't exist.

---

## Two Operating Modes

Detect which mode fits the user's request automatically:

### Mode A — Designer → Dev Question Sheet & State Matrix
**When**: The user is designing a feature/screen, reviewing a PRD/wireframe, or asking what to clarify with developers before handoff.

**Deliverable**:
1. **Context & Proposed Flow (2–3 lines)** — Restate what the screen does so the developer sees you came prepared with a concrete proposal, not an open-ended question.
2. **Async Dev Questions (3–7 grouped bullets)** — Organized by impact (Data & Volume, States & Edge Cases, Actions & Permissions, API & Feasibility), each carrying a clear **proposed default**.
3. **Complete State Matrix** — Compact table covering Rest, Loading, Empty, Error, Null/Overflow, Disabled/Read-only, and Permission-restricted states so nothing is missed in Figma.
4. **Ready-to-Send Async Message** — Short copy-pasteable Slack/Teams/PR message using `assets/DEV_ALIGNMENT_TEMPLATE.md`.

### Mode B — AI Pre-Build Functional Contract Check
**When**: The user asks the AI to build a new complex UI screen, multi-step form, register/table, workflow, or major redesign inside a codebase.

**Workflow**:
1. **Silent Codebase Audit (30 seconds)** — Check existing data models, API contracts, auth/RBAC roles, and shared UI primitives (`components/ui/`) first.
2. **Gap Triage**:
   - If **0–1 minor unknowns** exist → state your explicit assumptions briefly and proceed to build without blocking the user.
   - If **material product/technical ambiguities** exist (e.g., destructive irreversibility, server vs client pagination, permission rules, missing API fields) → pause once, ask **3–5 crisp questions with recommended defaults**, then implement after confirmation.
3. **Build with Full States** — Implement Rest, Loading (layout-preserving), Empty (actionable), Error (inline + recoverable), Null formatting, and Keyboard/Permission states — never ship happy-path only.

---

## The 5 Functional Alignment Axes

Evaluate every non-trivial screen against these five axes before finalizing design or code (detailed pattern questions live in `references/question-playbook.md`):

| Axis | Core Question to Answer | Why It Changes UI |
| --- | --- | --- |
| **1. Data & Volume** | Nullable fields? Max text length? 10 rows or 10,000 rows? Stale/live refresh? | Decides truncation/tooltips, null display (`—` / `Not set`), pagination, server-side search, and horizontal scroll. |
| **2. State Matrix** | What happens during loading, empty, zero-filter-match, validation error, network failure, or partial success? | Eliminates blank screens, layout shift, and vague `"Something went wrong"` dead ends. |
| **3. Actions & Rules** | Read-only vs editable? Auto-save vs explicit Save? Destructive action reversible or permanent (needs confirmation + reason)? | Decides button hierarchy, confirmation dialogs, unsaved-changes guards, and audit trails. |
| **4. Roles & Permissions** | Which roles see, create, edit, approve, or cancel? Hide restricted controls or disable with reason? | Prevents leaking forbidden actions or confusing users with dead buttons. |
| **5. Feasibility & Reuse** | Does the API already support sort/filter/bulk? What existing UI primitives or libraries already live in the repo? | Avoids costly custom builds when a small UX adjustment saves days of engineering effort. |

---

## Progressive Disclosure

Read the bundled files only when needed:
- **Pattern-specific question bank & examples** (Tables/Registers, Forms, Detail & Status Workflows, Search/Filters, Bulk & Export, Trade-off phrasing): `references/question-playbook.md`
- **Copy-pasteable async message & handoff checklist for developers**: `assets/DEV_ALIGNMENT_TEMPLATE.md`

