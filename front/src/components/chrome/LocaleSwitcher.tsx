"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { LOCALE_LABELS } from "@/lib/format";

/** Three-way locale switch that preserves the current pathname. */
export function LocaleSwitcher({
  className = "",
  size = "sm",
}: {
  className?: string;
  size?: "sm" | "lg";
}) {
  const t = useTranslations("common");
  const locale = useLocale() as Locale;
  const pathname = usePathname();

  return (
    <nav
      aria-label={t("language")}
      className={`inline-flex items-center rounded-full border border-line bg-surface p-0.5 ${className}`}
    >
      {routing.locales.map((item) => {
        const active = item === locale;
        return (
          <Link
            key={item}
            href={pathname}
            locale={item}
            aria-current={active ? "true" : undefined}
            className={`rounded-full font-medium transition-colors duration-300 ${
              size === "lg" ? "px-3.5 py-1.5 text-xs" : "px-2.5 py-1 text-[0.66rem]"
            } ${
              active
                ? "bg-surface-strong text-ink"
                : "text-muted hover:text-ink"
            }`}
          >
            {LOCALE_LABELS[item].short}
          </Link>
        );
      })}
    </nav>
  );
}
