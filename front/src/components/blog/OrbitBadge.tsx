import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/routing";
import type { Orbit } from "@/types/content";
import { pickLocalized } from "@/content/orbits";
import { OrbitGlyph } from "./OrbitGlyph";

interface OrbitBadgeProps {
  orbit: Orbit;
  locale: Locale;
  size?: "sm" | "md";
  showGlyph?: boolean;
  className?: string;
}

/** Small capsule naming the orbit, tinted by the orbit's CSS variable. */
export function OrbitBadge({
  orbit,
  locale,
  size = "sm",
  showGlyph = true,
  className = "",
}: OrbitBadgeProps) {
  const label = pickLocalized(orbit.name, locale);
  const style = {
    "--orbit": `var(${orbit.accentVar})`,
    borderColor: `color-mix(in srgb, var(${orbit.accentVar}) 38%, transparent)`,
  } as CSSProperties;
  return (
    <span
      style={style}
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium text-[color:var(--orbit)] ${
        size === "sm" ? "px-2.5 py-1 text-[0.68rem]" : "px-3 py-1.5 text-xs"
      } ${className}`}
      // Border tinted by orbit accent while keeping a fallback line.
      data-orbit={orbit.slug}
    >
      {showGlyph ? <OrbitGlyph glyph={orbit.glyph} size={size === "sm" ? 13 : 15} /> : null}
      <span>{label}</span>
    </span>
  );
}
