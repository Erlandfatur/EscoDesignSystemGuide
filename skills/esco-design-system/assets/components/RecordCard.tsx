import type { ReactNode } from "react";

export interface RecordCardProps {
  /** Optional 1-based position number tile (--primary background, white digits). */
  index?: number;
  /** Primary identity (customer, account, or record title). */
  title: string;
  /** Optional schedule time or primary secondary line shown beside status. */
  time?: string;
  /** Read-only StatusPill positioned on the top right. */
  status?: ReactNode;
  /** Optional site/location line (truncated to 1 line with full title attribute). */
  site?: string;
  /** Supporting metadata lines (PO#, SVSO#, work order count). */
  meta?: readonly string[];
  /** Bottom record identity line (e.g. "ZWSE-26-0415 · 04 Aug 2026"). */
  identity?: string;
  selected?: boolean;
  onSelect?: () => void;
  /** When the card navigates to a route directly, pass `href` instead of `onSelect`. */
  href?: string;
  className?: string;
}

/**
 * Canonical Esco Selectable Record Card.
 * - Use ONLY for records a user can select, drag, or repeat in a list.
 * - The whole card is a real <button type="button"> or <a href>; never add an eye icon on single-destination cards.
 * - Marks selected state with aria-current="true" plus --primary-50 tint and --primary border.
 */
export function RecordCard({
  index,
  title,
  time,
  status,
  site,
  meta = [],
  identity,
  selected = false,
  onSelect,
  href,
  className,
}: RecordCardProps) {
  const articleClasses = [
    "jd-card",
    "report-rail-card",
    selected ? "on" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const content = (
    <>
      <span className="jd-card-top">
        {index !== undefined && <span className="jd-card-n">{index}</span>}
        {time && <span className="jd-card-time">{time}</span>}
        {status}
      </span>
      <span className="jd-card-cust">
        <span>{title}</span>
      </span>
      {site && (
        <span className="jd-card-site" title={site}>
          {site}
        </span>
      )}
      {meta.map((line) => (
        <span key={line} className="jd-card-meta" title={line}>
          {line}
        </span>
      ))}
      {identity && (
        <span className="jd-card-meta report-rail-identity">{identity}</span>
      )}
    </>
  );

  return (
    <article className={articleClasses}>
      {href ? (
        <a
          href={href}
          className="jd-card-main"
          aria-current={selected ? "true" : undefined}
        >
          {content}
        </a>
      ) : (
        <button
          type="button"
          className="jd-card-main"
          aria-current={selected ? "true" : undefined}
          onClick={onSelect}
        >
          {content}
        </button>
      )}
    </article>
  );
}

export interface PanelCardProps {
  title: string;
  icon?: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Static titled detail surface (.card + .ch).
 * Use sparingly for distinct detail panels — separate ordinary page sections with whitespace and 1px hairlines.
 */
export function PanelCard({ title, icon, actions, children, className }: PanelCardProps) {
  return (
    <section className={["card", className ?? ""].filter(Boolean).join(" ")}>
      <div className="ch">
        {icon}
        <span className="t">{title}</span>
        {actions && <div style={{ marginLeft: "auto" }}>{actions}</div>}
      </div>
      <div className="cb">{children}</div>
    </section>
  );
}

