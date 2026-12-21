import type { CSSProperties } from "react";
import Image from "next/image";
import { pickLocalized } from "@/content/orbits";
import type { AppEntry, StoreName } from "@/content/apps";
import type { Locale } from "@/i18n/routing";
import { HawraMark } from "./AppMarks";
import { AppShot } from "./AppShot";
import {
  ArrowUpRightOrnamentIcon,
  CheckStarIcon,
  CodeStarIcon,
  HeartStarIcon,
  StoreBagIcon,
} from "@/components/support/SupportIcons";

export interface AppCardCopy {
  freeLabel: string;
  comingSoon: string;
  viewSource: string;
  storeNames: Record<StoreName, string>;
  galleryLabel: string;
}

export interface AppCardProps {
  app: AppEntry;
  locale: Locale;
  copy: AppCardCopy;
}

function AppLogo({ app }: { app: AppEntry }) {
  if (app.id === "hawraa") {
    return <HawraMark size={46} />;
  }
  return (
    <Image
      src={`/apps/${app.logo ?? "hearpath.png"}`}
      alt=""
      width={46}
      height={46}
      className="h-[46px] w-[46px] rounded-[0.9rem] object-cover"
    />
  );
}

export function AppCard({ app, locale, copy }: AppCardProps) {
  const style = { "--orbit": `var(${app.accentVar})` } as CSSProperties;
  const name = pickLocalized(app.name, locale);
  const tagline = pickLocalized(app.tagline, locale);
  const summary = pickLocalized(app.summary, locale);

  return (
    <article
      style={style}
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
              <AppLogo app={app} />
            </span>
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
              <h3
                className={`${
                  /[A-Za-z]/.test(app.wordmark) ? "font-display tracking-tight" : "font-arabic"
                } text-[clamp(1.7rem,3vw,2rem)] font-bold leading-[1.15] text-ink`}
              >
                {app.wordmark}
              </h3>
              {name !== app.wordmark ? (
                <span className="text-[0.95rem] leading-[var(--lead-subhead)] text-muted">{name}</span>
              ) : null}
              <span className="chip-label inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 text-muted">
                <HeartStarIcon size={13} className="text-rose" />
                {copy.freeLabel}
              </span>
            </div>
            <p className="mt-2 text-[0.95rem] leading-[var(--lead-subhead)] text-[color:var(--orbit)]">
              {tagline}
            </p>
          </div>
        </div>

        {/* Summary */}
        <p className="relative mt-6 max-w-3xl text-base leading-[var(--lead-body)] text-ink-soft">
          {summary}
        </p>

        {/* Features */}
        <ul className="relative mt-7 grid gap-x-6 gap-y-3.5 sm:grid-cols-2">
          {app.features.map((feature, index) => (
            <li
              key={index}
              className="flex items-start gap-3 text-[0.9rem] leading-[var(--lead-body)] text-muted"
            >
              <span className="mt-[calc(var(--lead-body)*0.5em_-_10px)] grid h-5 w-5 shrink-0 place-items-center rounded-full border border-line bg-surface text-[color:var(--orbit)]">
                <CheckStarIcon size={13} />
              </span>
              <span>{pickLocalized(feature, locale)}</span>
            </li>
          ))}
        </ul>

        {/* Store buttons */}
        <div className="relative mt-8 flex flex-wrap items-center gap-3">
          {app.stores.map((store) => {
            const label = copy.storeNames[store.store];
            if (store.status === "live" && store.url) {
              const isGithub = store.store === "github";
              return (
                <a
                  key={store.store}
                  href={store.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    isGithub
                      ? "inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-[color:var(--orbit)] hover:text-[color:var(--orbit)]"
                      : "inline-flex items-center gap-2 rounded-full bg-[color:var(--orbit)] px-5 py-2.5 text-sm font-semibold text-[color:var(--bg)] transition-all hover:brightness-110"
                  }
                >
                  {isGithub ? <CodeStarIcon size={15} /> : <StoreBagIcon size={15} />}
                  {isGithub ? copy.viewSource : label}
                  <ArrowUpRightOrnamentIcon size={15} className="support-arrow" />
                </a>
              );
            }
            return (
              <span
                key={store.store}
                aria-disabled="true"
                title={copy.comingSoon}
                className="inline-flex items-center gap-2 rounded-full border border-dashed border-line px-5 py-2.5 text-sm font-medium text-faint"
              >
                <StoreBagIcon size={15} />
                {label}
                <span className="chip-label rounded-full bg-surface px-2 py-0.5">
                  {copy.comingSoon}
                </span>
              </span>
            );
          })}
        </div>

        {/* Screenshots */}
        <div className="relative mt-10">
          <div className="flex items-center gap-3">
            <span className="eyebrow eyebrow-no-rule text-[0.66rem]">{copy.galleryLabel}</span>
            <span className="h-px flex-1 bg-line" aria-hidden="true" />
          </div>
          <div className="mt-5 grid grid-cols-1 gap-9 sm:grid-cols-3 sm:gap-5">
            {app.shots.map((shot, index) => (
              <AppShot
                key={index}
                src={shot.src}
                alt={`${name} — ${pickLocalized(shot.caption, locale)}`}
                caption={pickLocalized(shot.caption, locale)}
                accentVar={app.accentVar}
                featured={index === 1}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
