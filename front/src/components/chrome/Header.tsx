"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { BrandMark } from "@/components/blog/OrbitGlyph";
import { BrandLink } from "./BrandLink";
import { CloseIcon, MenuIcon } from "@/components/ui/icons";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";
import type { Theme } from "@/lib/theme";

interface NavItem {
  href: "/" | "/blog" | "/support";
  key: "home" | "atlas" | "support";
  index: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { href: "/", key: "home", index: "01" },
  { href: "/blog", key: "atlas", index: "02" },
  { href: "/support", key: "support", index: "03" },
];

function isActive(pathname: string, href: NavItem["href"]): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header({ theme = "dark" }: { theme?: Theme }) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setOpen(false));
    return () => cancelAnimationFrame(frame);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome || open;

  return (
    <header className="site-header fixed inset-x-0 top-0 z-50 border-b border-transparent" data-solid={solid ? "true" : "false"}>
      <div className="container-page flex h-[72px] items-center justify-between gap-4">
        {/* Brand */}
        <BrandLink className="group flex cursor-pointer items-center gap-3" ariaLabel="Lamahat — home">
          <span className="text-saffron transition-transform duration-700 group-hover:rotate-45">
            <BrandMark size={34} />
          </span>
          <span className="flex items-baseline gap-2.5">
            <span className="font-arabic text-[1.65rem] font-bold leading-none text-ink">لمحات</span>
            <span className="hidden text-[0.58rem] font-semibold uppercase tracking-[0.32em] text-muted sm:inline">
              Lamahat
            </span>
          </span>
        </BrandLink>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 md:flex" aria-label={t("menu")}>
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-full px-4 py-2 text-[0.82rem] font-medium transition-colors duration-300 ${
                  active ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {t(item.key)}
                {active ? (
                  <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-saffron shadow-[0_0_10px_var(--saffron)]" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Controls */}
        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className={`hidden rounded-full border px-4 py-2 text-[0.78rem] font-medium transition-colors duration-300 sm:inline-flex ${
              pathname.startsWith("/admin")
                ? "border-saffron text-saffron"
                : "border-line text-muted hover:border-line-strong hover:text-ink"
            }`}
          >
            {t("admin")}
          </Link>
          <LocaleSwitcher className="hidden md:inline-flex" />
          <ThemeToggle initialTheme={theme} />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t("close") : t("openMenu")}
            className="grid h-9 w-9 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-line-strong hover:text-ink md:hidden"
          >
            {open ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      {open ? (
        <div
          id="mobile-nav"
          className="animate-fade-in fixed inset-x-0 bottom-0 top-[72px] z-40 overflow-y-auto border-t border-line bg-bg/95 backdrop-blur-xl md:hidden"
        >
          <div className="container-page flex min-h-full flex-col justify-between gap-10 py-10">
            <nav className="flex flex-col" aria-label={t("menu")}>
              {NAV_ITEMS.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="group flex items-baseline gap-4 border-b border-line py-5"
                  >
                    <span className="font-mono text-[0.65rem] tracking-widest text-faint">{item.index}</span>
                    <span
                      className={`font-display text-3xl transition-colors ${
                        active ? "text-saffron" : "text-ink group-hover:text-saffron"
                      }`}
                    >
                      {t(item.key)}
                    </span>
                  </Link>
                );
              })}
            </nav>
            <div className="flex flex-col gap-5">
              <Link
                href="/admin"
                onClick={() => setOpen(false)}
                className="inline-flex w-fit rounded-full border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-saffron hover:text-saffron"
              >
                {t("admin")}
              </Link>
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs text-muted">{t("menu")}</span>
                <LocaleSwitcher size="lg" />
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
