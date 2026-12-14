import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { SparkIcon } from "@/components/ui/icons";
import LocaleSwitcher from "@/components/locale-switcher";

export default async function SiteHeader({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand-lockup" aria-label={t("siteName")}>
          <span className="brand-lockup__mark">
            <SparkIcon size={24} />
          </span>
          <span className="brand-lockup__copy">
            <span className="brand-lockup__name">{t("siteName")}</span>
            <span className="brand-lockup__tagline">{t("tagline")}</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label={t("navLabel")}>
          <Link href="/" className="site-nav__link">{t("navHome")}</Link>
          <Link href="/blog" className="site-nav__link">{t("navJournal")}</Link>
          <Link href="/support" className="site-nav__link site-nav__link--support">
            <span>{t("navSupport")}</span>
            <span className="site-nav__spark" aria-hidden="true">✳</span>
          </Link>
        </nav>

        <LocaleSwitcher locale={locale} label={t("localeLabel")} />
      </div>
    </header>
  );
}
