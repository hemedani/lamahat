"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { MoonIcon, SunIcon } from "@/components/ui/icons";
import { THEME_COOKIE, THEME_COOKIE_MAX_AGE, type Theme } from "@/lib/theme";

/**
 * Night (Observatory) ↔ light (Manuscript) toggle.
 *
 * The theme is seeded from the server (`<html data-theme>` is rendered from the
 * cookie), so there is no hydration flicker. Toggling updates the DOM at once
 * and writes the cookie, which the next server render reads.
 */
export function ThemeToggle({
  initialTheme = "dark",
  className = "",
}: {
  initialTheme?: Theme;
  className?: string;
}) {
  const t = useTranslations("common");
  const [theme, setTheme] = useState<Theme>(initialTheme);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    // Cookie (not localStorage) so the server can render the right theme on the
    // very first paint of the next request.
    document.cookie = `${THEME_COOKIE}=${next}; path=/; max-age=${THEME_COOKIE_MAX_AGE}; SameSite=Lax`;
  };

  const label = theme === "dark" ? t("themeToLight") : t("themeToDark");

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft transition-all duration-300 hover:border-line-strong hover:text-ink ${className}`}
    >
      {theme === "light" ? <MoonIcon size={17} /> : <SunIcon size={17} />}
    </button>
  );
}
