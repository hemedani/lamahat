import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * A device-framed screenshot slot for an app card.
 *
 * When `src` is empty it renders a sized, labelled placeholder. When a file is
 * dropped into `public/apps/` and its name is set in `content/apps.ts`, the
 * same frame shows the real shot — no other change needed. The frame is a
 * rounded phone silhouette with a soft accent halo, a centred notch that stays
 * centred in both directions, and a caption marked with the app's accent dot.
 */

export interface AppShotProps {
  src: string;
  alt: string;
  caption: string;
  accentVar: string;
  /** Optional width in px for the next/image intrinsic size. */
  width?: number;
  height?: number;
  /** Lifts the middle shot slightly on wider screens for editorial rhythm. */
  featured?: boolean;
}

export function AppShot({
  src,
  alt,
  caption,
  accentVar,
  width = 360,
  height = 780,
  featured = false,
}: AppShotProps) {
  const style = { "--orbit": `var(${accentVar})` } as CSSProperties;

  return (
    <figure
      className={`group/shot flex flex-col gap-3 ${featured ? "sm:-translate-y-3" : ""}`.trim()}
      style={style}
    >
      <div className="relative mx-auto w-full sm:max-w-[210px]">
        <div
          className="pointer-events-none absolute -inset-4 -z-10 rounded-[2.6rem] opacity-20 blur-2xl transition-opacity duration-500 group-hover/shot:opacity-40"
          style={{ background: "var(--orbit)" }}
          aria-hidden="true"
        />
        <div className="relative rounded-[1.85rem] border border-line-strong bg-gradient-to-b from-bg-elevated to-bg-soft p-2 shadow-[var(--shadow-card)] transition-transform duration-500 group-hover/shot:-translate-y-1">
          <div className="relative aspect-[400/867] overflow-hidden rounded-[1.45rem] border border-line bg-surface">
            {/* notch — centred in both LTR and RTL */}
            <div
              className="pointer-events-none absolute inset-x-0 top-2 z-10 mx-auto h-1.5 w-12 rounded-full bg-line-strong"
              aria-hidden="true"
            />
            {src ? (
              <Image
                src={`/apps/${src}`}
                alt={alt}
                width={width}
                height={height}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="grid h-full w-full place-items-center px-3 text-center">
                <span className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">
                  {caption || "screenshot"}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
      <figcaption className="mx-auto flex max-w-[17rem] items-center justify-center gap-1.5 text-center text-[0.8rem] leading-[var(--lead-body)] text-muted sm:max-w-[13rem]">
        <span
          className="h-1 w-1 shrink-0 rounded-full bg-[color:var(--orbit)]"
          aria-hidden="true"
        />
        {caption}
      </figcaption>
    </figure>
  );
}
