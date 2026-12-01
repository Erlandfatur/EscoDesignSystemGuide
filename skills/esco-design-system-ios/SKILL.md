---
name: esco-design-system-ios
description: >-
  Official Esco Lifesciences Mobile Design System contract for iOS Native (Swift, SwiftUI, Apple Human Interface Guidelines, Dynamic Type, VoiceOver, and Asset Catalog Light/Dark colors).
  Use this skill whenever creating, modifying, styling, refactoring, or auditing ANY Esco iOS SwiftUI screen or component — including Colors.xcassets, EscoTokens, EscoFont, EscoStatus, TabView, NavigationStack, buttons, EscoField forms, pick-one sheets, EscoStatusPill, SF Symbols, Dynamic Type, VoiceOver, Reduce Motion, or copy — even if the user does not explicitly mention "design system" or "tokens".
  Enforces quiet operational clarity, scarce navy (#00467F light / #8FBDEC dark), Asset Catalog colors (never hex in views), Noto Sans with Dynamic Type, 48x48 pt touch targets, standard iOS system chrome, and a mandatory static audit gate before shipping.
---

# Esco Design System (Mobile — iOS Native & SwiftUI)

Source of truth: [Esco Design System — iOS Native](https://designsystem-pearl.vercel.app/get-started/ios) (Apple HIG for behavior + Esco tokens for identity).

## Precedence & Aesthetic Mandate

When working on an Esco Lifesciences iOS app, **this skill overrides generic SwiftUI templates, default `.blue` tints, and general-purpose UI skills**.

**The HIG decides behavior; Esco tokens decide identity:**
Build screens in SwiftUI (drop to UIKit only via `UIViewRepresentable` for PDF viewing or signature capture). Keep standard iOS navigation bars, tab bars, materials (including Liquid Glass on iOS 26), and edge-swipe back gesture intact. Never paint opaque brand navy fills over system bars. Colors live in `Colors.xcassets` with Any, Dark, and High Contrast variants so views never branch on `@Environment(\.colorScheme)` for hex values.

---

## Non-Negotiable iOS SwiftUI Rules

1. **Asset Catalog colors only — zero raw hex or system `.blue`/`.gray` in views** — Reference `Color.esco*` (backed by `Colors.xcassets` with Light, Dark, and High Contrast appearances). Never branch on `colorScheme == .dark` to pick colors.
2. **Bundled Noto Sans with Dynamic Type (`Font.esco*`)** — Register `NotoSans-Regular/Medium/SemiBold.ttf` under `UIAppFonts` in `Info.plist`. Always tie sizes to system text styles via `Font.custom(..., size:, relativeTo:)`. Never use `fixedSize:` or fixed `.system(size:)`.
3. **48 × 48 pt touch targets, 52 pt fields** — Apple HIG minimum is 44 pt; Esco uses **48 pt** (`EscoSize.touch`) with `.contentShape(.rect)`. Text fields use `minHeight: 52` (`EscoSize.field`).
4. **Preserve system navigation chrome & edge-swipe back** — Keep `TabView` (4 tabs: Today, Modules, Notifications, Profile), one `NavigationStack` per tab, and the system back button. Never hide the back button to draw a custom one.
5. **One `.borderedProminent` primary action per screen** — Usually pinned in `.safeAreaInset(edge: .bottom)`. Card record actions use full-width `.bordered`. Destructive actions use `Button(role: .destructive)` behind `.confirmationDialog`.
6. **Pick-one choices use `.sheet` with `.presentationDetents` & visible drag indicator** — Never push a full page just to pick an engineer or entity. Long multi-step forms are pushed steps with a fixed bottom action bar.
7. **Visible label above every field (`EscoField`)** — Hide the visible label from VoiceOver (`.accessibilityHidden(true)`) while keeping the same label on `TextField(label, ...)` so VoiceOver announces it once, not twice.
8. **Status is `EscoStatusPill` with text** — Map business words centrally via `familyOf()` onto the 5 canonical families (`StatusIssuedBg/Fg`, etc.). Hide decorative dots with `.accessibilityHidden(true)`.
9. **SF Symbols only (no mixed icon sets)** — Map each shared Esco icon to one SF Symbol so icons scale with Dynamic Type and match system controls.
10. **VoiceOver, Dynamic Type & Reduce Motion** — Combine record rows (`.accessibilityElement(children: .combine)`), use `Label("Close", systemImage: "xmark").labelStyle(.iconOnly)` for icon buttons, check `@Environment(\.accessibilityReduceMotion)` -> `nil` animation, and reflow layouts at accessibility text sizes with `ViewThatFits` or `dynamicTypeSize.isAccessibilitySize`.

---

## Anti-Slop Intercept Table (iOS SwiftUI)

| Default AI Slop Habit | Mandatory Esco iOS Standard |
| --- | --- |
| `Color(red: ...)`, `Color(hex: ...)`, `.foregroundStyle(.blue)` / `.gray` | `Color.escoPrimary`, `Color.escoText`, `Color.escoTextSecondary` from `Colors.xcassets` |
| `colorScheme == .dark ? Color(...) : Color(...)` | Asset catalog color sets with Any + Dark + High Contrast variants |
| `.font(.system(size: 16))` or `Font.custom("Inter", fixedSize: 16)` | `Font.escoBody` (`Font.custom("NotoSans-Regular", size: 16, relativeTo: .callout)`) |
| `.navigationBarBackButtonHidden(true)` + custom chevron | System back button so iOS edge-swipe gesture never breaks |
| Opaque `.toolbarBackground(Color.escoPrimary, for: .navigationBar)` | Standard system chrome & materials; keep Esco color in content |
| Multiple `.buttonStyle(.borderedProminent)` buttons on one screen | 1 prominent primary per screen; `.bordered` for card record actions; `.borderless` for cancel |
| `Image(systemName: "xmark")` inside `.onTapGesture` | `Button { ... } label: { Label("Close", systemImage: "xmark").labelStyle(.iconOnly) }` + 48pt frame |
| `TextField("Placeholder", text: $x)` with no visible label above | `EscoField` (visible label above with `.accessibilityHidden(true)`, `52pt` minHeight, inline error) |
| Custom `withAnimation(.spring())` ignoring Reduce Motion | `withAnimation(reduceMotion ? nil : EscoMotion.sheet)` |
| `LinearGradient` cards, emoji icons, `"Submit"`, `"Something went wrong"` | Flat `Color.escoSurface` + `Color.escoOutline` border, SF Symbols, calm Esco copy |

---

## iOS Token Quick-Reference (Any Light / Dark)

Full values in `assets/Design/COLORS_XCASSETS_SPEC.json` and `assets/Design/EscoTokens.swift`:

- **Primary**: `EscoPrimary` `#00467F` / `#8FBDEC`, `EscoOnPrimary` `#FFFFFF` / `#08121B`, `EscoPrimaryContainer` `#EAF1F7` / `#1E2A38`.
- **Surfaces & Text**: `EscoBackground` `#F6F8FA` / `#0F151C`, `EscoSurface` `#FFFFFF` / `#182028`, `EscoText` `#243342` / `#E8EEF4`, `EscoTextSecondary` `#596B7C` / `#B6C3CF`, `EscoOutline` `#D8E1EA` / `#2E3945`, `EscoInputBorder` `#7D8F9F` / `#5D6D7D`, `EscoError` `#C2362F` / `#FF9D95`.
- **5 Status Families (`Status<Family>Bg` / `Status<Family>Fg`)**:
  - `Issued`: `#E6F0FA`/`#0A5187` (Light) · `#132335`/`#8EC2F0` (Dark)
  - `Approved`: `#E7F6ED`/`#146C34` (Light) · `#10301E`/`#6FD79B` (Dark)
  - `Revision`: `#FDF2E1`/`#B45309` (Light) · `#32240F`/`#F3BD70` (Dark)
  - `Rejected`: `#FDEAEA`/`#C2362F` (Light) · `#3A1B1A`/`#FF9D95` (Dark)
  - `Pending`: `#EEF1F5`/`#4A5B69` (Light) · `#232C36`/`#C0CDD9` (Dark)
- **Dynamic Type (`EscoFont.swift`)**: `escoToday` 26/600 (`.title`), `escoTitle` 22/600 (`.title2`), `escoSection` 17/600 (`.headline`), `escoBody` 16/400 (`.callout`), `escoMeta` 14/400 (`.subheadline`), `escoCaption` 13/500 (`.footnote`).
- **Spacing, Sizes & Radii**: `EscoSpace` (`4, 8, 12, 16, 24, 32`), `EscoSize` (`touch: 48`, `field: 52`, `icon: 20`), `EscoRadius` (`small: 8`, `control: 12`, `card: 16`, `sheet: 28`), `EscoMotion` (`state: 0.18s`, `sheet: timingCurve(0.22, 1, 0.36, 1, duration: 0.32)`).

---

## Esco Pattern -> SwiftUI Control Map

| Esco Pattern | SwiftUI Control | Key Rule |
| --- | --- | --- |
| App shell | `TabView` + 4 `NavigationStack`s | Today, Modules, Notifications, Profile; `.tint(.escoPrimary)` |
| Primary action | `.buttonStyle(.borderedProminent)` + `.controlSize(.large)` | Strictly 1 per screen, in `.safeAreaInset(edge: .bottom)` |
| Record action | `.buttonStyle(.bordered)` + `.controlSize(.large)` | Full width at foot of record card |
| Cancel / tertiary | `.buttonStyle(.borderless)` | Text only |
| Destructive | `Button(role: .destructive)` + `.confirmationDialog` | Always confirm before destructive action |
| Pick one | `.sheet` + `.presentationDetents([.medium, .large])` | `.presentationDragIndicator(.visible)` |
| Short choice (3–7) | `Menu` | Anchored to control |
| View switch (2–4) | `Picker(...).pickerStyle(.segmented)` | Same data, different view |
| On / off setting | `Toggle` | Never a checkbox look-alike |
| Record list | `List` with `.insetGrouped` | Identity & status lead; `.accessibilityElement(children: .combine)` |
| Status | `EscoStatusPill` | Text + asset-catalog status pair via `familyOf()` |

---

## Progressive Disclosure & Starter Assets

- **Complete 9-chapter iOS SwiftUI guide (Navigation, Forms, VoiceOver, Dynamic Type, System chrome)**: `references/ios-swiftui-guide.md`
- **Drop-in Swift assets**: `assets/Design/` (`EscoTokens.swift`, `EscoFont.swift`, `EscoStatus.swift`, `COLORS_XCASSETS_SPEC.json`), `assets/Components/` (`EscoStatusPill.swift`, `EscoField.swift`, `EscoButtons.swift`), `assets/AGENTS_SNIPPET.md`.
- **1-command bootstrap (also generates full `Colors.xcassets/*.colorset/Contents.json`!)**: `node <skill-dir>/scripts/init-esco-ios.mjs --all`

---

## Mandatory Pre-Ship Verification Gate

1. **Run the deterministic iOS SwiftUI auditor** on changed `.swift` files:
   ```bash
   node <skill-dir>/scripts/audit-esco-ios.mjs Sources/
   # Or changed Git files only:
   node <skill-dir>/scripts/audit-esco-ios.mjs --changed
   ```
   Zero `ERROR` findings required (document rare exceptions inline with `// esco-exception: <reason>`).
2. **Pass the 9-item Esco iOS Checklist**:
   - [ ] Colors from `Colors.xcassets` (Any + Dark + High Contrast). Zero raw hex or `.blue`/`.gray` in views.
   - [ ] Noto Sans through `Font.esco*` tied to system text styles; Dynamic Type scales cleanly up to accessibility sizes.
   - [ ] Every touch target >= `48 × 48 pt`; fields >= `52 pt`.
   - [ ] System back button and edge swipe intact; standard system bars (no opaque brand chrome).
   - [ ] Strictly 1 `.borderedProminent` button per screen; record actions `.bordered` and full width.
   - [ ] Pickers are `.sheet` with `.presentationDetents` and visible drag indicator.
   - [ ] VoiceOver names every control; rows combine into one element; icon buttons use `Label(...).labelStyle(.iconOnly)`.
   - [ ] `@Environment(\.accessibilityReduceMotion)` removes animation.
   - [ ] Checked on smallest & largest supported iPhones, landscape, largest accessibility text size, and dark mode (Accessibility Inspector audit clean).
3. **Report honestly**: Report `audit-esco-ios.mjs` counts and note any Xcode / Simulator / VoiceOver checks not yet run.
