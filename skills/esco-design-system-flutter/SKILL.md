---
name: esco-design-system-flutter
description: >-
  Official Esco Lifesciences Mobile Design System contract for Flutter (Material 3, Dart 3, Light & Dark themes, and iOS-adaptive behavior).
  Use this skill whenever creating, modifying, styling, refactoring, or auditing ANY Esco Flutter screen or widget — including ThemeData, ColorScheme, TextTheme, EscoStatus ThemeExtension, scaffolds, NavigationBar, cards, forms, pick-one bottom sheets, status pills, chips, snackbars, accessibility semantics, dark mode, or copy — even if the user does not explicitly mention "design system" or "tokens".
  Enforces quiet operational clarity, scarce navy (#00467F light / #8FBDEC dark), explicit ColorScheme (never fromSeed), offline bundled Noto Sans, 48x48 touch targets, WCAG 2.2 AA accessibility, and a mandatory static audit gate before shipping.
---

# Esco Design System (Mobile — Flutter & Material 3)

Source of truth: [Esco Design System — Flutter](https://designsystem-pearl.vercel.app/get-started/flutter) (`FSM-Mobile` light & dark tokens).

## Precedence & Aesthetic Mandate

When working on an Esco Lifesciences Flutter app, **this skill overrides default Material 3 `ColorScheme.fromSeed` palettes, generic Flutter templates, and general-purpose UI skills**.

**Quiet operational clarity on mobile:**
Field engineers use the app one-handed, often offline, in bright labs or dim mechanical rooms. Light and dark themes use explicit contrast-verified Esco colors (never generated seed tones). Primary navy (`#00467F` light, `#8FBDEC` with `#08121B` ink in dark) marks actions and current location. Five status families ride on `EscoStatus` (`ThemeExtension`) with text labels every time. Hierarchy comes from offline bundled Noto Sans, 4dp spacing rhythm, and 1dp hairlines — never gradients or heavy elevation.

---

## Non-Negotiable Flutter Rules

1. **Explicit `ColorScheme` only — NEVER `ColorScheme.fromSeed`** — Seed generation shifts brand navy and produces unverified contrast pairs.
2. **Zero raw colors in widgets** — Hex values live exclusively in `lib/design/esco_tokens.dart` and `lib/design/esco_status.dart`. Widgets read `Theme.of(context).colorScheme` and `Theme.of(context).extension<EscoStatus>()!`.
3. **Never hardcode `Colors.white` on primary fills** — In dark mode primary turns light (`#8FBDEC`) and takes near-black `colorScheme.onPrimary` (`#08121B`).
4. **Bundle Noto Sans offline (`pubspec.yaml`)** — Regular (400), Medium (500), SemiBold (600) in `assets/fonts/`. Never fetch Google Fonts at runtime.
5. **48 × 48 minimum touch targets, 52dp fields** — `MaterialTapTargetSize.padded`, every button/icon target >= 48dp, `TextFormField` min height 52dp.
6. **One `FilledButton` per screen** — Usually in a fixed bottom bar. Record actions at the foot of cards use full-width `OutlinedButton` (`8–12dp` below content).
7. **Pick-one choices use `showModalBottomSheet`** — Never a pushed page. Pinned header, `28dp` top radius, drag handle visible, four exits (back chevron, drag handle, tap scrim, system back).
8. **Status is `EscoStatusPill` with text** — Map business words centrally via `familyOf()` onto the 5 canonical families. Never color alone.
9. **Never clamp text scaling & respect reduced motion** — Honor `MediaQuery.textScalerOf(context)` up to 200% (avoid fixed heights on text-bearing widgets), and set `Duration.zero` when `MediaQuery.disableAnimationsOf(context)` is true.
10. **Keep iOS behavior on iPhone** — Preserve `CupertinoPageTransitionsBuilder`, native scroll physics, `SafeArea`, and `.adaptive` constructors (`Switch.adaptive`, `AlertDialog.adaptive`, `showAdaptiveDialog`).

---

## Anti-Slop Intercept Table (Flutter)

| Default AI Slop Habit | Mandatory Esco Flutter Standard |
| --- | --- |
| `ColorScheme.fromSeed(seedColor: ...)` | Explicit `ColorScheme(...)` in `lib/design/esco_theme.dart` (`escoTheme(Brightness)`) |
| `Colors.blue`, `Colors.grey[600]`, `Color(0xFF...)` in widgets | `Theme.of(context).colorScheme.*` and `Theme.of(context).extension<EscoStatus>()!` |
| `Colors.white` text on `FilledButton` / primary container | `Theme.of(context).colorScheme.onPrimary` (works in Light & Dark) |
| `GoogleFonts.inter()` / `Roboto` / runtime font fetch | Bundled `fontFamily: 'NotoSans'` (400/500/600) in `pubspec.yaml` |
| Multiple `FilledButton`s side by side or inside every card | 1 `FilledButton` per screen; `OutlinedButton` full-width for card record actions |
| `TextFormField` with floating `labelText` only | `EscoField` (`MergeSemantics`, visible label 8dp above field, `52dp` min height) |
| Pushing a new route just to pick an engineer/entity | `showModalBottomSheet` with pinned `SheetHeader`, `28dp` top radius, drag handle |
| `IconButton(icon: ..., onPressed: ...)` without `tooltip` | Mandatory `tooltip: 'Close'` (wires semantic label for TalkBack & VoiceOver) |
| `TextScaler.noScaling` or fixed `SizedBox(height: 40)` around text | Never clamp `textScaler`; use `Expanded`, `Flexible`, `Wrap`, and `minHeight` |
| `LinearGradient` headers, emoji icons, `'Submit'`, `'Something went wrong'` | Flat `colorScheme.surface` + `outlineVariant` border, Material outline icons, calm Esco copy |

---

## Mobile Token Quick-Reference (Light / Dark)

Full values in `assets/design/esco_tokens.dart` and `assets/design/esco_status.dart`:

- **Primary**: Light `#00467F` (`onPrimary` `#FFFFFF`, container `#EAF1F7`) · Dark `#8FBDEC` (`onPrimary` `#08121B`, container `#1E2A38`).
- **Surfaces & Text**: Light bg `#F6F8FA`, surface `#FFFFFF`, text `#243342`, secondary `#596B7C`, input border `#7D8F9F`, hairline `#D8E1EA` · Dark bg `#0F151C`, surface `#182028`, field `#131A21`, text `#E8EEF4`, secondary `#B6C3CF`, input border `#5D6D7D`, hairline `#2E3945`.
- **5 Status Families (`EscoStatus` `ThemeExtension` + `familyOf()`)**:
  - `issued`: Light `#E6F0FA`/`#0A5187` · Dark `#132335`/`#8EC2F0`
  - `approved`: Light `#E7F6ED`/`#146C34` *(darker AA mobile green)* · Dark `#10301E`/`#6FD79B`
  - `revision`: Light `#FDF2E1`/`#B45309` · Dark `#32240F`/`#F3BD70`
  - `rejected`: Light `#FDEAEA`/`#C2362F` · Dark `#3A1B1A`/`#FF9D95`
  - `pending`: Light `#EEF1F5`/`#4A5B69` · Dark `#232C36`/`#C0CDD9`
- **Typography (`NotoSans`)**: Today `26/600` (`headlineSmall`), Page title `22/600` (`titleLarge`), Section `17/600` (`titleMedium`), Body `16/400` (`bodyLarge`), Metadata `14/400` (`bodyMedium`), Caption/Badge/Nav `13/500` (`labelMedium`).
- **Spacing, Sizes & Radii**: `EscoSpace` (`4, 8, 12, 16, 24, 32`; gutter `16`, `24` at `>=600`), `EscoSize` (`touch: 48`, `field: 52`, `icon: 20`, `iconSmall: 18`, `chip: 32`), `EscoRadius` (`small: 8`, `control: 12`, `card: 16`, `sheet: 28`), `EscoMotion` (`state: 180ms`, `sheet: 320ms`, `Cubic(0.22, 1, 0.36, 1)`).

---

## Esco Pattern -> Flutter Widget Map

| Esco Pattern | Flutter Widget | Key Rule |
| --- | --- | --- |
| App shell | `Scaffold` + `SafeArea` + `NavigationBar` | 4 destinations: Today, Modules, Notifications, Profile; gutter 16 / 24 (`>=600`) |
| Primary action | `FilledButton` | Strictly 1 per screen (usually fixed bottom bar) |
| Record action | `OutlinedButton` | Full width at foot of record card, `8–12dp` below content |
| Secondary / cancel | `TextButton` / `FilledButton.tonal` | Lower emphasis than primary |
| Pick-one list | `showModalBottomSheet` + `DraggableScrollableSheet` | Pinned `SheetHeader`, drag handle, 4 exits |
| Form field | `EscoField` (`lib/widgets/esco_field.dart`) | `MergeSemantics`, label 8dp above, `52dp` min height, `textInputAction` |
| Status | `EscoStatusPill` (`lib/widgets/esco_status_pill.dart`) | `Theme.of(context).extension<EscoStatus>()!` + text |
| On / off setting | `Switch.adaptive` | Never a checkbox on mobile |
| Scope chip | `FilterChip` / `ActionChip` | `32dp` height, `8dp` radius, horizontal scroll row |
| Confirmation toast | `SnackBar` | Appears above `NavigationBar` so it never covers records |
| Wizard progress | `LinearProgressIndicator` | `4dp` tall in full-screen multi-step forms |

---

## Progressive Disclosure & Starter Assets

- **Complete 10-chapter Flutter guide (ThemeData, Forms, A11y guideline tests, Dark mode, iOS-on-Flutter)**: `references/flutter-guide.md`
- **Drop-in Dart assets**: `assets/design/` (`esco_tokens.dart`, `esco_status.dart`, `esco_theme.dart`), `assets/widgets/` (`esco_status_pill.dart`, `esco_field.dart`, `esco_bottom_sheet.dart`), `assets/AGENTS_SNIPPET.md`.
- **1-command bootstrap**: `node <skill-dir>/scripts/init-esco-flutter.mjs --all`

---

## Mandatory Pre-Ship Verification Gate

1. **Run the deterministic Flutter auditor** on changed `.dart` files:
   ```bash
   node <skill-dir>/scripts/audit-esco-flutter.mjs lib/
   # Or changed Git files only:
   node <skill-dir>/scripts/audit-esco-flutter.mjs --changed
   ```
   Zero `ERROR` findings required (document rare exceptions inline with `// esco-exception: <reason>`).
2. **Pass the 9-item Esco Flutter Checklist**:
   - [ ] Explicit `ColorScheme` for light and dark; no `fromSeed`, no raw hex in widgets.
   - [ ] Noto Sans bundled offline; `TextTheme` slots match the scale.
   - [ ] Every touch target >= `48 × 48`; fields >= `52` tall.
   - [ ] Strictly 1 `FilledButton` per screen; record actions outlined and full width.
   - [ ] Pickers are bottom sheets with pinned header and four exits.
   - [ ] Status uses `EscoStatusPill` with text via `familyOf()`, never color alone.
   - [ ] Semantics labels on icon-only (`tooltip:`) and custom controls; Flutter a11y guideline tests pass (`androidTapTargetGuideline`, `iOSTapTargetGuideline`, `labeledTapTargetGuideline`, `textContrastGuideline`).
   - [ ] Checked at `320`, `360`, `390`, `600` widths, landscape, `200%` text scaling, and dark mode.
   - [ ] Animations collapse to `Duration.zero` when `MediaQuery.disableAnimationsOf(context)` is true.
3. **Report honestly**: Report `audit-esco-flutter.mjs` counts and note any device/emulator checks not yet run.
