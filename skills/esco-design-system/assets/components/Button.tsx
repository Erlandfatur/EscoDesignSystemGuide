import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "solid-danger";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASS: Readonly<Record<ButtonVariant, string>> = {
  primary: "btn btn-primary",
  secondary: "btn",
  ghost: "btn btn-ghost",
  danger: "btn btn-danger",
  "solid-danger": "btn btn-solid-danger", // Final action inside a confirmation dialog only
};

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: ReactNode;
  loading?: boolean;
  type?: "button" | "submit";
}

/**
 * Canonical Esco Button.
 * - Strictly one filled `variant="primary"` button per action region.
 * - Labels start with a verb and state the result (sentence case).
 * - Loading keeps resting dimensions and preserves the accessible label in the DOM.
 */
export function Button({
  variant = "secondary",
  size = "lg",
  icon,
  loading = false,
  children,
  disabled,
  type = "button",
  className,
  ...rest
}: ButtonProps) {
  const classes = [
    VARIANT_CLASS[variant],
    size !== "lg" ? `btn-${size}` : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      disabled={Boolean(disabled || loading)}
      aria-busy={loading || undefined}
      {...rest}
    >
      <span className="btn-content">
        {loading && <span className="btn-spinner" aria-hidden="true" />}
        <span className={loading ? "btn-label-hidden" : undefined}>
          {icon}
          {children}
        </span>
      </span>
    </button>
  );
}

export interface IconButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-label" | "type"> {
  /** Mandatory accessible name describing the action result (wired to aria-label & title). */
  label: string;
  icon: ReactNode;
  size?: "sm" | "md";
  bordered?: boolean;
  type?: "button" | "submit";
}

/**
 * Canonical Esco IconButton for universal icon-only actions (close, search, refresh, settings).
 */
export function IconButton({
  label,
  icon,
  size = "md",
  bordered = false,
  type = "button",
  className,
  ...rest
}: IconButtonProps) {
  const classes = [
    "icon-btn",
    size === "sm" ? "icon-btn-sm" : "",
    bordered ? "icon-btn-bordered" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button type={type} className={classes} aria-label={label} title={label} {...rest}>
      {icon}
    </button>
  );
}

