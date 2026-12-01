---
description: Run UI/UX-to-Dev functional alignment before designing or coding a new screen or workflow (surfaces data constraints, state matrix, permissions, and async dev questions).
---

Load and follow the `uiux-dev-alignment` skill for the user's current screen, PRD, wireframe, or feature request:
1. Silently scan the repository first for existing schemas (`prisma/schema.prisma`, SQL, types), API contracts, and `docs/`/`PRD*` files.
2. If on a greenfield project/module without existing specs, run the Intake Check once with a non-blocking 3–5 question fallback.
3. Produce a concise **Dev Alignment Brief**: 2–3 line proposed flow, **3–7 grouped high-impact questions with recommended defaults**, a complete **State Matrix** (Rest, Loading, Empty, No-match, Error, Null/Overflow, Restricted), and a short async Slack/Teams copy-paste message.
