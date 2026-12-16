import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { COMMONPLACES } from "@/content/commonplaces";
import { ORBITS, pickLocalized } from "@/content/orbits";
import { getFeaturedGlimpse, getGlimpses, toAtlasGlimpses } from "@/lib/content";
import { AtlasExplorer } from "@/components/atlas/AtlasExplorer";
import { OrbitGlyph } from "@/components/blog/OrbitGlyph";
import { CommonplaceDeck } from "@/components/home/CommonplaceDeck";
import { Hero } from "@/components/home/Hero";
import { LatestGlimpses } from "@/components/home/LatestGlimpses";
import { ObserverIntro } from "@/components/home/ObserverIntro";
import { SupportBand } from "@/components/home/SupportBand";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon } from "@/components/ui/icons";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const t = await getTranslations({ locale: typedLocale, namespace: "home" });
  const glimpses = await getGlimpses(typedLocale);
  const atlasGlimpses = toAtlasGlimpses(glimpses, typedLocale);
  const featured = await getFeaturedGlimpse(typedLocale);
  const latest = featured ?? glimpses[0] ?? null;

  return (
    <main id="main-content">
      <Hero locale={typedLocale} latest={latest} total={glimpses.length} featured={featured !== null} />

      <ObserverIntro locale={typedLocale} />

      {/* Six orbits */}
      <section className="container-page py-16 md:py-24" aria-labelledby="orbits-heading">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{t("orbitingLabel")}</span>
            <h2
              id="orbits-heading"
              className="mt-4 text-balance font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-medium leading-[1.1] text-ink"
            >
              {t("focusLabel")}
            </h2>
          </div>
          <p className="max-w-md text-[0.92rem] leading-8 text-muted">{t("focusIntro")}</p>
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORBITS.map((orbit, index) => (
            <Reveal key={orbit.slug} delay={index * 60} className="h-full">
              <Link
                href={`/blog?orbit=${orbit.slug}`}
                style={{ "--orbit": `var(${orbit.accentVar})` } as CSSProperties}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.4rem] border border-line bg-surface p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[color:color-mix(in_srgb,var(--orbit)_45%,var(--line))] hover:bg-bg-elevated"
              >
                <div
                  className="pointer-events-none absolute -end-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                  style={{ background: "var(--orbit)" }}
                  aria-hidden="true"
                />
                <div className="relative flex items-center justify-between">
                  <span className="font-mono text-[0.62rem] tracking-[0.2em] text-faint">
                    {orbit.numeral}
                  </span>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-line text-[color:var(--orbit)] transition-all duration-500 group-hover:border-transparent group-hover:bg-[color:var(--orbit)] group-hover:text-black">
                    <OrbitGlyph glyph={orbit.glyph} size={20} />
                  </span>
                </div>

                <h3 className="relative mt-9 text-balance font-display text-[1.3rem] font-medium leading-snug text-ink">
                  {pickLocalized(orbit.name, typedLocale)}
                </h3>
                <p className="relative mt-2 flex-1 text-[0.82rem] leading-7 text-muted">
                  {pickLocalized(orbit.short, typedLocale)}
                </p>

                <span className="relative mt-6 inline-flex items-center gap-2 text-[0.72rem] font-medium text-[color:var(--orbit)]">
                  {t("orbitCta")}
                  <ArrowIcon size={14} className="arrow-slide dir-flip" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <LatestGlimpses glimpses={glimpses} locale={typedLocale} />

      {/* Atlas preview */}
      <section className="container-page py-16 md:py-24" aria-labelledby="atlas-preview-heading">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{t("atlasEyebrow")}</span>
            <h2
              id="atlas-preview-heading"
              className="mt-4 text-balance font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-medium leading-[1.1] text-ink"
            >
              {t("atlasTitle")}
            </h2>
            <p className="mt-4 max-w-lg text-[0.95rem] leading-8 text-muted">{t("atlasIntro")}</p>
          </div>
          <Link
            href="/blog"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-saffron hover:text-saffron"
          >
            {t("atlasCta")}
            <ArrowIcon size={16} className="arrow-slide dir-flip" />
          </Link>
        </Reveal>

        <Reveal className="mt-10" delay={80}>
          <AtlasExplorer glimpses={atlasGlimpses} showCatalogue={false} />
        </Reveal>
      </section>

      {/* Commonplace book */}
      <section className="container-page py-16 md:py-24" aria-labelledby="commonplace-heading">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">{t("commonplaceEyebrow")}</span>
          <h2
            id="commonplace-heading"
            className="mt-4 text-balance font-display text-[clamp(2.1rem,4.4vw,3.4rem)] font-medium leading-[1.1] text-ink"
          >
            {t("commonplaceTitle")}
          </h2>
          <p className="mt-4 text-[0.95rem] leading-8 text-muted">{t("commonplaceIntro")}</p>
        </Reveal>

        <Reveal className="mt-10" delay={80}>
          <CommonplaceDeck items={[...COMMONPLACES]} locale={typedLocale} />
        </Reveal>
      </section>

      <SupportBand locale={typedLocale} />
    </main>
  );
}
