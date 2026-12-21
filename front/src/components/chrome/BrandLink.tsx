"use client";

import type { MouseEvent, ReactNode } from "react";
import { Link, usePathname } from "@/i18n/navigation";

/**
 * Brand link used in the site header and footer.
 *
 * Always points at the home page for the active locale. When the visitor is
 * already on the home page, a same-route `<Link>` is a no-op, so we intercept
 * the click and scroll back to the top instead — the logo always "works".
 */
export function BrandLink({
  children,
  className,
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
}) {
  const pathname = usePathname();

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (pathname !== "/") return;
    event.preventDefault();
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <Link href="/" onClick={handleClick} aria-label={ariaLabel} className={className}>
      {children}
    </Link>
  );
}
