import SwiftUI

/// Esco Design System — iOS SwiftUI Design Tokens
/// Colors resolve from Colors.xcassets (Any Light + Dark + High Contrast).
/// Never hardcode hex colors or branch on colorScheme inside views.
extension Color {
    static let escoPrimary = Color("EscoPrimary")
    static let escoOnPrimary = Color("EscoOnPrimary")
    static let escoPrimaryContainer = Color("EscoPrimaryContainer")
    static let escoBackground = Color("EscoBackground")
    static let escoSurface = Color("EscoSurface")
    static let escoText = Color("EscoText")
    static let escoTextSecondary = Color("EscoTextSecondary")
    static let escoOutline = Color("EscoOutline")
    static let escoInputBorder = Color("EscoInputBorder")
    static let escoError = Color("EscoError")
}

enum EscoSpace {
    static let s4: CGFloat = 4
    static let s8: CGFloat = 8
    static let s12: CGFloat = 12
    static let s16: CGFloat = 16
    static let s24: CGFloat = 24
    static let s32: CGFloat = 32
}

enum EscoSize {
    /// Apple HIG minimum is 44 pt; Esco uses 48 pt across mobile.
    static let touch: CGFloat = 48
    static let field: CGFloat = 52
    static let icon: CGFloat = 20
}

enum EscoRadius {
    static let small: CGFloat = 8
    static let control: CGFloat = 12
    static let card: CGFloat = 16
    static let sheet: CGFloat = 28
}

enum EscoMotion {
    static let state = Animation.easeInOut(duration: 0.18)
    static let sheet = Animation.timingCurve(0.22, 1, 0.36, 1, duration: 0.32)
}
