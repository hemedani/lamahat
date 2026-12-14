import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getDonationLinks } from "@/lib/actions";
import { BrandMark, OrbitGlyph } from "@/components/blog/OrbitGlyph";
import { Reveal } from "@/components/ui/Reveal";
import { ArrowIcon, ArrowUpRightIcon, HeartIcon, SparkIcon } from "@/components/ui/icons";

const ACCENTS = ["--saffron", "--turquoise", "--iris", "--rose"] as const;

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const t = await getTranslations({ locale: typedLocale, namespace: "support" });
  const th = await getTranslations({ locale: typedLocale, namespace: "home" });
  const links = await getDonationLinks(typedLocale);

  const pillars = [
    { title: t("transparency1Title"), body: t("transparency1Body") },
    { title: t("transparency2Title"), body: t("transparency2Body") },
    { title: t("transparency3Title"), body: t("transparency3Body") },
  ];

  return (
    <main id="main-content">
      {/* Hero */}
      <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-40">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-80"
          style={{
            background:
              "radial-gradient(50% 60% at 80% 10%, color-mix(in srgb, var(--saffron) 16%, transparent), transparent 70%), radial-gradient(45% 50% at 10% 40%, color-mix(in srgb, var(--turquoise) 10%, transparent), transparent 70%)",
          }}
          aria-hidden="true"
        />
        <BrandMark
          size={520}
          className="animate-spin-slow pointer-events-none absolute -end-40 top-10 -z-10 text-saffron opacity-[0.06]"
        />

        <div className="container-page">
          <Reveal className="max-w-3xl">
            <span className="eyebrow">{t("eyebrow")}</span>
            <h1 className="mt-5 text-balance font-display text-[clamp(3rem,7vw,5.8rem)] font-medium leading-[1.02] text-ink">
              {t("title")}
            </h1>
            <p className="mt-7 max-w-2xl text-[1.02rem] leading-9 text-muted md:text-[1.1rem]">
              {t("intro")}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Philosophy */}
      <section className="container-page py-10 md:py-16" aria-labelledby="philosophy-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">01</span>
            <h2
              id="philosophy-heading"
              className="mt-4 text-balance font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[1.14] text-ink"
            >
              {t("philosophyHeading")}
            </h2>
            <blockquote className="mt-8 border-s-2 border-saffron ps-5 font-display text-[clamp(1.4rem,2.4vw,1.9rem)] italic leading-[1.55] text-ink">
              “{t("philosophyQuote")}”
            </blockquote>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={90}>
            <div className="space-y-6 text-[1rem] leading-9 text-ink-soft">
              <p>{t("philosophyBody1")}</p>
              <p>{t("philosophyBody2")}</p>
              <p>{t("philosophyBody3")}</p>
            </div>
            <div className="mt-8 flex items-center gap-3 text-xs text-muted">
              <span className="h-px w-8 bg-saffron" />
              {th("supportEyebrow")} · {th("issueLabel")}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Contribution links */}
      <section className="container-page py-14 md:py-20" aria-labelledby="contribution-heading">
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">02</span>
            <h2
              id="contribution-heading"
              className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.12] text-ink"
            >
              {t("contributionHeading")}
            </h2>
            <p className="mt-4 max-w-xl text-[0.95rem] leading-8 text-muted">{t("contributionBody")}</p>
          </div>
          <HeartIcon size={44} className="hidden text-rose/70 md:block" />
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {links.map((link, index) => {
            const accent = ACCENTS[index % ACCENTS.length];
            return (
              <Reveal key={link.key} delay={index * 80} className="h-full">
                <article
                  style={{ "--orbit": `var(${accent})` } as CSSProperties}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-line bg-bg-elevated/70 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[color:color-mix(in_srgb,var(--orbit)_45%,var(--line))] hover:shadow-[var(--shadow-card)] md:p-8"
                >
                  <div
                    className="pointer-events-none absolute -end-16 -top-16 h-44 w-44 rounded-full opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
                    style={{ background: "var(--orbit)" }}
                    aria-hidden="true"
                  />
                  <div className="relative flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-[color:var(--orbit)]">
                      <OrbitGlyph glyph="shamse" size={12} />
                      {link.provider ?? "support"}
                    </span>
                    <span className="font-mono text-[0.64rem] tracking-[0.2em] text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-7 text-balance font-display text-[1.6rem] font-medium leading-snug text-ink">
                    {link.title}
                  </h3>
                  <p className="relative mt-3 flex-1 text-[0.9rem] leading-8 text-muted">
                    {link.description}
                  </p>

                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mt-7 inline-flex w-fit items-center gap-2.5 rounded-full bg-[color:var(--orbit)] px-5 py-3 text-sm font-semibold text-black transition-all hover:brightness-110"
                  >
                    {link.ctaLabel || t("ctaFallback")}
                    <ArrowUpRightIcon size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Transparency */}
      <section className="container-page py-14 md:py-20" aria-labelledby="transparency-heading">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">03</span>
          <h2
            id="transparency-heading"
            className="mt-4 font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[1.12] text-ink"
          >
            {t("transparencyHeading")}
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <Reveal key={pillar.title} delay={index * 80} className="h-full">
              <div className="flex h-full flex-col rounded-[1.4rem] border border-line bg-surface p-6 md:p-7">
                <div className="flex items-center justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-line text-saffron">
                    <SparkIcon size={17} />
                  </span>
                  <span className="font-mono text-[0.64rem] tracking-[0.2em] text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-7 font-display text-[1.3rem] font-medium leading-snug text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-[0.88rem] leading-8 text-muted">{pillar.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12" delay={120}>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[1.6rem] border border-line bg-bg-elevated/60 p-7 sm:flex-row sm:items-center md:p-8">
            <p className="max-w-xl font-display text-lg italic leading-relaxed text-ink-soft md:text-xl">
              {t("footnote")}
            </p>
            <Link
              href="/"
              className="group inline-flex w-fit items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-saffron hover:text-saffron"
            >
              {t("backHome")}
              <ArrowIcon size={15} className="arrow-slide dir-flip" />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
