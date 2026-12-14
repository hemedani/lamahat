import type { Metadata } from "next";
import { ArrowUpRightIcon, ExternalLinkIcon, SparkIcon } from "@/components/ui/icons";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { getDonationLinks } from "@/lib/actions";
import { localize } from "@/lib/content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const t = await getTranslations({ locale: locale as Locale, namespace: "support" });
  return { title: t("title"), description: t("intro") };
}

function safeExternalUrl(value: string): string | undefined {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:" ? url.toString() : undefined;
  } catch {
    return undefined;
  }
}

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  const activeLocale = locale as Locale;
  setRequestLocale(activeLocale);

  const [t, linksResult] = await Promise.all([
    getTranslations({ locale: activeLocale, namespace: "support" }),
    getDonationLinks(),
  ]);
  const links = linksResult.success ? linksResult.body : [];
  const validLinks = links.filter((link) => safeExternalUrl(link.url) !== undefined);
  const freedoms = [t("freedomUse"), t("freedomStudy"), t("freedomShare"), t("freedomImprove")];

  return (
    <main id="main-content" className="support-page page-width">
      <section className="support-hero" aria-labelledby="support-title">
        <div className="support-hero__copy">
          <p className="eyebrow eyebrow--light"><span className="eyebrow__dot" />{t("eyebrow")}</p>
          <h1 id="support-title">{t("title")}</h1>
          <p>{t("intro")}</p>
        </div>
        <div className="support-hero__stamp" aria-hidden="true">
          <span className="support-hero__stamp-orbit" />
          <span className="support-hero__stamp-star"><SparkIcon size={38} /></span>
          <span className="support-hero__stamp-label">OPEN<br />BY DESIGN</span>
          <span className="support-hero__stamp-index">03</span>
        </div>
      </section>

      <section className="support-philosophy" aria-labelledby="philosophy-title">
        <div className="support-philosophy__label">
          <span className="section-number">01</span>
          <span>{t("principleLabel")}</span>
        </div>
        <div className="support-philosophy__copy">
          <h2 id="philosophy-title">{t("philosophyHeading")}</h2>
          <p>{t("philosophyBody")}</p>
        </div>
        <div className="freedom-card" aria-label={t("principleLabel")}>
          {freedoms.map((freedom, index) => (
            <div className="freedom-card__item" key={freedom}>
              <span>0{index + 1}</span>
              <strong>{freedom}</strong>
            </div>
          ))}
          <span className="freedom-card__seal" aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="contribution-section" aria-labelledby="contribution-title">
        <div className="contribution-section__heading">
          <div>
            <p className="eyebrow"><span className="eyebrow__dot" />02 / {t("eyebrow")}</p>
            <h2 id="contribution-title">{t("contributionHeading")}</h2>
          </div>
          <p>{t("contributionBody")}</p>
        </div>

        {links.length > 0 ? (
          <div className="contribution-grid">
            {links.map((link, index) => {
              const href = safeExternalUrl(link.url);
              if (!href) return null;
              const title = localize(link.title, activeLocale) || link.key;
              const description = localize(link.description, activeLocale);
              const cta = localize(link.ctaLabel, activeLocale) || t("cta");

              return (
                <article className="contribution-card" key={link.key}>
                  <div className="contribution-card__top">
                    <span className="contribution-card__index">0{index + 1}</span>
                    {link.provider ? <span className="contribution-card__provider">{link.provider}</span> : null}
                  </div>
                  <h3>{title}</h3>
                  {description ? <p>{description}</p> : null}
                  <a href={href} target="_blank" rel="noopener noreferrer" className="contribution-card__link">
                    <span>{cta}</span>
                    <ExternalLinkIcon size={17} />
                  </a>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="contribution-empty">
            <div className="contribution-empty__mark" aria-hidden="true">↗</div>
            <div>
              <h3>{t("noLinksTitle")}</h3>
              <p>{t("noLinksBody")}</p>
              <a
                href="https://github.com/hemedani/lamahat"
                target="_blank"
                rel="noopener noreferrer"
                className="text-link"
              >
                <span>{t("githubCta")}</span>
                <ArrowUpRightIcon size={17} />
              </a>
            </div>
          </div>
        )}
      </section>

      <div className="support-return">
        <Link href="/" className="text-link">
          <span aria-hidden="true">←</span>
          <span>{t("backHome")}</span>
        </Link>
      </div>
    </main>
  );
}
