import 'package:flutter/material.dart';

enum StatusFamily { issued, approved, revision, rejected, pending }

typedef StatusPair = ({Color bg, Color fg});

const Map<String, StatusFamily> _statusFamilyMap = {
  'issued': StatusFamily.issued,
  'confirmed': StatusFamily.issued,
  'dispatched': StatusFamily.issued,
  'approved': StatusFamily.approved,
  'completed': StatusFamily.approved,
  'closed': StatusFamily.approved,
  'open': StatusFamily.approved,
  'submitted': StatusFamily.approved,
  'tentative': StatusFamily.revision,
  'revision': StatusFamily.revision,
  'awaiting parts': StatusFamily.revision,
  'rejected': StatusFamily.rejected,
  'rejected by customer': StatusFamily.rejected,
  'cancelled': StatusFamily.rejected,
  'canceled': StatusFamily.rejected,
  'failed': StatusFamily.rejected,
  'pending': StatusFamily.pending,
  'rescheduled': StatusFamily.pending,
  'draft': StatusFamily.pending,
};

/// Maps any Esco business status word to one of the five canonical families.
StatusFamily familyOf(String label) =>
    _statusFamilyMap[label.trim().toLowerCase()] ?? StatusFamily.pending;

/// Esco five-family status color extension for Light and Dark themes.
@immutable
class EscoStatus extends ThemeExtension<EscoStatus> {
  const EscoStatus(this.pairs);
  final Map<StatusFamily, StatusPair> pairs;

  static const light = EscoStatus({
    StatusFamily.issued: (bg: Color(0xFFE6F0FA), fg: Color(0xFF0A5187)),
    StatusFamily.approved: (bg: Color(0xFFE7F6ED), fg: Color(0xFF146C34)),
    StatusFamily.revision: (bg: Color(0xFFFDF2E1), fg: Color(0xFFB45309)),
    StatusFamily.rejected: (bg: Color(0xFFFDEAEA), fg: Color(0xFFC2362F)),
    StatusFamily.pending: (bg: Color(0xFFEEF1F5), fg: Color(0xFF4A5B69)),
  });

  static const dark = EscoStatus({
    StatusFamily.issued: (bg: Color(0xFF132335), fg: Color(0xFF8EC2F0)),
    StatusFamily.approved: (bg: Color(0xFF10301E), fg: Color(0xFF6FD79B)),
    StatusFamily.revision: (bg: Color(0xFF32240F), fg: Color(0xFFF3BD70)),
    StatusFamily.rejected: (bg: Color(0xFF3A1B1A), fg: Color(0xFFFF9D95)),
    StatusFamily.pending: (bg: Color(0xFF232C36), fg: Color(0xFFC0CDD9)),
  });

  StatusPair of(StatusFamily f) => pairs[f]!;

  @override
  EscoStatus copyWith({Map<StatusFamily, StatusPair>? pairs}) =>
      EscoStatus(pairs ?? this.pairs);

  @override
  EscoStatus lerp(EscoStatus? other, double t) {
    if (other == null) return this;
    return EscoStatus({
      for (final f in StatusFamily.values)
        f: (
          bg: Color.lerp(of(f).bg, other.of(f).bg, t)!,
          fg: Color.lerp(of(f).fg, other.of(f).fg, t)!,
        ),
    });
  }
}
