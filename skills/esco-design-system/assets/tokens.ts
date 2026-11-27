/**
 * Esco Design System — Typed Web Token Mirror
 * Copy into lib/tokens.ts.
 *
 * Use CSS Custom Properties (styles/tokens.css) everywhere CSS reaches.
 * Read from this file ONLY for JS-only consumers (charts, canvas, PDF export)
 * and for centralized status-to-family mapping via familyOf().
 */

export const color = {
  primary: "#00467f",
  primary700: "#003559",
  primary100: "#cfe0ef",
  primary75: "#e0eaf5",
  primary50: "#ebf0f7",
  bg: "#ffffff",
  muted: "#f9fafb",
  muted2: "#eef1f4",
  surface2: "#fbfcfe",
  rowHover: "#f0f3f7",
  rowSel: "#e9f1f9",
  ink: "#11202c",
  fg: "#393939",
  fg2: "#4d4d4f",
  fg3: "#616161",
  fg4: "#737373",
  border: "#e2e8f0",
  border2: "#eef1f4",
  borderInput: "#cbd2d9",
  borderHover: "#c9d3dd",
  error: "#c2362f",
  error700: "#a92c26",
  errorBg: "#fdeaea",
  errorLine: "#f0c8c5",
  warning: "#b45309",
  warningBg: "#fdf2e1",
  success: "#15803d",
  successBg: "#e7f6ed",
  info: "#146196",
  infoBg: "#e6f0fa",
} as const;

export const status = {
  issued: { bg: "#e6f0fa", fg: "#0a5187" },
  approved: { bg: "#e7f6ed", fg: "#15803d" },
  revision: { bg: "#fdf2e1", fg: "#b45309" },
  rejected: { bg: "#fdeaea", fg: "#c2362f" },
  pending: { bg: "#eef1f5", fg: "#4a5b69" },
} as const;

export type StatusFamily = keyof typeof status;

const STATUS_FAMILY_MAP: Readonly<Record<string, StatusFamily>> = {
  issued: "issued",
  confirmed: "issued",
  dispatched: "issued",
  approved: "approved",
  completed: "approved",
  closed: "approved",
  open: "approved",
  tentative: "revision",
  revision: "revision",
  "awaiting parts": "revision",
  rejected: "rejected",
  "rejected by customer": "rejected",
  cancelled: "rejected",
  canceled: "rejected",
  failed: "rejected",
  pending: "pending",
  rescheduled: "pending",
  draft: "pending",
};

/**
 * Maps any business status word to one of the five canonical Esco families.
 * Components never choose status colors directly.
 */
export function familyOf(label: string): StatusFamily {
  return STATUS_FAMILY_MAP[label.trim().toLowerCase()] ?? "pending";
}

export const space = {
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 24,
  6: 32,
  7: 40,
} as const;

export const radius = {
  tick: 4,
  control: 6,
  field: 8,
  card: 10,
  pill: 20,
} as const;

