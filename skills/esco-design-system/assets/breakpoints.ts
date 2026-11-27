/**
 * Esco Design System — Web Breakpoints
 * Copy into lib/breakpoints.ts.
 *
 * CSS custom properties cannot be used inside @media rules. Keep this constant
 * mirrored 1:1 with your layout media queries.
 */

export const bp = {
  desktop: 1180, // >= 1180: full multi-panel & split views; < 1180: detail grids -> 1 col
  tablet: 900,   // < 900: sidebar -> 260px drawer, split stacks, tables scroll sideways
  toolbar: 780,  // < 780: toolbar moves optional controls to overflow, form grids -> 1 col
  phone: 640,    // < 640: 16px gutters, full-width bottom sheet dialogs, 44px touch targets
} as const;

export type BreakpointName = keyof typeof bp;

