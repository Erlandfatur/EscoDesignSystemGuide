"use client";

import React from "react";

interface ReportSummaryProps {
  reportNo: string;
  customer: string;
  date: string;
  statusLabel: string;
  statusFamily: "issued" | "approved" | "revision" | "rejected" | "pending";
  onExport: () => void;
  onRefresh: () => void;
}

/**
 * Clean Esco Tailwind-mapped reference fixture.
 * Expected result from audit-esco-ui.mjs --strict: 0 errors, 0 warnings.
 */
export function CleanEscoTailwindPanel({
  reportNo,
  customer,
  date,
  statusLabel,
  statusFamily,
  onExport,
  onRefresh,
}: ReportSummaryProps) {
  const pillClass =
    statusFamily === "issued"
      ? "bg-issued-bg text-issued-fg"
      : statusFamily === "approved"
        ? "bg-approved-bg text-approved-fg"
        : statusFamily === "revision"
          ? "bg-revision-bg text-revision-fg"
          : statusFamily === "rejected"
            ? "bg-rejected-bg text-rejected-fg"
            : "bg-pending-bg text-pending-fg";

  return (
    <section className="bg-surface border-b border-border px-gutter py-sp-5">
      <header className="flex items-center justify-between gap-sp-4 pb-sp-4 border-b border-border">
        <div className="flex items-center gap-sp-3">
          <h1 className="text-page font-normal text-fg">{reportNo}</h1>
          <span className={`inline-flex items-center gap-1.5 h-[22px] px-2.5 rounded-pill text-help font-semibold ${pillClass}`}>
            <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
            {statusLabel}
          </span>
        </div>

        <div className="flex items-center gap-sp-2">
          <button
            type="button"
            onClick={onRefresh}
            aria-label="Refresh schedule detail"
            title="Refresh schedule detail"
            className="inline-flex h-ctrl-md w-ctrl-md items-center justify-center rounded-field text-fg-2 hover:bg-muted-2"
          >
            <svg className="ic" width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M21 12a9 9 0 1 1-9-9" />
            </svg>
          </button>
          <button
            type="button"
            onClick={onExport}
            className="inline-flex h-ctrl-lg items-center gap-sp-2 rounded-field bg-primary px-sp-4 text-body font-semibold text-navy-text hover:bg-primary-700"
          >
            Export to Excel
          </button>
        </div>
      </header>

      <dl className="mt-sp-4 grid grid-cols-2 gap-sp-4 text-body text-fg-2">
        <div>
          <dt className="text-label font-semibold text-fg-3">Customer</dt>
          <dd className="mt-sp-1 text-fg">{customer}</dd>
        </div>
        <div>
          <dt className="text-label font-semibold text-fg-3">Report date</dt>
          <dd className="mt-sp-1 text-fg tabular-nums">{date}</dd>
        </div>
      </dl>
    </section>
  );
}

