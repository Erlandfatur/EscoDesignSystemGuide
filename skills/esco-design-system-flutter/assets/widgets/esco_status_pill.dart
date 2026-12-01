import 'package:flutter/material.dart';
import '../design/esco_status.dart';

/// Canonical Esco Mobile Status Pill.
/// Always shows both color (from EscoStatus ThemeExtension) and business label text.
class EscoStatusPill extends StatelessWidget {
  const EscoStatusPill({
    super.key,
    required this.label,
    this.family,
  });

  final String label;
  final StatusFamily? family;

  @override
  Widget build(BuildContext context) {
    final resolved = family ?? familyOf(label);
    final pair = Theme.of(context).extension<EscoStatus>()!.of(resolved);
    return Semantics(
      label: 'Status: $label',
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 3),
        decoration: BoxDecoration(
          color: pair.bg,
          borderRadius: BorderRadius.circular(999),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            ExcludeSemantics(
              child: Container(
                width: 6,
                height: 6,
                decoration: BoxDecoration(
                  color: pair.fg,
                  shape: BoxShape.circle,
                ),
              ),
            ),
            const SizedBox(width: 6),
            Text(
              label,
              style: Theme.of(context)
                  .textTheme
                  .labelMedium
                  ?.copyWith(color: pair.fg),
            ),
          ],
        ),
      ),
    );
  }
}
