import SwiftUI

/// Strictly ONE primary button per screen (typically placed in `.safeAreaInset(edge: .bottom)`).
struct EscoPrimaryButton: View {
    let title: String
    var isDisabled: Bool = false
    let action: () -> Void

    var body: some View {
        Button(title, action: action)
            .font(.escoBody.weight(.semibold))
            .buttonStyle(.borderedProminent)
            .controlSize(.large)
            .buttonBorderShape(.roundedRectangle(radius: EscoRadius.control))
            .tint(.escoPrimary)
            .frame(maxWidth: .infinity, minHeight: EscoSize.touch)
            .disabled(isDisabled)
    }
}

/// Outlined full-width record action placed 8–12pt below card content.
struct EscoRecordActionButton: View {
    let title: String
    var systemImage: String?
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            if let systemImage {
                Label(title, systemImage: systemImage)
                    .frame(maxWidth: .infinity)
            } else {
                Text(title)
                    .frame(maxWidth: .infinity)
            }
        }
        .font(.escoBody.weight(.medium))
        .buttonStyle(.bordered)
        .controlSize(.large)
        .buttonBorderShape(.roundedRectangle(radius: EscoRadius.control))
        .tint(.escoPrimary)
        .frame(maxWidth: .infinity, minHeight: EscoSize.touch)
    }
}
