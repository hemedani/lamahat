"use client";

import { useState, useTransition, type ReactNode } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { LocaleSwitcher } from "@/components/chrome/LocaleSwitcher";
import { ThemeToggle } from "@/components/chrome/ThemeToggle";
import { Badge } from "@/components/ui/admin";
import {
  CloseIcon,
  DashboardIcon,
  DonateIcon,
  FolderIcon,
  LogOutIcon,
  MenuIcon,
  PenIcon,
  SparkIcon,
  TagIcon,
  UsersIcon,
} from "@/components/ui/icons";
import { logout } from "@/lib/admin/actions/auth";
import type { Theme } from "@/lib/theme";
import type { SessionUser } from "@/lib/admin/roles";

interface NavItem {
  href: string;
  key: "dashboard" | "posts" | "categories" | "tags" | "donations" | "hero" | "users";
  icon: ReactNode;
}

export interface AdminShellProps {
  children: ReactNode;
  user: SessionUser;
  features: { hero: boolean; users: boolean };
  theme?: Theme;
}

export function AdminShell({ children, user, features, theme = "dark" }: AdminShellProps) {
  const t = useTranslations("admin.nav");
  const tCommon = useTranslations("admin.common");
  const tRoles = useTranslations("admin.roles");
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const isAdminUser = user.role === "admin";
  const items: NavItem[] = [
    { href: "/admin", key: "dashboard", icon: <DashboardIcon size={18} /> },
    { href: "/admin/posts", key: "posts", icon: <PenIcon size={18} /> },
    { href: "/admin/categories", key: "categories", icon: <FolderIcon size={18} /> },
    { href: "/admin/tags", key: "tags", icon: <TagIcon size={18} /> },
    ...(isAdminUser
      ? [{ href: "/admin/donations", key: "donations" as const, icon: <DonateIcon size={18} /> }]
      : []),
    ...(isAdminUser && features.hero
      ? [{ href: "/admin/hero", key: "hero" as const, icon: <SparkIcon size={18} /> }]
      : []),
    ...(isAdminUser && features.users
      ? [{ href: "/admin/users", key: "users" as const, icon: <UsersIcon size={18} /> }]
      : []),
  ];

  const name = user.displayName || user.email || "";
  const roleLabel = tRoles(user.role ?? "user");
  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);

  const signOut = () => {
    startTransition(async () => {
      await logout();
      router.replace("/admin/login");
      router.refresh();
    });
  };

  const nav = (onNavigate?: () => void) => (
    <nav className="flex flex-col gap-1 p-3" aria-label={t("menu")}>
      {items.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
              active
                ? "bg-surface-strong text-ink"
                : "text-muted hover:bg-surface hover:text-ink"
            }`}
          >
            <span className={active ? "text-saffron" : "text-faint"}>{item.icon}</span>
            {t(item.key)}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar hidden lg:flex lg:flex-col">
        <div className="flex h-[72px] items-center border-b border-line px-5">
          <Link href="/admin" className="flex items-baseline gap-2">
            <span className="font-arabic text-2xl font-bold leading-none text-ink">لمحات</span>
            <span className="text-[0.58rem] font-semibold uppercase tracking-[0.28em] text-muted">
              admin
            </span>
          </Link>
        </div>
        {nav()}
        <div className="mt-auto border-t border-line p-3">
          <p className="truncate px-3 text-xs text-muted">{name}</p>
          <div className="mt-2 flex items-center justify-between gap-2 px-3">
            <Badge variant={user.role === "admin" ? "warning" : "neutral"}>{roleLabel}</Badge>
            <Link
              href="/"
              className="text-[0.68rem] font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
            >
              {tCommon("backToSite")}
            </Link>
          </div>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between gap-3 border-b border-line bg-bg/90 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t("menu")}
              aria-expanded={open}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line text-ink-soft transition-colors hover:border-line-strong hover:text-ink lg:hidden"
            >
              <MenuIcon size={18} />
            </button>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-ink">{name}</p>
              <p className="truncate text-[0.68rem] text-muted">{roleLabel}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LocaleSwitcher className="hidden sm:inline-flex" />
            <ThemeToggle initialTheme={theme} />
            <button
              type="button"
              onClick={signOut}
              disabled={pending}
              className="inline-flex h-9 items-center gap-2 rounded-full border border-line px-3 text-xs font-medium text-ink-soft transition-colors hover:border-line-strong hover:text-ink disabled:opacity-50"
            >
              <LogOutIcon size={16} />
              <span className="hidden sm:inline">{tCommon("signOut")}</span>
            </button>
          </div>
        </header>

        <main id="main-content" className="admin-main flex-1 p-5 sm:p-8">
          {children}
        </main>
      </div>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label={t("closeMenu")}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 start-0 flex w-72 max-w-[85vw] flex-col border-e border-line bg-bg-elevated shadow-[var(--shadow-card)]">
            <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
              <span className="font-arabic text-2xl font-bold leading-none text-ink">لمحات</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("closeMenu")}
                className="grid h-8 w-8 place-items-center rounded-full border border-line text-ink-soft"
              >
                <CloseIcon size={16} />
              </button>
            </div>
            {nav(() => setOpen(false))}
            <div className="mt-auto border-t border-line p-4">
              <LocaleSwitcher size="lg" />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
