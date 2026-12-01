# Esco iOS Native Implementation Guide (Swift · SwiftUI · Apple HIG)

Source: [Esco Design System — iOS Native](https://designsystem-pearl.vercel.app/get-started/ios).

## 1. Project Setup & Bundled Noto Sans

Build screens in **SwiftUI**. Drop to UIKit only for capabilities SwiftUI lacks (such as PDF viewing or signature canvases) and wrap them in `UIViewRepresentable`.

Canonical layout:

```text
EscoFSM/
  Design/
    EscoTokens.swift       # Color extensions, EscoSpace, EscoSize, EscoRadius, EscoMotion
    EscoFont.swift         # Noto Sans tied to system Dynamic Type text styles
    EscoStatus.swift       # StatusFamily + familyOf() + Asset Catalog lookup
    Colors.xcassets/       # 20 adaptive color sets (Any Light + Dark + High Contrast)
  Components/              # Shared SwiftUI views: EscoStatusPill, EscoField, EscoButtons...
  Features/Schedule/       # Screens compose shared components (never restyled copies)
  Fonts/                   # NotoSans-Regular.ttf, NotoSans-Medium.ttf, NotoSans-SemiBold.ttf
```

Register the three font files under `UIAppFonts` ("Fonts provided by application") in `Info.plist`, verifying each PostScript name in Font Book (`NotoSans-Regular`, `NotoSans-Medium`, `NotoSans-SemiBold`).

## 2. Dynamic Type & UIKit Scaling

Always pair custom Noto Sans sizes with a SwiftUI `Font.TextStyle` (`relativeTo:`) so Dynamic Type works seamlessly:

```swift
// SwiftUI
Text(report.number).font(.escoBody)

// Spacing next to text scales too
@ScaledMetric(relativeTo: .body) private var gap: CGFloat = EscoSpace.s8

// Reflow side-by-side rows at accessibility text sizes
@Environment(\.dynamicTypeSize) private var dynamicTypeSize

// UIKit wrapped views
let body = UIFontMetrics(forTextStyle: .callout)
    .scaledFont(for: UIFont(name: "NotoSans-Regular", size: 16)!)
label.font = body
label.adjustsFontForContentSizeCategory = true
```

## 3. Navigation & System Chrome

```swift
TabView {
    NavigationStack { TodayView() }
        .tabItem { Label("Today", systemImage: "calendar") }
    NavigationStack { ModulesView() }
        .tabItem { Label("Modules", systemImage: "square.grid.2x2") }
    NavigationStack { NotificationsView() }
        .tabItem { Label("Notifications", systemImage: "bell") }
    NavigationStack { ProfileView() }
        .tabItem { Label("Profile", systemImage: "person") }
}
.tint(.escoPrimary)
```

- Keep standard navigation bars, tab bars, and toolbars so system materials (including Liquid Glass on iOS 26) work natively. Never paint opaque brand fills over system bars.
- Never hide the system back button (breaks the edge-swipe gesture).
- Root tabs may use large titles; pushed detail screens use `.navigationBarTitleDisplayMode(.inline)`.
- Use `.searchable` for search and `.safeAreaInset(edge: .bottom)` for a screen's single primary action bar.

## 4. Pick-One Sheets & Forms

Pick-one sheet:

```swift
.sheet(isPresented: $choosingEngineer) {
    NavigationStack {
        List(engineers, selection: $engineerID) { Text($0.name) }
            .navigationTitle("Choose engineer")
            .navigationBarTitleDisplayMode(.inline)
            .toolbar {
                ToolbarItem(placement: .cancellationAction) {
                    Button("Cancel") { choosingEngineer = false }
                }
            }
    }
    .presentationDetents([.medium, .large])
    .presentationDragIndicator(.visible)
}
```

Forms:
- Use `EscoField` (visible label above with `.accessibilityHidden(true)`, `TextField(label, ...)` carries the VoiceOver name once).
- Set `.textContentType`, `.keyboardType`, `.submitLabel`, and manage focus movement / invalid-field focus with `@FocusState`.
- Long multi-step forms are pushed steps with a fixed bottom bar, not a sheet.

## 5. VoiceOver, Reduce Motion & Accessibility Inspector

| Need | SwiftUI Pattern |
| --- | --- |
| Touch target | `.frame(minWidth: EscoSize.touch, minHeight: EscoSize.touch).contentShape(.rect)` |
| Icon-only button | `Button { ... } label: { Label("Close", systemImage: "xmark").labelStyle(.iconOnly) }` |
| Record row | `.accessibilityElement(children: .combine)` |
| Decorative dot/icon | `.accessibilityHidden(true)` |
| Reduced motion | `@Environment(\.accessibilityReduceMotion) private var reduceMotion` -> `withAnimation(reduceMotion ? nil : EscoMotion.sheet)` |
| Live announcement | `AccessibilityNotification.Announcement("Report sent").post()` |

Run Xcode Accessibility Inspector's audit on every new screen and test at the largest accessibility text size + VoiceOver + Dark Mode.
