<!-- Paste this block into your Flutter project's AGENTS.md, CLAUDE.md, or GEMINI.md -->

## Esco Design System — Flutter (Mandatory UI Contract)

- For ANY Flutter UI change (screens, widgets, themes, forms, sheets, status badges, or copy), **always load and follow `esco-design-system-flutter` first**.
- Never use `ColorScheme.fromSeed`, raw hex colors (`Color(0xFF...)`), or raw Material palette colors (`Colors.blue`, `Colors.grey`) inside widgets — read `Theme.of(context).colorScheme` and `Theme.of(context).extension<EscoStatus>()!`.
- Bundle `NotoSans` offline in `pubspec.yaml`; never hardcode `Colors.white` on primary fills (use `colorScheme.onPrimary` for dark mode).
- Reuse shared primitives from `lib/design/` and `lib/widgets/` (`esco_tokens.dart`, `esco_status.dart`, `esco_theme.dart`, `EscoStatusPill`, `EscoField`, `showEscoPickerSheet`). Bootstrap missing files with:
  ```bash
  node .agents/skills/esco-design-system-flutter/scripts/init-esco-flutter.mjs --all
  ```
- Before declaring any Flutter UI task complete, run the deterministic auditor and resolve every `ERROR`:
  ```bash
  node .agents/skills/esco-design-system-flutter/scripts/audit-esco-flutter.mjs --changed
  ```
