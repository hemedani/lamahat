import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { ArrowUpRightIcon, SparkIcon } from "@/components/ui/icons";

export default async function SiteFooter({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "common" });

  return (
    <footer className="site-footer">
      <div className="site-footer__main">
        <div className="site-footer__identity">
          <span className="site-footer__mark" aria-hidden="true"><SparkIcon size={22} /></span>
          <div>
            <p className="site-footer__eyebrow">{t("fullName")}</p>
            <p className="site-footer__role">{t("role")}</p>
          </div>
        </div>
        <div className="site-footer__invitation">
          <h2>{t("footerHeading")}</h2>
          <p>{t("footerBody")}</p>
          <Link href="/support" className="footer-cta">
            <span>{t("footerCta")}</span>
            <ArrowUpRightIcon size={18} />
          </Link>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>{t("footerNote")}</span>
        <a
          href="https://github.com/hemedani/lamahat"
          target="_blank"
          rel="noopener noreferrer"
          className="site-footer__github"
        >
          <span>{t("githubLabel")}</span>
          <ArrowUpRightIcon size={15} />
        </a>
      </div>
    </footer>
  );
}
