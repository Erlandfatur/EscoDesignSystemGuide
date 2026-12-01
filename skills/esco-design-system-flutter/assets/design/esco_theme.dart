import 'package:flutter/material.dart';
import 'esco_status.dart';
import 'esco_tokens.dart';

/// Builds the explicit Esco Material 3 ThemeData for Light or Dark brightness.
/// Never use ColorScheme.fromSeed — it shifts brand navy and contrast pairs.
ThemeData escoTheme(Brightness b) {
  final dark = b == Brightness.dark;
  final scheme = ColorScheme(
    brightness: b,
    primary: dark ? EscoColors.primaryDark : EscoColors.primary,
    onPrimary: dark ? EscoColors.onPrimaryDark : EscoColors.surface,
    primaryContainer:
        dark ? EscoColors.primaryContainerDark : EscoColors.primaryContainer,
    onPrimaryContainer: dark ? EscoColors.primaryDark : EscoColors.primary,
    secondary: dark ? EscoColors.primaryDark : EscoColors.primary,
    onSecondary: dark ? EscoColors.onPrimaryDark : EscoColors.surface,
    error: dark ? EscoColors.errorDark : EscoColors.error,
    onError: dark ? EscoColors.onPrimaryDark : EscoColors.surface,
    surface: dark ? EscoColors.surfaceDark : EscoColors.surface,
    onSurface: dark ? EscoColors.onSurfaceDark : EscoColors.onSurface,
    onSurfaceVariant:
        dark ? EscoColors.onSurfaceVariantDark : EscoColors.onSurfaceVariant,
    outline: dark ? EscoColors.outlineDark : EscoColors.outline,
    outlineVariant:
        dark ? EscoColors.outlineVariantDark : EscoColors.outlineVariant,
  );

  final controlShape = RoundedRectangleBorder(
    borderRadius: BorderRadius.circular(EscoRadius.control),
  );
  const minTarget = Size(64, EscoSize.touch);

  return ThemeData(
    useMaterial3: true,
    colorScheme: scheme,
    fontFamily: 'NotoSans',
    scaffoldBackgroundColor:
        dark ? EscoColors.backgroundDark : EscoColors.background,
    materialTapTargetSize: MaterialTapTargetSize.padded,
    textTheme: const TextTheme(
      headlineSmall: TextStyle(fontSize: 26, fontWeight: FontWeight.w600),
      titleLarge: TextStyle(fontSize: 22, fontWeight: FontWeight.w600),
      titleMedium: TextStyle(fontSize: 17, fontWeight: FontWeight.w600),
      bodyLarge: TextStyle(fontSize: 16, fontWeight: FontWeight.w400),
      bodyMedium: TextStyle(fontSize: 14, fontWeight: FontWeight.w400),
      labelMedium: TextStyle(fontSize: 13, fontWeight: FontWeight.w500),
    ),
    filledButtonTheme: FilledButtonThemeData(
      style: FilledButton.styleFrom(
        minimumSize: minTarget,
        shape: controlShape,
      ),
    ),
    outlinedButtonTheme: OutlinedButtonThemeData(
      style: OutlinedButton.styleFrom(
        minimumSize: minTarget,
        shape: controlShape,
        side: BorderSide(color: scheme.outline),
      ),
    ),
    textButtonTheme: TextButtonThemeData(
      style: TextButton.styleFrom(
        minimumSize: minTarget,
        shape: controlShape,
      ),
    ),
    inputDecorationTheme: InputDecorationTheme(
      filled: true,
      fillColor: dark ? EscoColors.fieldSurfaceDark : EscoColors.fieldSurface,
      constraints: const BoxConstraints(minHeight: EscoSize.field),
      contentPadding: const EdgeInsets.symmetric(
        horizontal: EscoSpace.s16,
        vertical: 14,
      ),
      border: OutlineInputBorder(
        borderRadius: BorderRadius.circular(EscoRadius.control),
      ),
      enabledBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(EscoRadius.control),
        borderSide: BorderSide(color: scheme.outline),
      ),
      focusedBorder: OutlineInputBorder(
        borderRadius: BorderRadius.circular(EscoRadius.control),
        borderSide: BorderSide(color: scheme.primary, width: 2),
      ),
    ),
    cardTheme: CardThemeData(
      elevation: 0,
      margin: EdgeInsets.zero,
      color: scheme.surface,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(EscoRadius.card),
        side: BorderSide(color: scheme.outlineVariant),
      ),
    ),
    chipTheme: ChipThemeData(
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.circular(EscoRadius.small),
      ),
    ),
    bottomSheetTheme: const BottomSheetThemeData(
      showDragHandle: true,
      shape: RoundedRectangleBorder(
        borderRadius: BorderRadius.vertical(
          top: Radius.circular(EscoRadius.sheet),
        ),
      ),
    ),
    navigationBarTheme: NavigationBarThemeData(
      indicatorColor: scheme.primaryContainer,
      labelTextStyle: WidgetStateProperty.resolveWith(
        (s) => TextStyle(
          fontSize: 13,
          fontWeight: s.contains(WidgetState.selected)
              ? FontWeight.w600
              : FontWeight.w400,
        ),
      ),
    ),
    extensions: [dark ? EscoStatus.dark : EscoStatus.light],
  );
}
