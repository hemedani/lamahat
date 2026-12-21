import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { BrandMark } from "@/components/blog/OrbitGlyph";
import { BrandLink } from "./BrandLink";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { LOCALE_LABELS } from "@/lib/format";

const ELSEWHERE = [
  { href: "https://github.com/hemedani", label: "GitHub" },
  { href: "https://github.com/MiaadTeam/lesan", label: "Lesan" },
  { href: "https://github.com/hemedani/pejvak", label: "Pejvak" },
] as const;

export async function Footer({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "footer" });
  const tn = await getTranslations({ locale, namespace: "nav" });
  const tc = await getTranslations({ locale, namespace: "common" });
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t border-line">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <BrandLink className="group inline-flex cursor-pointer items-center gap-3">
              <span className="text-saffron transition-transform duration-700 group-hover:rotate-45">
                <BrandMark size={38} />
              </span>
              <span className="flex items-baseline gap-3">
                <span className="font-arabic text-3xl font-bold leading-none text-ink">لمحات</span>
                <span className="text-[0.62rem] font-semibold uppercase tracking-[0.34em] text-muted">
                  Lamahat
                </span>
              </span>
            </BrandLink>
            <p className="mt-5 max-w-sm text-sm leading-7 text-muted">{t("tagline")}</p>
          </div>

          {/* Explore */}
          <div className="md:col-span-2">
            <h2 className="eyebrow eyebrow-no-rule">{t("exploreHeading")}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li>
                <Link href="/" locale={locale} className="link-underline text-ink-soft hover:text-ink">
                  {tn("home")}
                </Link>
              </li>
              <li>
                <Link href="/blog" locale={locale} className="link-underline text-ink-soft hover:text-ink">
                  {tn("atlas")}
                </Link>
              </li>
              <li>
                <Link href="/support" locale={locale} className="link-underline text-ink-soft hover:text-ink">
                  {tn("support")}
                </Link>
              </li>
            </ul>
          </div>

          {/* Elsewhere */}
          <div className="md:col-span-2">
            <h2 className="eyebrow eyebrow-no-rule">{t("elsewhereHeading")}</h2>
            <ul className="mt-5 space-y-3 text-sm">
              {ELSEWHERE.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-ink-soft transition-colors hover:text-ink"
                  >
                    <span className="link-underline">{item.label}</span>
                    <ArrowUpRightIcon size={13} className="text-faint transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Colophon */}
          <div className="md:col-span-3">
            <h2 className="eyebrow eyebrow-no-rule">{t("colophonHeading")}</h2>
            <p className="mt-5 text-[0.8rem] leading-6 text-muted">{t("colophon")}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 text-[0.72rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{t("rights", { year })}</p>
          <div className="flex items-center gap-3">
            <span className="text-faint">{t("localeNote")}</span>
            <div className="flex items-center gap-1">
              {routing.locales.map((item) => (
                <Link
                  key={item}
                  href="/"
                  locale={item}
                  aria-current={item === locale ? "true" : undefined}
                  className={`rounded-full px-2.5 py-1 transition-colors ${
                    item === locale ? "bg-surface-strong text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {LOCALE_LABELS[item].native}
                </Link>
              ))}
            </div>
          </div>
        </div>
        <p className="sr-only">{tc("siteName")}</p>
      </div>
    </footer>
  );
}
