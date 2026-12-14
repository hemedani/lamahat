"use client";

import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const localeChoices: Array<{ locale: Locale; label: string }> = [
  { locale: "en", label: "EN" },
  { locale: "fa", label: "فا" },
  { locale: "ar", label: "ع" },
];

export default function LocaleSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();

  return (
    <nav className="locale-switcher" aria-label={label} dir="ltr">
      {localeChoices.map((choice) => (
        <Link
          key={choice.locale}
          href={pathname}
          locale={choice.locale}
          lang={choice.locale}
          aria-current={locale === choice.locale ? "page" : undefined}
          className={`locale-switcher__link${locale === choice.locale ? " is-active" : ""}`}
        >
          {choice.label}
        </Link>
      ))}
    </nav>
  );
}
