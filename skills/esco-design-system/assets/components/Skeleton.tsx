export interface SkeletonProps {
  /** Number of placeholder rows matching the incoming list layout. */
  rows?: number;
  className?: string;
}

/**
 * Canonical Esco Skeleton list placeholder.
 * - Always hidden from assistive technology (aria-hidden="true"); set aria-busy="true" on the parent region.
 * - Matches final content geometry so nothing reflows when data arrives.
 */
export function Skeleton({ rows = 3, className }: SkeletonProps) {
  return (
    <div
      className={["skel-stack", className ?? ""].filter(Boolean).join(" ")}
      aria-hidden="true"
    >
      {Array.from({ length: rows }, (_, idx) => (
        <div key={idx} className="ncard-skel">
          <div className="skel sk-ic" />
          <div className="sk-lines">
            <div className="skel sk-l1" />
            <div className="skel sk-l2" />
            <div className="skel sk-l3" />
          </div>
        </div>
      ))}
    </div>
  );
}

export interface SkeletonBlockProps {
  width?: string;
  height?: string;
  className?: string;
}

/**
 * Single sized skeleton block for mirroring table cells, headers, or detail fields without CLS.
 */
export function SkeletonBlock({
  width = "100%",
  height = "16px",
  className,
}: SkeletonBlockProps) {
  return (
    <div
      className={["skel", className ?? ""].filter(Boolean).join(" ")}
      style={{ width, height }}
      aria-hidden="true"
    />
  );
}

