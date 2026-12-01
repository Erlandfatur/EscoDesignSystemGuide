import SwiftUI

/// Esco Design System — Noto Sans tied to iOS Dynamic Type text styles.
/// Register NotoSans-Regular/Medium/SemiBold.ttf under UIAppFonts in Info.plist.
extension Font {
    static let escoToday   = Font.custom("NotoSans-SemiBold", size: 26, relativeTo: .title)
    static let escoTitle   = Font.custom("NotoSans-SemiBold", size: 22, relativeTo: .title2)
    static let escoSection = Font.custom("NotoSans-SemiBold", size: 17, relativeTo: .headline)
    static let escoBody    = Font.custom("NotoSans-Regular",  size: 16, relativeTo: .callout)
    static let escoMeta    = Font.custom("NotoSans-Regular",  size: 14, relativeTo: .subheadline)
    static let escoCaption = Font.custom("NotoSans-Medium",   size: 13, relativeTo: .footnote)
}
