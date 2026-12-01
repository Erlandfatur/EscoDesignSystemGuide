import SwiftUI

/// Five canonical Esco status families.
enum StatusFamily: String, CaseIterable, Sendable {
    case issued
    case approved
    case revision
    case rejected
    case pending

    var assetPrefix: String {
        switch self {
        case .issued: return "Issued"
        case .approved: return "Approved"
        case .revision: return "Revision"
        case .rejected: return "Rejected"
        case .pending: return "Pending"
        }
    }

    var backgroundColor: Color { Color("Status\(assetPrefix)Bg") }
    var foregroundColor: Color { Color("Status\(assetPrefix)Fg") }
}

private let statusFamilyLookup: [String: StatusFamily] = [
    "issued": .issued,
    "confirmed": .issued,
    "dispatched": .issued,
    "approved": .approved,
    "completed": .approved,
    "closed": .approved,
    "open": .approved,
    "submitted": .approved,
    "tentative": .revision,
    "revision": .revision,
    "awaiting parts": .revision,
    "rejected": .rejected,
    "rejected by customer": .rejected,
    "cancelled": .rejected,
    "canceled": .rejected,
    "failed": .rejected,
    "pending": .pending,
    "rescheduled": .pending,
    "draft": .pending,
]

/// Maps any Esco business status word to one of the five canonical families.
func familyOf(_ label: String) -> StatusFamily {
    statusFamilyLookup[label.trimmingCharacters(in: .whitespacesAndNewlines).lowercased()] ?? .pending
}
