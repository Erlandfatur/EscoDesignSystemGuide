import type { ButtonHTMLAttributes } from "react";
import { familyOf } from "@/lib/tokens";
import type { StatusFamily } from "@/lib/tokens";

export interface StatusPillProps {
  /** Business status text (e.g. "Confirmed", "Awaiting parts", "Closed"). */
  label: string;
  /** Optional explicit override when a status word is not yet in familyOf(). */
  family?: StatusFamily;
  className?: string;
}

/**
 * Tier A — Read-only Esco status pill (22px tall, pill radius, 6px currentColor dot).
 * Maps business words centrally through familyOf() onto the five canonical families.
 */
export function StatusPill({ label, family, className }: StatusPillProps) {
  const resolvedFamily = family ?? familyOf(label);
  return (
    <span className={["pill", `b-${resolvedFamily}`, className ?? ""].filter(Boolean).join(" ")}>
      <span className="d" aria-hidden="true" />
      {label}
    </span>
  );
}

export interface StateControlProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  label: string;
  family?: StatusFamily;
  expanded?: boolean;
}

/**
 * Tier C — Interactive status control (28px tall, 6px control radius, trailing chevron).
 * Never style a read-only StatusPill like a dropdown; use StateControl only when changeable.
 */
export function StateControl({
  label,
  family,
  expanded = false,
  className,
  ...rest
}: StateControlProps) {
  const resolvedFamily = family ?? familyOf(label);
  return (
    <button
      type="button"
      className={["statectl", `b-${resolvedFamily}`, className ?? ""].filter(Boolean).join(" ")}
      aria-haspopup="menu"
      aria-expanded={expanded}
      {...rest}
    >
      <span className="d" aria-hidden="true" />
      <span>{label}</span>
      <svg className="ic" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </button>
  );
}

