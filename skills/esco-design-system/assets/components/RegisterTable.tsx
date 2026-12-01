"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import { IconButton } from "./Button";

export type SortDirection = "asc" | "desc";

export interface TableSort {
  key: string;
  dir: SortDirection;
}

export interface RegisterColumn<T> {
  key: string;
  label: string;
  /** Explicit pixel width for fixed <colgroup> layout (e.g. 168). */
  width: number;
  align?: "left" | "center" | "right";
  sortable?: boolean;
  /** Pin this status/summary column to the right edge during horizontal scroll. */
  pinned?: boolean;
  cell: (row: T) => ReactNode;
}

export interface RegisterTableProps<T> {
  /** Accessible name for both the scroll region and the <table>. */
  label: string;
  columns: readonly RegisterColumn<T>[];
  rows: readonly T[];
  rowKey: (row: T) => string;
  /** Accessible record name for row selection checkboxes (e.g. "ZWSE-26-0415"). */
  rowLabel?: (row: T) => string;
  sort?: TableSort;
  onSortChange?: (next: TableSort) => void;
  /** When provided together with `onSelectedChange`, renders the 64px selection column. */
  selected?: ReadonlySet<string>;
  onSelectedChange?: (next: Set<string>) => void;
  empty?: ReactNode;
  className?: string;
}

function SortIcon({ direction }: { direction: SortDirection | "none" }) {
  if (direction === "asc") {
    return (
      <svg className="ic" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m18 15-6-6-6 6" />
      </svg>
    );
  }
  if (direction === "desc") {
    return (
      <svg className="ic" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    );
  }
  return (
    <svg className="ic" width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m7 15 5 5 5-5" />
      <path d="m7 9 5-5 5 5" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="ic" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}

/**
 * Canonical Esco Register Table (modeled on Service Report register).
 * - Fixed layout with explicit <colgroup>, sticky 48px header, 52px rows, horizontal scroll on narrow screens.
 * - Real <button type="button"> inside sortable <th scope="col" aria-sort="...">.
 * - Selection survives sort/filter/paging; pinned right column stays visible while scrolling sideways.
 */
export function RegisterTable<T>({
  label,
  columns,
  rows,
  rowKey,
  rowLabel,
  sort,
  onSortChange,
  selected,
  onSelectedChange,
  empty,
  className,
}: RegisterTableProps<T>) {
  const selectable = Boolean(selected && onSelectedChange);
  const selectAllRef = useRef<HTMLInputElement>(null);

  const rowKeys = rows.map(rowKey);
  const selectedOnPage = selectable
    ? rowKeys.filter((k) => selected?.has(k)).length
    : 0;
  const allSelected = selectable && rows.length > 0 && selectedOnPage === rows.length;
  const someSelected = selectable && selectedOnPage > 0 && selectedOnPage < rows.length;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  const minWidth =
    columns.reduce((sum, col) => sum + col.width, 0) + (selectable ? 64 : 0);

  const handleToggleAll = (checked: boolean) => {
    if (!selected || !onSelectedChange) return;
    const next = new Set(selected);
    for (const key of rowKeys) {
      if (checked) next.add(key);
      else next.delete(key);
    }
    onSelectedChange(next);
  };

  const handleToggleRow = (key: string, checked: boolean) => {
    if (!selected || !onSelectedChange) return;
    const next = new Set(selected);
    if (checked) next.add(key);
    else next.delete(key);
    onSelectedChange(next);
  };

  const handleSort = (columnKey: string) => {
    if (!onSortChange) return;
    if (sort && sort.key === columnKey) {
      onSortChange({ key: columnKey, dir: sort.dir === "asc" ? "desc" : "asc" });
    } else {
      onSortChange({ key: columnKey, dir: "asc" });
    }
  };

  const colSpan = columns.length + (selectable ? 1 : 0);

  return (
    <div
      className={["sr-table-scroll", className ?? ""].filter(Boolean).join(" ")}
      role="region"
      aria-label={label}
      tabIndex={0}
    >
      <table className="sr-table" aria-label={label} style={{ minWidth }}>
        <colgroup>
          {selectable && <col style={{ width: 64 }} />}
          {columns.map((col) => (
            <col key={col.key} style={{ width: col.width }} />
          ))}
        </colgroup>
        <thead>
          <tr>
            {selectable && (
              <th scope="col" className="sr-tick">
                <label className="sr-ck">
                  <input
                    ref={selectAllRef}
                    type="checkbox"
                    checked={allSelected}
                    disabled={rows.length === 0}
                    aria-label={`Select every row on this page in ${label}`}
                    onChange={(e) => handleToggleAll(e.target.checked)}
                  />
                </label>
              </th>
            )}
            {columns.map((col) => {
              const isSorted = sort?.key === col.key;
              const ariaSort = col.sortable
                ? isSorted
                  ? sort.dir === "asc"
                    ? "ascending"
                    : "descending"
                  : "none"
                : undefined;

              const thClasses = [
                col.align === "center" ? "ctr" : "",
                col.align === "right" ? "num" : "",
                col.pinned ? "pin" : "",
              ]
                .filter(Boolean)
                .join(" ");

              return (
                <th
                  key={col.key}
                  scope="col"
                  className={thClasses || undefined}
                  aria-sort={ariaSort}
                >
                  {col.sortable && onSortChange ? (
                    <button
                      type="button"
                      className={["sr-sort-btn", isSorted ? "on" : ""].filter(Boolean).join(" ")}
                      onClick={() => handleSort(col.key)}
                    >
                      <span>{col.label}</span>
                      <span className="sar">
                        <SortIcon direction={isSorted ? sort.dir : "none"} />
                      </span>
                    </button>
                  ) : (
                    col.label
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={colSpan}>
                {empty ?? (
                  <EmptyState
                    title="No records match this filter"
                    description="Clear or adjust your filters to see records in this register."
                  />
                )}
              </td>
            </tr>
          ) : (
            rows.map((row) => {
              const key = rowKey(row);
              const isPicked = Boolean(selectable && selected?.has(key));
              const accessibleName = rowLabel ? rowLabel(row) : key;

              return (
                <tr key={key} className={isPicked ? "picked" : undefined}>
                  {selectable && (
                    <td className="sr-tick">
                      <label className="sr-ck">
                        <input
                          type="checkbox"
                          checked={isPicked}
                          aria-label={`Select ${accessibleName}`}
                          onChange={(e) => handleToggleRow(key, e.target.checked)}
                        />
                      </label>
                    </td>
                  )}
                  {columns.map((col) => {
                    const tdClasses = [
                      col.align === "center" ? "ctr" : "",
                      col.align === "right" ? "num" : "",
                      col.pinned ? "pin" : "",
                    ]
                      .filter(Boolean)
                      .join(" ");

                    return (
                      <td key={col.key} className={tdClasses || undefined}>
                        {col.cell(row)}
                      </td>
                    );
                  })}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export interface SelectionBarProps {
  count: number;
  noun: string;
  regionLabel: string;
  onClear: () => void;
  children: ReactNode;
}

/**
 * Canonical Esco Selection Bar — rendered under the table, above the pager, ONLY while rows are picked.
 */
export function SelectionBar({
  count,
  noun,
  regionLabel,
  onClear,
  children,
}: SelectionBarProps) {
  if (count <= 0) return null;
  return (
    <div className="sr-bulk" role="region" aria-label={regionLabel}>
      <span className="sr-bulk-n">
        <b>{count}</b> {noun} selected
      </span>
      <div className="sp" />
      {children}
      <IconButton
        label="Clear the selection"
        size="sm"
        icon={<CloseIcon />}
        onClick={onClear}
      />
    </div>
  );
}

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
}

/**
 * Canonical Esco Register Empty State — states what happened and what to do next.
 */
export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="sr-empty">
      <h4>{title}</h4>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}

