"use client";

import { useState, type CSSProperties } from "react";
import type { CommonplaceItem, CommonplaceKind } from "@/content/commonplaces";
import { pickLocalized } from "@/content/orbits";
import type { Locale } from "@/i18n/routing";
import type { OrbitGlyph as OrbitGlyphName } from "@/types/content";
import { OrbitGlyph } from "@/components/blog/OrbitGlyph";
import { SparkIcon } from "@/components/ui/icons";

interface CommonplaceDeckProps {
  items: CommonplaceItem[];
  locale: Locale;
}

const TAB_META: Record<CommonplaceKind, { glyph: OrbitGlyphName; accent: string; index: string }> = {
  ayah: { glyph: "shamse", accent: "--orbit-quran", index: "01" },
  verse: { glyph: "reed", accent: "--orbit-poetry", index: "02" },
  proof: { glyph: "compass", accent: "--orbit-mathematics", index: "03" },
  code: { glyph: "braces", accent: "--orbit-code", index: "04" },
};

/** Four-fragment commonplace book with keyboard-friendly tabs. */
export function CommonplaceDeck({ items, locale }: CommonplaceDeckProps) {
  const [activeId, setActiveId] = useState<CommonplaceKind>(items[0]?.id ?? "ayah");
  const active = items.find((item) => item.id === activeId) ?? items[0];
  if (!active) return null;

  const meta = TAB_META[active.id];
  const style = { "--orbit": `var(${meta.accent})` } as CSSProperties;
  const label = pickLocalized(active.label, locale);
  const source = pickLocalized(active.source, locale);
  const note = pickLocalized(active.note, locale);

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8" style={style}>
      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Commonplace fragments"
        aria-orientation="vertical"
        className="flex gap-2 overflow-x-auto pb-1 lg:col-span-4 lg:flex-col lg:gap-2.5 lg:overflow-visible lg:pb-0"
      >
        {items.map((item) => {
          const tabMeta = TAB_META[item.id];
          const isActive = item.id === active.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`commonplace-tab-${item.id}`}
              aria-selected={isActive}
              aria-controls={`commonplace-panel-${item.id}`}
              onClick={() => setActiveId(item.id)}
              style={{ "--orbit": `var(${tabMeta.accent})` } as CSSProperties}
              className={`group flex min-w-[9.5rem] items-center gap-3 rounded-2xl border px-4 py-3.5 text-start transition-all duration-300 lg:w-full ${
                isActive
                  ? "border-[color:color-mix(in_srgb,var(--orbit)_50%,transparent)] bg-surface-strong text-ink shadow-[0_18px_50px_-30px_var(--orbit)]"
                  : "border-line bg-transparent text-muted hover:border-line-strong hover:text-ink"
              }`}
            >
              <span
                className={`grid h-9 w-9 flex-none place-items-center rounded-full border transition-colors ${
                  isActive ? "border-transparent bg-[color:var(--orbit)] text-black" : "border-line text-[color:var(--orbit)]"
                }`}
              >
                <OrbitGlyph glyph={tabMeta.glyph} size={17} />
              </span>
              <span className="flex min-w-0 flex-col">
                <span className="font-mono text-[0.58rem] tracking-[0.2em] text-faint">{tabMeta.index}</span>
                <span className="font-display text-lg leading-tight">{pickLocalized(item.label, locale)}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <div
        role="tabpanel"
        id={`commonplace-panel-${active.id}`}
        aria-labelledby={`commonplace-tab-${active.id}`}
        className="relative min-h-[380px] overflow-hidden rounded-[2rem] border border-line bg-bg-elevated/70 p-7 sm:p-10 md:p-12 lg:col-span-8"
      >
        {/* ambient accents */}
        <div
          className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
          style={{ background: "var(--orbit)" }}
          aria-hidden="true"
        />
        <OrbitGlyph
          glyph={meta.glyph}
          size={320}
          className="pointer-events-none absolute -bottom-16 -end-12 text-[color:var(--orbit)] opacity-[0.06]"
        />

        <div key={active.id} className="animate-fade-in relative flex h-full flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[0.68rem] font-medium text-[color:var(--orbit)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--orbit)]" />
              {label}
            </span>
            <span className="text-[0.7rem] tracking-wide text-muted">{source}</span>
          </div>

          <div className="flex flex-1 items-center py-8">
            <div className="w-full">
              <div
                dir={active.textDir}
                lang={active.id === "ayah" || active.id === "verse" ? "ar" : undefined}
                className={
                  active.id === "proof" || active.id === "code"
                    ? "overflow-x-auto font-mono text-[clamp(1.35rem,3vw,2.1rem)] leading-[1.7] text-ink"
                    : active.id === "ayah"
                      ? "font-quran text-[clamp(1.5rem,3.2vw,2.35rem)] font-medium leading-[2.1] text-ink"
                      : "font-persian text-[clamp(1.5rem,3.2vw,2.35rem)] font-medium leading-[2.1] text-ink"
                }
              >
                {active.id === "code" ? (
                  <pre className="m-0 whitespace-pre-wrap font-mono">{active.text}</pre>
                ) : active.id === "verse" ? (
                  <p className="m-0 whitespace-pre-line text-center">{active.text}</p>
                ) : (
                  <p className="m-0">{active.text}</p>
                )}
              </div>

              {active.gloss ? (
                <p
                  dir={active.glossDir ?? "ltr"}
                  className={`mt-5 max-w-2xl text-sm leading-7 text-muted ${
                    active.textDir === "rtl" ? "text-start" : "text-start"
                  }`}
                >
                  {active.gloss}
                </p>
              ) : null}
            </div>
          </div>

          <div className="flex items-start gap-3 border-t border-line pt-5">
            <SparkIcon size={17} className="mt-1 flex-none text-[color:var(--orbit)]" />
            <p className="text-[0.9rem] leading-7 text-ink-soft">{note}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
