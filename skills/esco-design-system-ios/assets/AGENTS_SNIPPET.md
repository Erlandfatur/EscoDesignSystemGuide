<!-- Paste this block into your iOS SwiftUI project's AGENTS.md, CLAUDE.md, or GEMINI.md -->

## Esco Design System — iOS Native / SwiftUI (Mandatory UI Contract)

- For ANY SwiftUI view or iOS UI change, **always load and follow `esco-design-system-ios` first**.
- Colors come exclusively from `Colors.xcassets` via `Color.esco*` and `StatusFamily` (never hardcode hex/RGB or `.blue`/`.gray` or branch on `colorScheme == .dark` inside views).
- Typography uses bundled Noto Sans via `Font.esco*` (`Font.custom(..., relativeTo:)`) so Dynamic Type scales up to accessibility sizes.
- Preserve standard iOS chrome, system back button + edge swipe, 48 pt minimum targets, SF Symbols, and `@Environment(\.accessibilityReduceMotion)`.
- Reuse shared primitives from `Design/` and `Components/` (`EscoTokens`, `EscoFont`, `EscoStatus`, `EscoStatusPill`, `EscoField`, `EscoPrimaryButton`, `EscoRecordActionButton`). Bootstrap missing files + `Colors.xcassets` with:
  ```bash
  node .agents/skills/esco-design-system-ios/scripts/init-esco-ios.mjs --all
  ```
- Before declaring any iOS UI task complete, run the deterministic auditor and resolve every `ERROR`:
  ```bash
  node .agents/skills/esco-design-system-ios/scripts/audit-esco-ios.mjs --changed
  ```
