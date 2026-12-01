"use client";

import { useEffect, useState } from "react";
import type { KeyboardEvent } from "react";

export type PageSizeOption = 10 | 20 | 25 | 50 | 100;

const PAGE_SIZE_OPTIONS: readonly PageSizeOption[] = [10, 20, 25, 50, 100];

export interface PaginationProps {
  total: number;
  page?: number;
  pageSize?: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: PageSizeOption) => void;
  /** Optional business scope label appended to total (e.g. "Esco Micro Pte. Ltd."). */
  scope?: string;
  goTo?: boolean;
  variant?: "register" | "rail";
  label?: string;
  className?: string;
}

function PrevIcon() {
  return (
    <svg className="ic" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function NextIcon() {
  return (
    <svg className="ic" width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/**
 * Canonical Esco Pagination (Service Report register footer + narrow rail variant).
 * - Preserves exact order: Rows per page -> bounded 7-page window -> Go to -> Showing X–Y of Z.
 * - Uses aria-current="page", tabular-nums, hidden ellipsis, and clamps out-of-range Go to values.
 */
export function Pagination({
  total,
  page = 1,
  pageSize = 20,
  onPageChange,
  onPageSizeChange,
  scope,
  goTo = true,
  variant = "register",
  label = "Pagination",
  className,
}: PaginationProps) {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const [jumpValue, setJumpValue] = useState(String(safePage));

  useEffect(() => {
    setJumpValue(String(safePage));
  }, [safePage]);

  const start = total === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const end = total === 0 ? 0 : Math.min(total, safePage * pageSize);

  const commitJump = () => {
    const parsed = Number.parseInt(jumpValue.trim(), 10);
    if (Number.isNaN(parsed)) {
      setJumpValue(String(safePage));
      return;
    }
    const clamped = Math.min(Math.max(1, parsed), totalPages);
    setJumpValue(String(clamped));
    if (clamped !== safePage) {
      onPageChange(clamped);
    }
  };

  const handleJumpKey = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      commitJump();
    }
  };

  if (variant === "rail") {
    return (
      <nav
        className={["wo-queue-pagination", className ?? ""].filter(Boolean).join(" ")}
        aria-label={label}
      >
        <span>
          {start}–{end} of {total}
        </span>
        <div className="sr-pg">
          <button
            type="button"
            disabled={safePage <= 1}
            aria-label="Previous page"
            title="Previous page"
            onClick={() => onPageChange(safePage - 1)}
          >
            <PrevIcon />
          </button>
          <span className="wo-page-label">
            {safePage} / {totalPages}
          </span>
          <button
            type="button"
            disabled={safePage >= totalPages}
            aria-label="Next page"
            title="Next page"
            onClick={() => onPageChange(safePage + 1)}
          >
            <NextIcon />
          </button>
        </div>
      </nav>
    );
  }

  // Bounded 7-page window around the current page (matches sr/sr-list.js contract)
  const from = Math.max(1, Math.min(safePage - 3, totalPages - 6));
  const to = Math.min(totalPages, from + 6);
  const pageNumbers: number[] = [];
  for (let p = from; p <= to; p++) {
    pageNumbers.push(p);
  }

  return (
    <div className={["sr-foot", className ?? ""].filter(Boolean).join(" ")}>
      {onPageSizeChange && (
        <>
          <span className="lbl">Rows per page</span>
          <select
            className="finp"
            aria-label="Rows per page"
            value={pageSize}
            onChange={(e) => {
              const nextSize = Number(e.target.value) as PageSizeOption;
              onPageSizeChange(nextSize);
            }}
          >
            {PAGE_SIZE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </>
      )}

      <nav className="sr-pg" aria-label={label}>
        <button
          type="button"
          disabled={safePage <= 1}
          aria-label="Previous page"
          title="Previous page"
          onClick={() => onPageChange(safePage - 1)}
        >
          <PrevIcon />
        </button>

        {from > 1 && (
          <>
            <button type="button" onClick={() => onPageChange(1)}>
              1
            </button>
            {from > 2 && (
              <span className="lbl" aria-hidden="true">
                …
              </span>
            )}
          </>
        )}

        {pageNumbers.map((n) => (
          <button
            key={n}
            type="button"
            className={n === safePage ? "on" : undefined}
            aria-current={n === safePage ? "page" : undefined}
            onClick={() => onPageChange(n)}
          >
            {n}
          </button>
        ))}

        {to < totalPages && (
          <>
            {to < totalPages - 1 && (
              <span className="lbl" aria-hidden="true">
                …
              </span>
            )}
            <button type="button" onClick={() => onPageChange(totalPages)}>
              {totalPages}
            </button>
          </>
        )}

        <button
          type="button"
          disabled={safePage >= totalPages}
          aria-label="Next page"
          title="Next page"
          onClick={() => onPageChange(safePage + 1)}
        >
          <NextIcon />
        </button>
      </nav>

      {goTo && totalPages > 1 && (
        <label className="sr-goto">
          <span className="lbl">Go to</span>
          <input
            className="finp"
            inputMode="numeric"
            aria-label="Go to page"
            value={jumpValue}
            onChange={(e) => setJumpValue(e.target.value)}
            onBlur={commitJump}
            onKeyDown={handleJumpKey}
          />
        </label>
      )}

      <div className="sp" />

      <span className="sr-total" role="status" aria-live="polite">
        Showing <b>{start}–{end}</b> of <b>{total}</b>
        {scope ? ` · ${scope}` : ""}
      </span>
    </div>
  );
}

