# Esco Flutter Implementation Guide (Material 3 · Dart 3)

Source: [Esco Design System — Flutter](https://designsystem-pearl.vercel.app/get-started/flutter).

## 1. Project Setup & Bundled Noto Sans

Bundle **Noto Sans** offline in `pubspec.yaml` because field engineers work offline and a fallback font changes every line length:

```yaml
flutter:
  uses-material-design: true
  fonts:
    - family: NotoSans
      fonts:
        - asset: assets/fonts/NotoSans-Regular.ttf
          weight: 400
        - asset: assets/fonts/NotoSans-Medium.ttf
          weight: 500
        - asset: assets/fonts/NotoSans-SemiBold.ttf
          weight: 600
```

Canonical directory layout:

```text
lib/
  design/
    esco_tokens.dart     # Colors (light & dark), spacing, size, radius, motion
    esco_status.dart     # ThemeExtension<EscoStatus> + StatusFamily + familyOf()
    esco_theme.dart      # Explicit ColorScheme + TextTheme + component themes
  widgets/               # Shared Esco widgets: EscoStatusPill, EscoField, EscoBottomSheet...
  features/schedule/     # Feature screens compose shared widgets (never restyled copies)
```

## 2. Explicit Theme & Dark Mode

Wire light, dark, and system mode in `MaterialApp`:

```dart
MaterialApp(
  theme: escoTheme(Brightness.light),
  darkTheme: escoTheme(Brightness.dark),
  themeMode: settings.themeMode, // ThemeMode.system, light, or dark
  home: const AppShell(),
);
```

- **Never use `ColorScheme.fromSeed`** — it shifts `#00467F` and generates unverified contrast pairs.
- **Dark mode re-lights primary**: `#00467F` becomes `#8FBDEC` with near-black `onPrimary` (`#08121B`). Never hardcode `Colors.white` on primary fills; always use `Theme.of(context).colorScheme.onPrimary`.
- **Mobile approved green**: `#146C34` on `#E7F6ED` (darker than web `#15803D` to clear WCAG AA 4.5:1 cleanly).

## 3. App Shell & Responsive Gutters

Use `Scaffold` + `SafeArea` + `NavigationBar` with 4 destinations (`Today`, `Modules`, `Notifications`, `Profile`), gutter `16` (`<600`) or `24` (`>=600`):

```dart
Scaffold(
  body: SafeArea(
    child: LayoutBuilder(builder: (context, c) {
      final gutter = c.maxWidth >= 600 ? EscoSpace.gutterWide : EscoSpace.gutter;
      return Padding(
        padding: EdgeInsets.symmetric(horizontal: gutter),
        child: pages[index],
      );
    }),
  ),
  bottomNavigationBar: NavigationBar(
    selectedIndex: index,
    onDestinationSelected: (i) => setState(() => index = i),
    destinations: const [
      NavigationDestination(icon: Icon(Icons.today_outlined), label: 'Today'),
      NavigationDestination(icon: Icon(Icons.apps_outlined), label: 'Modules'),
      NavigationDestination(icon: Icon(Icons.notifications_outlined), label: 'Notifications'),
      NavigationDestination(icon: Icon(Icons.person_outline), label: 'Profile'),
    ],
  ),
);
```

- Use `Expanded`, `Flexible`, and `Wrap`. Never give text-bearing containers a fixed height.
- `SnackBar` renders above `NavigationBar` so it never covers records.

## 4. Forms & Multi-Step Wizards

- Use `EscoField` (`lib/widgets/esco_field.dart`) with `MergeSemantics` so TalkBack and VoiceOver announce label + input as one control.
- Spacing: `8` label-to-field, `16` between fields, `24` between sections.
- Always set `keyboardType` and `textInputAction`. On failed submit, scroll to and focus the first invalid field.
- Long forms use full-screen steps with a `4dp` `LinearProgressIndicator` and a fixed bottom action bar — never a dialog.

## 5. Motion & Reduced Motion

```dart
final reduce = MediaQuery.disableAnimationsOf(context);

AnimatedContainer(
  duration: reduce ? Duration.zero : EscoMotion.state, // 180ms
  curve: EscoMotion.ease,                              // Cubic(0.22, 1, 0.36, 1)
  color: selected ? scheme.primaryContainer : scheme.surface,
  child: child,
);
```

## 6. Accessibility & Automated Guideline Tests

| Need | Pattern |
| --- | --- |
| Icon-only button | `IconButton(tooltip: 'Close', ...)` |
| Custom tappable | `Semantics(button: true, label: ...)` wrapping `InkWell`, min `48 × 48` |
| Record row | `MergeSemantics` so the row reads as one item |
| Decorative icon | `ExcludeSemantics` |
| Live result | `SemanticsService.announce(message, TextDirection.ltr)` |
| Text scaling | Respect `MediaQuery.textScalerOf(context)` up to 200%; never clamp |
| Reduced motion | `MediaQuery.disableAnimationsOf(context)` -> `Duration.zero` |

Automated Flutter accessibility test (`test/a11y_test.dart`):

```dart
testWidgets('Service report screen meets accessibility guidelines', (tester) async {
  final handle = tester.ensureSemantics();
  await tester.pumpWidget(const TestApp(child: ServiceReportScreen()));

  await expectLater(tester, meetsGuideline(androidTapTargetGuideline)); // 48 x 48
  await expectLater(tester, meetsGuideline(iOSTapTargetGuideline));     // 44 x 44
  await expectLater(tester, meetsGuideline(labeledTapTargetGuideline));
  await expectLater(tester, meetsGuideline(textContrastGuideline));

  handle.dispose();
});
```

## 7. Running Flutter on iOS

- Keep default `CupertinoPageTransitionsBuilder` so iOS edge-swipe back works.
- Use `.adaptive` constructors (`Switch.adaptive`, `AlertDialog.adaptive`, `showAdaptiveDialog`).
- Leave platform scroll physics intact; wrap every screen in `SafeArea`.
- Use platform date/time pickers themed with Esco colors.
