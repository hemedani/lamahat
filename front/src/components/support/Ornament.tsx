/**
 * Support-page ornaments — quiet accents shared by the hero, panels and
 * closing band. Everything inherits `currentColor` so it follows the active
 * theme accent without hardcoded colours.
 */

/** Hairline — faint four-point star — hairline divider. */
export function StarDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`.trim()} aria-hidden="true">
      <span className="ornament-rule ornament-rule-start" />
      <span className="ornament-dot" />
      <svg width="14" height="14" viewBox="0 0 24 24" className="shrink-0 text-saffron">
        <path
          d="M12 3.4c.8 5.4 3.2 7.8 8.6 8.6-5.4.8-7.8 3.2-8.6 8.6-.8-5.4-3.2-7.8-8.6-8.6 5.4-.8 7.8-3.2 8.6-8.6Z"
          fill="currentColor"
        />
      </svg>
      <span className="ornament-dot" />
      <span className="ornament-rule ornament-rule-end" />
    </div>
  );
}

/**
 * Quarter arabesque for panel corners. Defaults to the top-start corner; add
 * `corner="end"` and/or `bottom` to mirror into the other three corners.
 */
export function CornerFlourish({
  corner = "start",
  bottom = false,
  className = "",
}: {
  corner?: "start" | "end";
  bottom?: boolean;
  className?: string;
}) {
  const classes = [
    "corner-ornament",
    corner === "end" ? "corner-end" : "corner-start",
    bottom ? "corner-bottom" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <svg
      viewBox="0 0 96 96"
      className={classes}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 94V30C4 15.6 15.6 4 30 4h66" />
      <path d="M15 94V34c0-10.5 8.5-19 19-19h62" opacity="0.45" />
      <path d="M34 62c0-15.5 12.5-28 28-28-9 5.2-15 12.2-17.6 21-4.4-1.6-7.8.6-10.4 7Z" />
      <path d="M46 46c4-5.4 9.2-9 15.6-10.8" opacity="0.55" />
      <path
        d="M34 26c.6 4.4 2.6 6.4 7 7-4.4.6-6.4 2.6-7 7-.6-4.4-2.6-6.4-7-7 4.4-.6 6.4-2.6 7-7Z"
        fill="currentColor"
        stroke="none"
      />
      <circle cx="58" cy="18" r="1" fill="currentColor" stroke="none" />
      <circle cx="18" cy="58" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
