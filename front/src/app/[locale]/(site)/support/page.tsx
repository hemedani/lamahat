import type { CSSProperties } from "react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { getDonationLinks } from "@/lib/actions";
import { APPS, type StoreName } from "@/content/apps";
import { AppCard, type AppCardCopy } from "@/components/apps/AppCard";
import { ZiwoundCard, type ZiwoundCopy } from "@/components/projects/ZiwoundCard";
import { Reveal } from "@/components/ui/Reveal";
import { BankCard } from "@/components/support/BankCard";
import { CopyField } from "@/components/support/CopyField";
import { HeroLamp } from "@/components/support/HeroLamp";
import { CornerFlourish, StarDivider } from "@/components/support/Ornament";
import { StarField } from "@/components/support/StarField";
import {
  ArrowDownOrnamentIcon,
  ArrowLongIcon,
  ArrowUpRightOrnamentIcon,
  CardStarIcon,
  HeartStarIcon,
  LampIcon,
  QuoteMarkIcon,
  SparkStarIcon,
  UserIcon,
} from "@/components/support/SupportIcons";

const ACCENTS = ["--saffron", "--turquoise", "--iris", "--rose"] as const;

/* Direct card-to-card / Sheba transfer while the ZarinPal gateway is pending. */
const BLUBANK_CARD = "6219861494490666";
const BLUBANK_SHEBA = "IR880560611828007802333001";
const CARD_GROUPS = ["6219", "8614", "9449", "0666"] as const;
const SHEBA_GROUPS = ["IR88", "0560", "6118", "2800", "7802", "3330", "01"] as const;

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const typedLocale = locale as Locale;
  setRequestLocale(typedLocale);

  const t = await getTranslations({ locale: typedLocale, namespace: "support" });
  const links = await getDonationLinks(typedLocale);
  /* The BluBank card-to-card panel is Persian-only. */
  const showCard = typedLocale === "fa";

  const storeNames: Record<StoreName, string> = {
    bazaar: t("storeBazaar"),
    myket: t("storeMyket"),
    github: t("storeGithub"),
  };
  const appCopy: AppCardCopy = {
    freeLabel: t("freeLabel"),
    comingSoon: t("comingSoon"),
    viewSource: t("viewSource"),
    storeNames,
    galleryLabel: t("galleryLabel"),
  };

  const ziwoundCopy: ZiwoundCopy = {
    tagline: t("ziwoundTagline"),
    live: t("ziwoundLive"),
    summary: t("ziwoundSummary"),
    features: [
      t("ziwoundFeature1"),
      t("ziwoundFeature2"),
      t("ziwoundFeature3"),
      t("ziwoundFeature4"),
    ],
    cta: t("ziwoundCta"),
    stack: t("ziwoundStack"),
    galleryLabel: t("ziwoundGallery"),
    shots: [t("ziwoundShot1"), t("ziwoundShot2"), t("ziwoundShot3")],
  };

  const reasons = [t("freeBody1"), t("freeBody2"), t("freeBody3")];

  return (
    <main id="main-content" className="support-page">
      {/* ── Hero · the lamp ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pb-14 pt-28 md:pb-20 md:pt-36">
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-90"
          style={{
            background:
              "radial-gradient(48% 55% at 78% 12%, color-mix(in srgb, var(--saffron) 18%, transparent), transparent 70%), radial-gradient(42% 48% at 10% 42%, color-mix(in srgb, var(--turquoise) 10%, transparent), transparent 70%)",
          }}
          aria-hidden="true"
        />
        <div className="hero-grid-mask pointer-events-none absolute inset-0 -z-10" aria-hidden="true" />
        <StarField
          count={70}
          seed={20261220}
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-60"
        />

        <div className="container-page">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
            <Reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[0.72rem] font-semibold text-ink-soft backdrop-blur">
                <LampIcon size={15} className="text-saffron" />
                {t("eyebrow")}
              </span>
              <h1 className="mt-7 text-balance font-display text-[clamp(2.5rem,6.4vw,5.2rem)] font-medium leading-[var(--lead-hero)] text-ink">
                {t("title")}
              </h1>
              <StarDivider className="mt-8 max-w-md" />
              <p className="mt-7 max-w-2xl text-[1.02rem] leading-[var(--lead-body)] text-muted md:text-[1.08rem]">
                {t("intro")}
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#donate"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-saffron px-6 py-3 text-sm font-semibold text-[color:var(--bg)] transition-all duration-300 hover:brightness-110 hover:shadow-[0_0_44px_-12px_var(--saffron)]"
                >
                  <HeartStarIcon size={16} />
                  {t("heroCtaDonate")}
                  <ArrowDownOrnamentIcon size={15} />
                </a>
                <a
                  href="#apps"
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line-strong px-6 py-3 text-sm font-medium text-ink transition-colors duration-300 hover:border-saffron hover:text-saffron"
                >
                  {t("heroCtaApps")}
                  <ArrowLongIcon size={15} className="arrow-slide dir-flip" />
                </a>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={120}>
              <HeroLamp />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── 01 · Giving (moved right under the hero) ────────────────────── */}
      <section
        id="donate"
        className="container-page scroll-mt-24 py-12 md:py-20"
        aria-labelledby="donate-heading"
      >
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <span className="eyebrow">01 · {t("donateEyebrow")}</span>
            <h2
              id="donate-heading"
              className="mt-4 text-balance font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[var(--lead-heading)] text-ink"
            >
              {t("donateHeading")}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-[var(--lead-body)] text-muted">{t("donateIntro")}</p>
          </div>
        </Reveal>

        {/* Direct transfer — BluBank card (Persian-only) while the gateway is pending */}
        {showCard ? (
          <Reveal className="mt-10" delay={40}>
            <div
              style={{ "--orbit": "var(--turquoise)" } as CSSProperties}
              className="relative overflow-hidden rounded-[2rem] border border-line bg-bg-elevated/70 p-7 md:p-10 lg:p-12"
            >
              <div
                className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full opacity-[0.14] blur-3xl"
                style={{ background: "var(--orbit)" }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-24 -start-20 h-64 w-64 rounded-full bg-saffron opacity-[0.09] blur-3xl"
                aria-hidden="true"
              />
              <CornerFlourish
                corner="start"
                className="pointer-events-none absolute start-4 top-7 h-16 w-16 text-saffron/40"
              />
              <CornerFlourish
                corner="end"
                bottom
                className="pointer-events-none absolute bottom-4 end-4 h-16 w-16 text-saffron/30"
              />

              <div className="relative">
                <div className="max-w-2xl">
                  <span className="chip-label inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[color:var(--orbit)]">
                    <CardStarIcon size={14} />
                    {t("cardKicker")}
                  </span>
                  <h3 className="mt-5 text-balance font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-medium leading-[var(--lead-subhead)] text-ink">
                    {t("cardTitle")}
                  </h3>
                  <p className="mt-4 text-[0.95rem] leading-[var(--lead-body)] text-muted">{t("cardBody")}</p>
                </div>

                <div className="mt-9 grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
                  <div className="lg:col-span-5">
                    <BankCard
                      bank={t("cardBank")}
                      caption={t("cardCaption")}
                      holder={t("cardHolder")}
                      groups={CARD_GROUPS}
                    />
                  </div>

                  <div className="flex flex-col gap-4 lg:col-span-7">
                    <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
                      <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-[color:var(--orbit)]">
                        <UserIcon size={14} />
                      </span>
                      <span className="text-[0.84rem] font-medium text-muted">{t("cardHolderLabel")}</span>
                      <span className="font-display text-[1rem] font-semibold leading-[var(--lead-subhead)] text-ink">
                        {t("cardHolder")}
                      </span>
                    </p>

                    <CopyField
                      label={t("cardNumberLabel")}
                      value={BLUBANK_CARD}
                      groups={CARD_GROUPS}
                      copyLabel={t("cardCopy")}
                      copiedLabel={t("cardCopied")}
                      icon="card"
                      emphasis="primary"
                    />
                    <CopyField
                      label={t("cardShebaLabel")}
                      value={BLUBANK_SHEBA}
                      groups={SHEBA_GROUPS}
                      copyLabel={t("cardCopy")}
                      copiedLabel={t("cardCopied")}
                      icon="bank"
                    />
                    <p className="text-[0.85rem] leading-[var(--lead-body)] text-faint">{t("cardHint")}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        ) : null}

        {/* Online gateway — ZarinPal lands here once approved */}
        <Reveal className={showCard ? "mt-5" : "mt-10"} delay={60}>
          <div
            style={{ "--orbit": "var(--rose)" } as CSSProperties}
            className="relative overflow-hidden rounded-[2rem] border border-line bg-bg-elevated/70 p-7 md:p-10 lg:p-12"
          >
            <div
              className="pointer-events-none absolute -end-24 -top-24 h-72 w-72 rounded-full opacity-[0.14] blur-3xl"
              style={{ background: "var(--orbit)" }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -start-20 h-64 w-64 rounded-full bg-saffron opacity-[0.09] blur-3xl"
              aria-hidden="true"
            />
            <CornerFlourish
              corner="start"
              className="pointer-events-none absolute start-4 top-7 h-16 w-16 text-saffron/40"
            />
            <CornerFlourish
              corner="end"
              bottom
              className="pointer-events-none absolute bottom-4 end-4 h-16 w-16 text-saffron/30"
            />

            <div className="relative flex flex-col items-start gap-9 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <span className="chip-label inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[color:var(--orbit)]">
                  <CardStarIcon size={14} />
                  {t("donatePrimaryKicker")}
                </span>
                <h3 className="mt-5 text-balance font-display text-[clamp(1.6rem,2.8vw,2.2rem)] font-medium leading-[var(--lead-subhead)] text-ink">
                  {t("donatePrimaryTitle")}
                </h3>
                <p className="mt-4 text-[0.95rem] leading-[var(--lead-body)] text-muted">{t("donatePrimaryBody")}</p>
              </div>
              <div className="flex flex-col items-start gap-3">
                <span
                  aria-disabled="true"
                  title={t("donateSoon")}
                  className="inline-flex items-center gap-2.5 rounded-full border border-dashed border-line-strong bg-surface px-6 py-3.5 text-sm font-semibold text-faint"
                >
                  <HeartStarIcon size={16} />
                  {t("donatePrimaryCta")}
                  <span className="chip-label rounded-full bg-saffron/15 px-2.5 py-1 text-saffron">
                    {t("comingSoon")}
                  </span>
                </span>
                <p className="max-w-[16rem] text-[0.8rem] leading-[var(--lead-body)] text-faint">
                  {t("donateSoon")}
                </p>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Other contribution links */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {links.map((link, index) => {
            const accent = ACCENTS[index % ACCENTS.length];
            return (
              <Reveal key={link.key} delay={index * 80} className="h-full">
                <article
                  style={{ "--orbit": `var(${accent})` } as CSSProperties}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.7rem] border border-line bg-bg-elevated/70 p-7 transition-all duration-500 hover:-translate-y-1 hover:border-[color:color-mix(in_srgb,var(--orbit)_45%,var(--line))] hover:shadow-[var(--shadow-card)] md:p-8"
                >
                  <div
                    className="pointer-events-none absolute -end-16 -top-16 h-44 w-44 rounded-full opacity-15 blur-3xl transition-opacity duration-500 group-hover:opacity-35"
                    style={{ background: "var(--orbit)" }}
                    aria-hidden="true"
                  />
                  <div className="relative flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-[color:var(--orbit)]">
                      <SparkStarIcon size={13} />
                      {link.provider ?? "support"}
                    </span>
                    <span className="font-mono text-[0.64rem] tracking-[0.2em] text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="relative mt-7 text-balance font-display text-[1.5rem] font-medium leading-[var(--lead-subhead)] text-ink">
                    {link.title}
                  </h3>
                  <p className="relative mt-3 flex-1 text-[0.95rem] leading-[var(--lead-body)] text-muted">
                    {link.description}
                  </p>

                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative mt-7 inline-flex w-fit items-center gap-2.5 rounded-full bg-[color:var(--orbit)] px-5 py-3 text-sm font-semibold text-[color:var(--bg)] transition-all hover:brightness-110"
                  >
                    {link.ctaLabel || t("ctaFallback")}
                    <ArrowUpRightOrnamentIcon size={16} className="support-arrow" />
                  </a>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── 02 · The apps ───────────────────────────────────────────────── */}
      <section
        id="apps"
        className="container-page scroll-mt-24 py-14 md:py-20"
        aria-labelledby="apps-heading"
      >
        <Reveal className="max-w-2xl">
          <span className="eyebrow">02 · {t("appsEyebrow")}</span>
          <h2
            id="apps-heading"
            className="mt-4 text-balance font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[var(--lead-heading)] text-ink"
          >
            {t("appsHeading")}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-[var(--lead-body)] text-muted">{t("appsIntro")}</p>
        </Reveal>

        <div className="mt-10 flex flex-col gap-7">
          {APPS.map((app, index) => (
            <Reveal key={app.id} delay={index * 90}>
              <AppCard app={app} locale={typedLocale} copy={appCopy} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── 03 · Ziwound ────────────────────────────────────────────────── */}
      <section
        id="ziwound"
        className="container-page scroll-mt-24 py-14 md:py-20"
        aria-labelledby="ziwound-heading"
      >
        <Reveal className="max-w-2xl">
          <span className="eyebrow">03 · {t("ziwoundEyebrow")}</span>
          <h2
            id="ziwound-heading"
            className="mt-4 text-balance font-display text-[clamp(2rem,4vw,3.2rem)] font-medium leading-[var(--lead-heading)] text-ink"
          >
            {t("ziwoundHeading")}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-[var(--lead-body)] text-muted">{t("ziwoundIntro")}</p>
        </Reveal>

        <Reveal className="mt-10" delay={90}>
          <ZiwoundCard copy={ziwoundCopy} />
        </Reveal>
      </section>

      {/* ── 04 · Why free ───────────────────────────────────────────────── */}
      <section className="container-page py-14 md:py-20" aria-labelledby="free-heading">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <span className="eyebrow">04 · {t("freeEyebrow")}</span>
            <h2
              id="free-heading"
              className="mt-4 text-balance font-display text-[clamp(2rem,3.8vw,3.1rem)] font-medium leading-[var(--lead-heading)] text-ink"
            >
              {t("freeHeading")}
            </h2>

            <figure className="relative mt-8 overflow-hidden rounded-[1.7rem] border border-line bg-bg-elevated/60 p-7 md:p-8">
              <div
                className="pointer-events-none absolute -end-16 -top-16 h-48 w-48 rounded-full bg-saffron opacity-[0.12] blur-3xl"
                aria-hidden="true"
              />
              <CornerFlourish
                corner="end"
                bottom
                className="pointer-events-none absolute bottom-3 end-3 h-12 w-12 text-saffron/35"
              />
              <QuoteMarkIcon size={34} className="relative text-saffron" />
              <blockquote className="relative mt-4 font-display text-[clamp(1.25rem,2vw,1.6rem)] font-medium leading-[var(--lead-quote)] text-ink">
                {t("freeQuote")}
              </blockquote>
            </figure>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={90}>
            <ol className="relative space-y-7 border-s border-line ps-7 md:ps-8">
              {reasons.map((body, index) => (
                <li key={index} className="relative">
                  <span
                    className="absolute -start-[34px] top-[calc(var(--lead-body)*0.5em_-_3px)] h-1.5 w-1.5 rounded-full bg-saffron shadow-[0_0_10px_var(--saffron)] md:-start-[38px]"
                    aria-hidden="true"
                  />
                  <p className="text-base leading-[var(--lead-body)] text-ink-soft">{body}</p>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* ── Closing note ────────────────────────────────────────────────── */}
      <section className="container-page pb-20 pt-4 md:pb-28">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-bg-elevated/60 px-7 py-10 md:px-12 md:py-14">
            <div
              className="pointer-events-none absolute inset-0 opacity-80"
              style={{
                background:
                  "radial-gradient(60% 120% at 100% 0%, color-mix(in srgb, var(--saffron) 16%, transparent), transparent 60%), radial-gradient(50% 100% at 0% 100%, color-mix(in srgb, var(--turquoise) 12%, transparent), transparent 60%)",
              }}
              aria-hidden="true"
            />
            <StarField
              count={36}
              seed={1410}
              className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-line bg-surface text-saffron">
                  <LampIcon size={22} />
                </span>
                <p className="mt-5 text-balance font-display text-[clamp(1.3rem,2.4vw,1.9rem)] font-medium leading-[var(--lead-note)] text-ink">
                  {t("footnote")}
                </p>
              </div>
              <Link
                href="/"
                className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-full border border-line-strong bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-saffron hover:text-saffron"
              >
                {t("backHome")}
                <ArrowLongIcon size={16} className="arrow-slide dir-flip" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
