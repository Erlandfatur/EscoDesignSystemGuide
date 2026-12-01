import 'package:flutter/animation.dart';
import 'package:flutter/painting.dart';

/// Esco Design System — Mobile Design Tokens (Flutter)
/// Raw values live ONLY in lib/design/esco_tokens.dart and esco_status.dart.
/// Widgets must read colors from Theme.of(context).colorScheme.
abstract final class EscoColors {
  // Light
  static const primary = Color(0xFF00467F);
  static const primaryPressed = Color(0xFF003559);
  static const primaryContainer = Color(0xFFEAF1F7);
  static const primaryContainerStrong = Color(0xFFDCE8F2);
  static const background = Color(0xFFF6F8FA);
  static const surface = Color(0xFFFFFFFF);
  static const surfaceContainer = Color(0xFFFFFFFF);
  static const fieldSurface = Color(0xFFFFFFFF);
  static const onSurface = Color(0xFF243342);
  static const onSurfaceVariant = Color(0xFF596B7C);
  static const outline = Color(0xFF7D8F9F); // input borders, 3:1
  static const outlineVariant = Color(0xFFD8E1EA); // hairlines
  static const success = Color(0xFF146C34);
  static const attention = Color(0xFFB45309);
  static const error = Color(0xFFC2362F);
  static const navMuted = Color(0xFF5D7485);
  static const navIconMuted = Color(0xFF738B9D);

  // Dark
  static const primaryDark = Color(0xFF8FBDEC);
  static const primaryPressedDark = Color(0xFFB6D6F6);
  static const onPrimaryDark = Color(0xFF08121B);
  static const primaryContainerDark = Color(0xFF1E2A38);
  static const primaryContainerStrongDark = Color(0xFF27384C);
  static const backgroundDark = Color(0xFF0F151C);
  static const surfaceDark = Color(0xFF182028);
  static const surfaceContainerDark = Color(0xFF1C242E);
  static const fieldSurfaceDark = Color(0xFF131A21);
  static const onSurfaceDark = Color(0xFFE8EEF4);
  static const onSurfaceVariantDark = Color(0xFFB6C3CF);
  static const outlineDark = Color(0xFF5D6D7D);
  static const outlineVariantDark = Color(0xFF2E3945);
  static const successDark = Color(0xFF5FD08A);
  static const attentionDark = Color(0xFFF0B96B);
  static const errorDark = Color(0xFFFF9D95);
  static const navMutedDark = Color(0xFFA9B7C4);
}

abstract final class EscoSpace {
  static const s4 = 4.0;
  static const s8 = 8.0;
  static const s12 = 12.0;
  static const s16 = 16.0;
  static const s24 = 24.0;
  static const s32 = 32.0;
  static const s40 = 40.0;
  static const gutter = 16.0;
  static const gutterWide = 24.0; // at width >= 600
}

abstract final class EscoSize {
  static const touch = 48.0;
  static const field = 52.0;
  static const icon = 20.0;
  static const iconSmall = 18.0;
  static const chip = 32.0;
}

abstract final class EscoRadius {
  static const small = 8.0;
  static const control = 12.0;
  static const card = 16.0;
  static const sheet = 28.0;
}

abstract final class EscoMotion {
  static const state = Duration(milliseconds: 180);
  static const sheet = Duration(milliseconds: 320);
  static const ease = Cubic(0.22, 1, 0.36, 1);
}
