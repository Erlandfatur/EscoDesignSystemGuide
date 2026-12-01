import SwiftUI

/// Canonical Esco iOS Status Pill.
/// Maps business words via familyOf() to Asset Catalog Light/Dark pairs and always pairs color with text.
struct EscoStatusPill: View {
    let label: String
    var family: StatusFamily?

    private var resolvedFamily: StatusFamily {
        family ?? familyOf(label)
    }

    var body: some View {
        HStack(spacing: 6) {
            Circle()
                .fill(resolvedFamily.foregroundColor)
                .frame(width: 6, height: 6)
                .accessibilityHidden(true)
            Text(label)
                .font(.escoCaption)
        }
        .foregroundStyle(resolvedFamily.foregroundColor)
        .padding(.horizontal, 10)
        .padding(.vertical, 3)
        .background(resolvedFamily.backgroundColor, in: Capsule())
        .accessibilityElement(children: .combine)
        .accessibilityLabel("Status: \(label)")
    }
}
