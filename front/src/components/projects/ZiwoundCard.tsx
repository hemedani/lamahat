import type { CSSProperties } from "react";
import { BrowserShot } from "./BrowserShot";
import {
  ArrowUpRightOrnamentIcon,
  CheckStarIcon,
  ShieldIcon,
} from "@/components/support/SupportIcons";

export interface ZiwoundCopy {
  tagline: string;
  live: string;
  summary: string;
  features: string[];
  cta: string;
  stack: string;
  galleryLabel: string;
  shots: [string, string, string];
}

const HOST = "ziwound.com";
const URL = "https://ziwound.com";

const SHOTS: ReadonlyArray<{ src: string; wide?: boolean }> = [
  { src: "/projects/ziwound-home.webp", wide: true },
  { src: "/projects/ziwound-explore.webp" },
  { src: "/projects/ziwound-report.webp" },
];

/**
 * Ziwound showcase card — the live web project featured under `/support`.
 * Same card grammar as AppCard (logo tile, accent glow, feature checklist,
 * pill CTA) but with desktop browser frames instead of phone shots.
 */
export function ZiwoundCard({ copy }: { copy: ZiwoundCopy }) {
  return (
    <article
      style={{ "--orbit": "var(--rose)" } as CSSProperties}
      className="group relative overflow-hidden rounded-[2rem] border border-line bg-bg-elevated/70 transition-colors duration-500 hover:border-[color:color-mix(in_srgb,var(--orbit)_40%,var(--line))]"
    >
      <div
        className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full opacity-[0.14] blur-3xl transition-opacity duration-500 group-hover:opacity-25"
        style={{ background: "var(--orbit)" }}
        aria-hidden="true"
      />

      <div className="relative p-7 md:p-10">
        {/* Header */}
        <div className="flex items-start gap-5 sm:items-center">
          <span className="relative grid h-[4.4rem] w-[4.4rem] shrink-0 place-items-center rounded-[1.35rem] border border-line bg-surface text-[color:var(--orbit)]">
            <span
              className="pointer-events-none absolute inset-1.5 rounded-[1rem] border border-dashed border-line"
              aria-hidden="true"
            />
            <span className="relative">
              <ShieldIcon size={34} />
            </span>
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3 className="font-display text-[clamp(1.7rem,3vw,2rem)] font-bold leading-none tracking-tight text-ink">
                ZiWound
              </h3>
              <span className="chip-label inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-muted">
                <span className="h-1.5 w-1.5 rounded-full bg-turquoise" aria-hidden="true" />
                {copy.live}
              </span>
            </div>
            <p className="mt-2 text-[0.95rem] leading-[var(--lead-subhead)] text-[color:var(--orbit)]">
              {copy.tagline}
            </p>
          </div>
        </div>

        {/* Why it matters */}
        <p className="relative mt-6 max-w-3xl text-base leading-[var(--lead-body)] text-ink-soft">
          {copy.summary}
        </p>

        {/* Features */}
        <ul className="relative mt-7 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
          {copy.features.map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-3 text-[0.9rem] leading-[var(--lead-body)] text-muted"
            >
              <span className="mt-[calc(var(--lead-body)*0.5em_-_10px)] grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-surface text-[color:var(--orbit)]">
                <CheckStarIcon size={13} />
              </span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Action + stack */}
        <div className="relative mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
          <a
            href={URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[color:var(--orbit)] px-5 py-2.5 text-sm font-semibold text-[color:var(--bg)] transition-all hover:brightness-110"
          >
            {copy.cta}
            <ArrowUpRightOrnamentIcon size={15} className="support-arrow" />
          </a>
          <span
            dir="ltr"
            className="font-mono text-[0.72rem] tracking-[0.06em] text-faint"
          >
            {HOST}
          </span>
          <span className="text-[0.8rem] leading-[var(--lead-body)] text-faint">{copy.stack}</span>
        </div>

        {/* Screenshots */}
        <div className="relative mt-10">
          <div className="flex items-center gap-3">
            <span className="eyebrow eyebrow-no-rule text-[0.66rem]">{copy.galleryLabel}</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
          <div className="mt-5 flex flex-col gap-6">
            <BrowserShot
              src={SHOTS[0].src}
              alt={copy.shots[0]}
              caption={copy.shots[0]}
              accentVar="--rose"
              host={HOST}
              wide
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <BrowserShot
                src={SHOTS[1].src}
                alt={copy.shots[1]}
                caption={copy.shots[1]}
                accentVar="--rose"
                host={HOST}
              />
              <BrowserShot
                src={SHOTS[2].src}
                alt={copy.shots[2]}
                caption={copy.shots[2]}
                accentVar="--rose"
                host={HOST}
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
