export interface BreadcrumbProps {
  /** Open record number or active scope label. */
  current: string;
  /** Optional customer/account context shown after the record number. */
  context?: string;
  className?: string;
}

function ChevronRightIcon() {
  return (
    <svg className="ic" width="13" height="13" viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

/**
 * Canonical Esco Breadcrumb — quiet trail beside the page title naming the open record.
 * Always pair with a visible "Back to list" button in the page header rather than relying on links in the trail.
 */
export function Breadcrumb({ current, context, className }: BreadcrumbProps) {
  return (
    <nav
      className={["bd-crumb", className ?? ""].filter(Boolean).join(" ")}
      aria-label="Breadcrumb"
    >
      <ChevronRightIcon />
      <b aria-current="page" title={current}>
        {current}
      </b>
      {context && (
        <>
          <ChevronRightIcon />
          <span title={context}>{context}</span>
        </>
      )}
    </nav>
  );
}

