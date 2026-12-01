import SwiftUI

/// Canonical Esco iOS Form Field.
/// Places a visible label 8pt above a 52pt TextField; hides the visible label from VoiceOver
/// so TextField(label, ...) reads it exactly once.
struct EscoField: View {
    let label: String
    let prompt: String
    @Binding var text: String
    var help: String?
    var error: String?
    var isRequired: Bool = false

    var body: some View {
        VStack(alignment: .leading, spacing: EscoSpace.s8) {
            HStack(spacing: 2) {
                Text(label)
                    .font(.escoMeta.weight(.semibold))
                    .foregroundStyle(Color.escoText)
                if isRequired {
                    Text("*")
                        .font(.escoMeta.weight(.semibold))
                        .foregroundStyle(Color.escoError)
                }
            }
            .accessibilityHidden(true)

            TextField(label, text: $text, prompt: Text(prompt))
                .font(.escoBody)
                .foregroundStyle(Color.escoText)
                .padding(.horizontal, EscoSpace.s16)
                .frame(minHeight: EscoSize.field)
                .background(Color.escoSurface, in: .rect(cornerRadius: EscoRadius.control))
                .overlay(
                    RoundedRectangle(cornerRadius: EscoRadius.control)
                        .stroke(
                            error == nil ? Color.escoInputBorder : Color.escoError,
                            lineWidth: error == nil ? 1 : 2
                        )
                )

            if let error {
                Label(error, systemImage: "exclamationmark.circle")
                    .font(.escoMeta)
                    .foregroundStyle(Color.escoError)
            } else if let help {
                Text(help)
                    .font(.escoCaption)
                    .foregroundStyle(Color.escoTextSecondary)
            }
        }
    }
}
