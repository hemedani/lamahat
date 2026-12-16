import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import type { Glimpse } from "@/types/content";
import { ORBITS } from "@/content/orbits";
import { formatNumber, padIndex } from "@/lib/format";
import { OrbitBadge } from "@/components/blog/OrbitBadge";
import { OrbitGlyph } from "@/components/blog/OrbitGlyph";
import { Sigil } from "@/components/blog/Sigil";
import { ArrowIcon, ClockIcon } from "@/components/ui/icons";
import { GlimpseField } from "./GlimpseField";

interface HeroProps {
  locale: Locale;
  latest: Glimpse | null;
  total: number;
  featured?: boolean;
}

export async function Hero({ locale, latest, total, featured = false }: HeroProps) {
  const t = await getTranslations({ locale, namespace: "home" });
  const tc = await getTranslations({ locale, namespace: "common" });

  const stats = [
    { value: formatNumber(total, locale), label: t("statsGlimpses") },
    { value: formatNumber(ORBITS.length, locale), label: t("statsOrbits") },
    { value: formatNumber(3, locale), label: t("statsLanguages") },
  ];

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 md:pt-36">
      {/* Living constellation */}
      <div className="absolute inset-0 -z-10 opacity-90">
        <GlimpseField />
      </div>
      <div className="hero-grid-mask pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-44"
        style={{ background: "linear-gradient(to top, var(--bg), transparent)" }}
        aria-hidden="true"
      />

      <div className="container-page grid w-full items-center gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Copy */}
        <div className="lg:col-span-7">
          <div className="animate-rise-in inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 backdrop-blur">
            <span className="animate-pulse-soft h-1.5 w-1.5 rounded-full bg-saffron shadow-[0_0_10px_var(--saffron)]" />
            <span className="eyebrow eyebrow-no-rule text-[0.64rem] text-ink-soft">{t("eyebrow")}</span>
          </div>

          <h1 className="animate-rise-in mt-7" style={{ animationDelay: "80ms" }}>
            <span className="block font-arabic text-[clamp(4rem,11vw,7.6rem)] font-bold leading-[1.2] tracking-tight text-ink">
              لمحات
            </span>
            <span className="mt-4 flex items-center gap-4">
              <span className="h-px w-10 bg-saffron/70" />
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.52em] text-saffron">
                Lamahat
              </span>
            </span>
          </h1>

          <div
            className="animate-rise-in mt-8 max-w-[36rem]"
            style={{ animationDelay: "160ms" }}
          >
            <p className="font-display text-[clamp(0.98rem,1.5vw,1.18rem)] font-medium leading-[1.8] text-ink-soft">
              <span className="block">{t("titleLead")}</span>
              <span className="block">{t("titleMiddle")}</span>
            </p>
            <p className="mt-3 text-balance font-display text-[clamp(1.9rem,4vw,3.2rem)] font-normal leading-[1.4] text-saffron">
              {t("titleAccent")}
              <span className="text-turquoise">.</span>
            </p>
          </div>

          <p
            className="animate-rise-in mt-6 max-w-xl text-[0.98rem] leading-8 text-muted"
            style={{ animationDelay: "240ms" }}
          >
            {t("intro")}
          </p>

          <div
            className="animate-rise-in mt-9 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "320ms" }}
          >
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2.5 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-black transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_44px_-10px_var(--saffron)]"
            >
              {t("ctaAtlas")}
              <ArrowIcon size={17} className="arrow-slide dir-flip" />
            </Link>
            {latest ? (
              <Link
                href={`/blog/${latest.slug}`}
                className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:border-saffron hover:text-saffron"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-turquoise" />
                {featured ? t("ctaFeatured") : t("ctaLatest")}
              </Link>
            ) : null}
          </div>

          <dl
            className="animate-rise-in mt-12 flex flex-wrap gap-x-10 gap-y-4"
            style={{ animationDelay: "400ms" }}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1">
                <dt className="order-2 text-[0.68rem] uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </dt>
                <dd className="order-1 font-display text-3xl leading-none text-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Featured glimpse card */}
        {latest ? (
          <div className="animate-rise-in relative mx-auto w-full max-w-[420px] lg:col-span-5" style={{ animationDelay: "220ms" }}>
            {/* orbit rings */}
            <div
              className="animate-spin-slow pointer-events-none absolute -inset-8 rounded-full border border-dashed border-line-strong opacity-70 sm:-inset-12"
              aria-hidden="true"
            >
              <span className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-turquoise shadow-[0_0_16px_var(--turquoise)]" />
            </div>
            <div
              className="animate-spin-reverse pointer-events-none absolute -inset-2 rounded-full border border-dashed border-line opacity-80 sm:-inset-4"
              aria-hidden="true"
            >
              <span className="absolute bottom-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-rose shadow-[0_0_14px_var(--rose)]" />
            </div>

            <article
              className="glass relative overflow-hidden rounded-[2rem] p-6 shadow-[0_40px_120px_-50px_rgba(0,0,0,0.9)] sm:p-7"
              style={{ ["--orbit" as string]: `var(${latest.orbit.accentVar})` }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="eyebrow eyebrow-no-rule text-[0.62rem]">
                  {featured ? t("featureLabel") : t("latestLabel")}
                </span>
                <span className="font-mono text-[0.62rem] tracking-widest text-faint">
                  01 / {padIndex(total)}
                </span>
              </div>

              <div className="sigil-frame relative mx-auto my-5 aspect-square w-full max-w-[268px]">
                <Sigil seed={latest.slug} orbit={latest.orbit} count={12} />
              </div>

              <div className="flex items-center justify-between gap-3">
                <OrbitBadge orbit={latest.orbit} locale={locale} />
                <span className="inline-flex items-center gap-1.5 text-[0.7rem] text-muted">
                  <ClockIcon size={13} />
                  {tc("minRead", { minutes: formatNumber(latest.readingMinutes, locale) })}
                </span>
              </div>

              <h2 className="mt-4 font-display text-[1.55rem] font-medium leading-[1.3] text-ink">
                {latest.title}
              </h2>
              <p className="mt-3 line-clamp-3 text-sm leading-7 text-muted">{latest.summary}</p>

              <Link
                href={`/blog/${latest.slug}`}
                className="group mt-6 flex items-center justify-between border-t border-line pt-4 text-sm font-medium text-ink transition-colors hover:text-saffron"
              >
                <span>{tc("readGlimpse")}</span>
                <ArrowIcon size={16} className="arrow-slide dir-flip" />
              </Link>
            </article>

            {/* floating tag */}
            <div className="glass absolute -top-3 end-5 hidden items-center gap-2 rounded-full px-3.5 py-1.5 text-[0.64rem] text-ink-soft sm:inline-flex">
              <OrbitGlyph glyph="shamse" size={13} className="text-saffron" />
              {t("issueLabel")}
            </div>
          </div>
        ) : null}
      </div>

      {/* Scroll cue */}
      <div className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex">
        <div className="flex flex-col items-center gap-2 text-[0.62rem] uppercase tracking-[0.28em] text-faint">
          <span>{t("scroll")}</span>
          <span className="h-9 w-px bg-gradient-to-b from-saffron to-transparent" />
        </div>
      </div>
    </section>
  );
}
