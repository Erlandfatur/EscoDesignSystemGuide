---
description: Run the deterministic Esco Design System compliance auditor on changed UI files (Web, Flutter, or iOS SwiftUI) and summarize or fix violations.
---

Detect the active platform(s) in the workspace and run the matching Esco auditor on Git-changed files (or explicit target paths passed by the user):
- Web (`.tsx`, `.ts`, `.jsx`, `.js`, `.css`, `.scss`): run `audit-esco-ui.mjs --changed` (from `esco-design-system`).
- Flutter (`.dart`): run `audit-esco-flutter.mjs --changed` (from `esco-design-system-flutter`).
- iOS SwiftUI (`.swift`): run `audit-esco-ios.mjs --changed` (from `esco-design-system-ios`).

Report the exact counts (files scanned, errors, warnings, documented exceptions). Fix every `ERROR` finding and review every `WARN` finding (fixing it or documenting an explicit `// esco-exception: <reason>` if genuinely unavoidable), then re-run the auditor until `ERROR` count is `0`.
