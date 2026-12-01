"use client";

import { useEffect, useRef } from "react";
import type { InputHTMLAttributes, ReactNode } from "react";

export interface CheckboxProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  children?: ReactNode;
}

/**
 * Canonical Esco Checkbox.
 * - Native <input type="checkbox"> wrapped in <label className="chk">.
 * - Sets DOM `indeterminate` via effect for select-all mixed states.
 * - Label-less boxes (e.g. table selection) MUST pass an explicit `aria-label`.
 */
export function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  children,
  disabled,
  className,
  ...rest
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = Boolean(indeterminate && !checked);
    }
  }, [indeterminate, checked]);

  const wrapperClass = [
    "chk",
    disabled ? "is-disabled" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <label className={wrapperClass}>
      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        {...rest}
      />
      {children}
    </label>
  );
}

export interface CheckboxGroupProps {
  legend: string;
  children: ReactNode;
  className?: string;
}

/**
 * Semantic fieldset wrapper for related Esco checkboxes.
 */
export function CheckboxGroup({ legend, children, className }: CheckboxGroupProps) {
  return (
    <fieldset className={["chk-group", className ?? ""].filter(Boolean).join(" ")}>
      <legend className="field-label">{legend}</legend>
      {children}
    </fieldset>
  );
}

