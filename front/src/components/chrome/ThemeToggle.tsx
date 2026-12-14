"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { MoonIcon, SunIcon } from "@/components/ui/icons";

type Theme = "dark" | "light";

/** Night (Observatory) ↔ light (Manuscript) toggle with persisted preference. */
export function ThemeToggle({ className = "" }: { className?: string }) {
  const t = useTranslations("common");
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    setTheme(current);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      window.localStorage.setItem("lamahat-theme", next);
    } catch {
      /* storage unavailable — theme still applies for this page view */
    }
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
      {mounted && theme === "light" ? <MoonIcon size={17} /> : <SunIcon size={17} />}
    </button>
  );
}
