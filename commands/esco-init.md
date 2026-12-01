---
description: Detect the current project stack (Web React/Next.js, Flutter, or iOS SwiftUI) and bootstrap Esco Design System tokens and golden components.
---

Inspect the workspace root to detect the project platform:
- `package.json` (React / Next.js) -> load the `esco-design-system` skill and run its `scripts/init-esco-web.mjs --all --dry-run` first, show the plan, then apply with `--all`.
- `pubspec.yaml` (Flutter) -> load `esco-design-system-flutter` and run `scripts/init-esco-flutter.mjs --all --dry-run`, show the plan, then apply with `--all`.
- `*.xcodeproj`, `*.xcworkspace`, or `Package.swift` (iOS SwiftUI) -> load `esco-design-system-ios` and run `scripts/init-esco-ios.mjs --all --dry-run`, show the plan, then apply with `--all` (including generating `Design/Colors.xcassets`).

After bootstrapping, report the created files and exact next wiring steps (e.g., `globals.css` + `Noto_Sans`, `pubspec.yaml` fonts, or Xcode `UIAppFonts` in `Info.plist`).
