"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { AtlasGlimpse, OrbitSlug } from "@/types/content";
import { ORBITS, orbitFor, pickLocalized } from "@/content/orbits";
import {
  ATLAS_CLUSTERS,
  buildAtlasEdges,
  buildAtlasNodes,
  orbitCounts,
} from "@/lib/atlas";
import { formatNumber, padIndex } from "@/lib/format";
import { OrbitBadge } from "@/components/blog/OrbitBadge";
import { OrbitGlyph } from "@/components/blog/OrbitGlyph";
import { Sigil } from "@/components/blog/Sigil";
import { ArrowIcon, ClockIcon, SearchIcon } from "@/components/ui/icons";

interface AtlasExplorerProps {
  glimpses: AtlasGlimpse[];
  /** Pre-select an orbit (used by `/blog?orbit=poetry` deep links). */
  initialOrbit?: OrbitSlug | "all";
  /** The home-page preview hides the catalogue list below the map. */
  showCatalogue?: boolean;
}

function normalizeSearch(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u200c]/g, "")
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/ة/g, "ه")
    .trim();
}

/**
 * The Atlas — an interactive constellation of every glimpse.
 * Pure layout functions keep node positions deterministic across renders.
 */
export function AtlasExplorer({
  glimpses,
  initialOrbit = "all",
  showCatalogue = true,
}: AtlasExplorerProps) {
  const t = useTranslations("atlas");
  const tc = useTranslations("common");
  const locale = useLocale() as Locale;

  const [query, setQuery] = useState("");
  const [orbitFilter, setOrbitFilter] = useState<OrbitSlug | "all">(initialOrbit);
  const [activeSlug, setActiveSlug] = useState<string | null>(glimpses[0]?.slug ?? null);

  const nodes = useMemo(() => buildAtlasNodes(glimpses), [glimpses]);
  const edges = useMemo(() => buildAtlasEdges(glimpses), [glimpses]);
  const counts = useMemo(() => orbitCounts(glimpses), [glimpses]);
  const nodeBySlug = useMemo(() => new Map(nodes.map((node) => [node.slug, node])), [nodes]);

  const normalizedQuery = normalizeSearch(query);

  const filtered = useMemo(() => {
    return glimpses.filter((glimpse) => {
      if (orbitFilter !== "all" && glimpse.orbitSlug !== orbitFilter) return false;
      if (!normalizedQuery) return true;
      const orbit = orbitFor(glimpse.orbitSlug);
      const haystack = normalizeSearch(
        [
          glimpse.title,
          glimpse.summary,
          ...glimpse.tags.map((tag) => tag.name),
          pickLocalized(orbit.name, locale),
          pickLocalized(orbit.short, locale),
        ].join(" "),
      );
      return haystack.includes(normalizedQuery);
    });
  }, [glimpses, normalizedQuery, orbitFilter, locale]);

  const filteredSlugs = useMemo(() => new Set(filtered.map((g) => g.slug)), [filtered]);
  const active =
    filtered.find((glimpse) => glimpse.slug === activeSlug) ?? filtered[0] ?? null;

  const activeOrbit = active ? orbitFor(active.orbitSlug) : null;
  const mapStyle = activeOrbit
    ? ({ "--active-orbit": `var(${activeOrbit.accentVar})` } as CSSProperties)
    : undefined;

  const clearAll = () => {
    setQuery("");
    setOrbitFilter("all");
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <label className="relative block w-full md:max-w-md">
            <span className="sr-only">{t("searchLabel")}</span>
            <SearchIcon
              size={17}
              className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("searchPlaceholder")}
              className="h-12 w-full rounded-full border border-line bg-surface ps-11 pe-4 text-sm text-ink outline-none transition-colors placeholder:text-faint focus:border-saffron/60 focus:bg-bg-elevated"
            />
          </label>
          <p aria-live="polite" className="text-xs text-muted">
            {t("resultsCount", { count: filtered.length })}
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label={t("legendLabel")}>
          <button
            type="button"
            onClick={() => setOrbitFilter("all")}
            aria-pressed={orbitFilter === "all"}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-300 ${
              orbitFilter === "all"
                ? "border-saffron/60 bg-saffron/10 text-saffron"
                : "border-line text-muted hover:border-line-strong hover:text-ink"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {t("filterAll")}
            <span className="font-mono text-[0.62rem] text-faint">{formatNumber(glimpses.length, locale)}</span>
          </button>

          {ORBITS.map((orbit) => {
            const count = counts.find((entry) => entry.orbit === orbit.slug)?.count ?? 0;
            const activeFilter = orbitFilter === orbit.slug;
            return (
              <button
                key={orbit.slug}
                type="button"
                onClick={() => setOrbitFilter(activeFilter ? "all" : orbit.slug)}
                aria-pressed={activeFilter}
                style={
                  {
                    "--orbit": `var(${orbit.accentVar})`,
                    borderColor: activeFilter
                      ? `color-mix(in srgb, var(${orbit.accentVar}) 55%, transparent)`
                      : undefined,
                    backgroundColor: activeFilter
                      ? `color-mix(in srgb, var(${orbit.accentVar}) 12%, transparent)`
                      : undefined,
                    color: activeFilter ? `var(${orbit.accentVar})` : undefined,
                  } as CSSProperties
                }
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all duration-300 ${
                  activeFilter ? "" : "border-line text-muted hover:border-line-strong hover:text-ink"
                }`}
              >
                <OrbitGlyph glyph={orbit.glyph} size={14} />
                {pickLocalized(orbit.name, locale)}
                <span className="font-mono text-[0.62rem] opacity-60">{formatNumber(count, locale)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Map + selected panel */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <div
            className="atlas-map h-[470px] w-full sm:aspect-[16/10] sm:h-auto"
            role="group"
            aria-label={t("mapLabel")}
            style={mapStyle}
          >
            {/* Resonance edges */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {edges.map((edge) => {
                const a = nodeBySlug.get(edge.from);
                const b = nodeBySlug.get(edge.to);
                if (!a || !b) return null;
                const bothVisible = filteredSlugs.has(edge.from) && filteredSlugs.has(edge.to);
                const touchesActive = Boolean(active && (edge.from === active.slug || edge.to === active.slug));
                return (
                  <line
                    key={`${edge.from}-${edge.to}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    vectorEffect="non-scaling-stroke"
                    stroke={touchesActive ? "var(--active-orbit, var(--saffron))" : "var(--ink)"}
                    strokeWidth={touchesActive ? 1.3 : 0.8}
                    strokeOpacity={
                      touchesActive ? 0.7 : bothVisible ? 0.16 + edge.weight * 0.3 : 0.05
                    }
                    strokeDasharray={touchesActive ? "3 5" : undefined}
                    className="transition-all duration-500"
                  />
                );
              })}
            </svg>

            {/* Orbit cluster labels */}
            {ATLAS_CLUSTERS.map((cluster) => {
              const orbit = orbitFor(cluster.orbit);
              const left = Math.max(10, Math.min(90, cluster.x + cluster.dx * 13));
              const top = Math.max(7, Math.min(93, cluster.y + cluster.dy * 13));
              return (
                <div
                  key={cluster.orbit}
                  aria-hidden="true"
                  className="pointer-events-none absolute hidden -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-faint sm:flex"
                  style={{ left: `${left}%`, top: `${top}%` }}
                >
                  <span className="font-mono text-[0.56rem] text-[color:var(--orbit)]">
                    {orbit.numeral}
                  </span>
                  <span>{pickLocalized(orbit.name, locale)}</span>
                </div>
              );
            })}

            {/* Star nodes */}
            {glimpses.map((glimpse) => {
              const node = nodeBySlug.get(glimpse.slug);
              if (!node) return null;
              const orbit = orbitFor(glimpse.orbitSlug);
              const matches = filteredSlugs.has(glimpse.slug);
              const isActive = active?.slug === glimpse.slug;
              return (
                <button
                  key={glimpse.slug}
                  type="button"
                  disabled={!matches}
                  data-active={isActive ? "true" : "false"}
                  data-dim={matches ? "false" : "true"}
                  onMouseEnter={() => {
                    if (matches) setActiveSlug(glimpse.slug);
                  }}
                  onFocus={() => {
                    if (matches) setActiveSlug(glimpse.slug);
                  }}
                  onClick={() => setActiveSlug(glimpse.slug)}
                  aria-label={`${glimpse.title} — ${pickLocalized(orbit.name, locale)}`}
                  aria-pressed={isActive}
                  className="atlas-node disabled:cursor-default"
                  style={
                    {
                      left: `${node.x}%`,
                      top: `${node.y}%`,
                      "--orbit": `var(${orbit.accentVar})`,
                    } as CSSProperties
                  }
                >
                  <span className="atlas-node-dot" />
                  <span className="atlas-node-label">{glimpse.title}</span>
                </button>
              );
            })}

            {/* Empty state overlay */}
            {filtered.length === 0 ? (
              <div className="absolute inset-0 z-10 grid place-items-center bg-bg/70 p-6 backdrop-blur-sm">
                <div className="max-w-xs text-center">
                  <p className="font-display text-2xl text-ink">{t("emptyTitle")}</p>
                  <p className="mt-2 text-sm leading-7 text-muted">{t("emptyBody")}</p>
                  <button
                    type="button"
                    onClick={clearAll}
                    className="mt-5 rounded-full border border-saffron/60 px-4 py-2 text-xs font-medium text-saffron transition-colors hover:bg-saffron hover:text-black"
                  >
                    {t("clearSearch")}
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div className="mt-4 flex flex-col gap-1.5 text-[0.72rem] text-faint sm:flex-row sm:items-center sm:justify-between">
            <span>{t("resonanceHint")}</span>
            <span className="hidden sm:inline">{t("keyboardHint")}</span>
          </div>
        </div>

        {/* Selected glimpse panel */}
        <aside className="lg:col-span-4">
          <div className="glass sticky top-24 overflow-hidden rounded-[1.75rem] p-6">
            {active && activeOrbit ? (
              <div
                key={active.slug}
                className="animate-fade-in"
                style={{ ["--orbit" as string]: `var(${activeOrbit.accentVar})` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="eyebrow eyebrow-no-rule text-[0.62rem]">{t("selectedLabel")}</span>
                  <span className="font-mono text-[0.65rem] tracking-widest text-faint">
                    {padIndex(active.index)}
                  </span>
                </div>

                <div className="sigil-frame mx-auto my-4 aspect-square w-full max-w-[190px]">
                  <Sigil seed={active.slug} orbit={activeOrbit} count={11} />
                </div>

                <OrbitBadge orbit={activeOrbit} locale={locale} />
                <h3 className="mt-3 text-balance font-display text-[1.45rem] font-medium leading-[1.35] text-ink">
                  {active.title}
                </h3>
                <p className="mt-3 line-clamp-4 text-[0.84rem] leading-7 text-muted">{active.summary}</p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {active.tags.map((tag) => (
                    <span
                      key={tag.slug}
                      dir="ltr"
                      className="rounded-full border border-line px-2.5 py-1 text-[0.65rem] text-muted"
                    >
                      #{tag.name}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4 text-[0.72rem] text-muted">
                  <span>{active.dateLabel}</span>
                  <span className="inline-flex items-center gap-1.5">
                    <ClockIcon size={13} />
                    {tc("minRead", { minutes: formatNumber(active.readingMinutes, locale) })}
                  </span>
                </div>

                <Link
                  href={`/blog/${active.slug}`}
                  className="group mt-5 flex items-center justify-between rounded-full bg-saffron px-5 py-3 text-sm font-semibold text-black transition-all hover:brightness-110 hover:shadow-[0_0_36px_-10px_var(--saffron)]"
                >
                  {t("openGlimpse")}
                  <ArrowIcon size={16} className="arrow-slide dir-flip" />
                </Link>
              </div>
            ) : (
              <div className="py-10 text-center">
                <p className="font-display text-xl text-ink">{t("emptyTitle")}</p>
                <p className="mt-2 text-sm leading-7 text-muted">{t("emptyBody")}</p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-5 rounded-full border border-saffron/60 px-4 py-2 text-xs font-medium text-saffron transition-colors hover:bg-saffron hover:text-black"
                >
                  {t("clearSearch")}
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Catalogue */}
      {showCatalogue ? (
        <div className="mt-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">{t("listEyebrow")}</span>
            <h2 className="mt-3 font-display text-[clamp(1.9rem,3.4vw,2.7rem)] font-medium leading-tight text-ink">
              {t("listTitle")}
            </h2>
          </div>
          <p className="max-w-xs text-xs leading-6 text-faint">{t("mapNote")}</p>
        </div>

        {filtered.length > 0 ? (
          <div className="mt-8 flex flex-col gap-3">
            {filtered.map((glimpse) => {
              const orbit = orbitFor(glimpse.orbitSlug);
              return (
                <Link
                  key={glimpse.slug}
                  href={`/blog/${glimpse.slug}`}
                  style={{ "--orbit": `var(${orbit.accentVar})` } as CSSProperties}
                  className="group grid gap-4 rounded-2xl border border-line bg-surface p-5 transition-all duration-300 hover:border-[color:color-mix(in_srgb,var(--orbit)_42%,var(--line))] hover:bg-bg-elevated md:grid-cols-12 md:items-center md:p-6"
                >
                  <div className="flex items-center gap-3 md:col-span-1">
                    <span className="font-mono text-xs tracking-widest text-faint transition-colors group-hover:text-[color:var(--orbit)]">
                      {padIndex(glimpse.index)}
                    </span>
                  </div>
                  <div className="md:col-span-8">
                    <div className="flex flex-wrap items-center gap-3">
                      <OrbitBadge orbit={orbit} locale={locale} />
                      <span className="text-[0.68rem] text-faint">{glimpse.dateLabel}</span>
                    </div>
                    <h3 className="mt-3 text-balance font-display text-[1.35rem] font-medium leading-snug text-ink transition-colors group-hover:text-[color:var(--orbit)] md:text-[1.5rem]">
                      {glimpse.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 max-w-2xl text-[0.84rem] leading-7 text-muted">
                      {glimpse.summary}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {glimpse.tags.map((tag) => (
                        <span key={tag.slug} dir="ltr" className="text-[0.66rem] text-faint">
                          #{tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-4 md:col-span-3 md:justify-end">
                    <span className="inline-flex items-center gap-1.5 text-[0.72rem] text-muted">
                      <ClockIcon size={13} />
                      {tc("minRead", { minutes: formatNumber(glimpse.readingMinutes, locale) })}
                    </span>
                    <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-ink-soft transition-all duration-300 group-hover:border-[color:var(--orbit)] group-hover:bg-[color:var(--orbit)] group-hover:text-black">
                      <ArrowIcon size={16} className="arrow-slide dir-flip" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : null}
        </div>
      ) : null}
    </div>
  );
}
