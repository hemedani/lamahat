import Image from "next/image";
import type { CSSProperties } from "react";

/**
 * A desktop browser-framed screenshot for a web project.
 *
 * Mirrors the AppShot language (soft accent halo, framed shot with hover lift,
 * caption marked by the accent dot) but in a browser window instead of a phone
 * silhouette: a quiet chrome bar with three dots and an LTR address pill.
 */

export interface BrowserShotProps {
  /** Public path, e.g. `/projects/ziwound-home.webp`. */
  src: string;
  alt: string;
  caption: string;
  accentVar: string;
  /** Address shown in the chrome pill (always LTR). */
  host?: string;
  width?: number;
  height?: number;
  /** Use a tighter image `sizes` hint when the shot spans a full card width. */
  wide?: boolean;
}

export function BrowserShot({
  src,
  alt,
  caption,
  accentVar,
  host = "ziwound.com",
  width = 1440,
  height = 900,
  wide = false,
}: BrowserShotProps) {
  const style = { "--orbit": `var(${accentVar})` } as CSSProperties;

  return (
    <figure className="group/shot flex flex-col gap-3" style={style}>
      <div className="relative">
        <div
          className="pointer-events-none absolute -inset-3 -z-10 rounded-[2rem] opacity-15 blur-2xl transition-opacity duration-500 group-hover/shot:opacity-30"
          style={{ background: "var(--orbit)" }}
          aria-hidden="true"
        />
        <div className="relative overflow-hidden rounded-[1.1rem] border border-line-strong bg-bg-elevated shadow-[var(--shadow-card)] transition-transform duration-500 group-hover/shot:-translate-y-1">
          {/* Browser chrome */}
          <div className="flex items-center gap-3 border-b border-line bg-surface px-3.5 py-2.5">
            <span className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-line-strong" />
              <span className="h-2 w-2 rounded-full bg-line-strong" />
            </span>
            <span
              dir="ltr"
              className="mx-auto inline-flex min-w-0 max-w-[62%] items-center gap-1.5 truncate rounded-full border border-line bg-bg px-3 py-1 font-mono text-[0.6rem] tracking-[0.06em] text-faint"
            >
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-[color:var(--orbit)]"
                aria-hidden="true"
              />
              {host}
            </span>
            <span className="w-[2.4rem] shrink-0" aria-hidden="true" />
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-surface">
            <Image
              src={src}
              alt={alt}
              width={width}
              height={height}
              sizes={wide ? "(min-width: 1024px) 760px, 100vw" : "(min-width: 640px) 360px, 100vw"}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
      <figcaption className="flex items-center gap-1.5 text-[0.8rem] leading-[var(--lead-body)] text-muted">
        <span
          className="h-1 w-1 shrink-0 rounded-full bg-[color:var(--orbit)]"
          aria-hidden="true"
        />
        {caption}
      </figcaption>
    </figure>
  );
}
