import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { getDonationLinks } from "@/lib/actions";

/**
 * /support — dedicated multilingual donation hub.
 * Two required sections: "Open Source Philosophy" and "Contribution Links".
 * Contribution links come from the backend via a Server Action (AppApi),
 * never fetched from a client component.
 */
export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale: locale as Locale, namespace: "support" });
  const links = await getDonationLinks(locale as Locale);

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="text-4xl font-bold">{t("title")}</h1>

      {/* Section 1 — Open Source Philosophy */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">{t("philosophyHeading")}</h2>
        <p className="mt-3 leading-relaxed opacity-90">{t("philosophyBody")}</p>
      </section>

      {/* Section 2 — Contribution Links */}
      <section className="mt-10">
        <h2 className="text-2xl font-semibold">{t("contributionHeading")}</h2>
        <p className="mt-3 opacity-80">{t("contributionBody")}</p>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.key} className="rounded border p-4">
              <div className="font-medium">{link.title[locale] ?? link.title.en}</div>
              <p className="mt-1 text-sm opacity-75">
                {link.description[locale] ?? link.description.en}
              </p>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block rounded bg-black px-4 py-2 text-white dark:bg-white dark:text-black"
              >
                {link.ctaLabel[locale] ?? t("cta")}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
