"use client";

import { useId } from "react";
import type { KeyboardEvent, ReactNode } from "react";

export interface TabItem<T extends string> {
  value: T;
  label: string;
  count?: number;
  disabled?: boolean;
}

export interface TabsProps<T extends string> {
  /** Accessible name for the tablist (e.g. "Field operations" or "Test report status"). */
  label: string;
  value: T;
  onChange: (value: T) => void;
  tabs: readonly TabItem<T>[];
  /** Optional shared id prefix to pair with TabPanel `idBase`. */
  idBase?: string;
  className?: string;
}

/**
 * Canonical Esco Tabs.
 * - Switches content categories within one surface; selected tab uses --primary text + 2px underline.
 * - Full roving tabindex keyboard navigation: ArrowLeft, ArrowRight, Home, End.
 */
export function Tabs<T extends string>({
  label,
  value,
  onChange,
  tabs,
  idBase,
  className,
}: TabsProps<T>) {
  const generatedId = useId();
  const base = idBase ?? generatedId;

  const moveFocus = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    const enabledIndices = tabs
      .map((tab, idx) => (tab.disabled ? -1 : idx))
      .filter((idx) => idx !== -1);
    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(currentIndex);
    let targetIndex: number | undefined;

    if (event.key === "ArrowRight") {
      targetIndex = enabledIndices[(pos + 1) % enabledIndices.length];
    } else if (event.key === "ArrowLeft") {
      targetIndex = enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (event.key === "Home") {
      targetIndex = enabledIndices[0];
    } else if (event.key === "End") {
      targetIndex = enabledIndices[enabledIndices.length - 1];
    }

    if (targetIndex === undefined) return;

    event.preventDefault();
    onChange(tabs[targetIndex].value);
    const parent = event.currentTarget.parentElement;
    const nextEl = parent?.children.item(targetIndex);
    if (nextEl instanceof HTMLElement) {
      nextEl.focus();
    }
  };

  return (
    <div
      className={["tabs", className ?? ""].filter(Boolean).join(" ")}
      role="tablist"
      aria-label={label}
    >
      {tabs.map((tab, index) => {
        const selected = tab.value === value;
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            id={`${base}-tab-${tab.value}`}
            aria-selected={selected}
            aria-controls={`${base}-panel-${tab.value}`}
            aria-disabled={tab.disabled || undefined}
            disabled={tab.disabled}
            tabIndex={selected ? 0 : -1}
            className={selected ? "on" : undefined}
            onClick={() => onChange(tab.value)}
            onKeyDown={(e) => moveFocus(e, index)}
          >
            {tab.label}
            {tab.count !== undefined && <b>{tab.count}</b>}
          </button>
        );
      })}
    </div>
  );
}

export interface TabPanelProps<T extends string> {
  idBase: string;
  value: T;
  activeValue: T;
  children: ReactNode;
  className?: string;
}

/**
 * Accessible panel paired with Tabs via matching `idBase` and `value`.
 */
export function TabPanel<T extends string>({
  idBase,
  value,
  activeValue,
  children,
  className,
}: TabPanelProps<T>) {
  const isActive = value === activeValue;
  return (
    <div
      role="tabpanel"
      id={`${idBase}-panel-${value}`}
      aria-labelledby={`${idBase}-tab-${value}`}
      hidden={!isActive}
      tabIndex={0}
      className={className}
    >
      {isActive ? children : null}
    </div>
  );
}

