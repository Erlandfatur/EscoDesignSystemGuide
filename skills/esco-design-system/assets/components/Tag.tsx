import type { ReactNode } from "react";

export type FlagTone = "neutral" | "needs" | "planned";

export interface FlagProps {
  tone?: FlagTone;
  icon?: ReactNode;
  /** Accessible name when the visible text needs context (e.g. "Business unit: Scientific"). */
  label?: string;
  title?: string;
  children: ReactNode;
  className?: string;
}

const TONE_CLASS: Readonly<Record<FlagTone, string>> = {
  neutral: "flag",
  needs: "flag wo-fu-flag needs",
  planned: "flag wo-fu-flag planned",
};

/**
 * Canonical Esco Flag — quiet, read-only secondary attribute (never record status).
 * Status belongs in StatusPill; Flags hold attributes like Warranty, End user, or Follow-up.
 */
export function Flag({
  tone = "neutral",
  icon,
  label,
  title,
  children,
  className,
}: FlagProps) {
  return (
    <span
      className={[TONE_CLASS[tone], className ?? ""].filter(Boolean).join(" ")}
      aria-label={label}
      title={title}
    >
      {icon}
      {children}
    </span>
  );
}

export interface CountChipProps {
  count: number;
  children: ReactNode;
  className?: string;
}

/**
 * Canonical Esco Counted Chip — read-only service/category label with tabular count.
 */
export function CountChip({ count, children, className }: CountChipProps) {
  return (
    <span className={["report-svc-chip", className ?? ""].filter(Boolean).join(" ")}>
      {children}
      <b>{count}</b>
    </span>
  );
}

export interface ToolChipProps {
  icon?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Canonical Esco Tool Chip — quiet muted chip for checklists and equipment items.
 */
export function ToolChip({ icon, children, className }: ToolChipProps) {
  return (
    <span className={["sd-chip", className ?? ""].filter(Boolean).join(" ")}>
      {icon}
      {children}
    </span>
  );
}

