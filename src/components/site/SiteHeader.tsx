"use client";

import { LogOut, Menu, ShieldCheck, User as UserIcon, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LangSwitcher } from "@/components/site/LangSwitcher";
import { displayNameOf, useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import type { DictKey } from "@/lib/i18n-site/dict";
import { localePath, stripLocale } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

const NAV: { path: string; key: DictKey }[] = [
  { path: "/", key: "nav.home" },
  { path: "/news", key: "nav.news" },
  { path: "/drivers", key: "nav.drivers" },
  { path: "/standings", key: "nav.standings" },
  { path: "/calendar", key: "nav.calendar" },
  { path: "/live", key: "nav.live" },
  { path: "/teams", key: "nav.teams" },
  { path: "/history", key: "nav.history" },
  { path: "/wiki", key: "nav.wiki" },
  { path: "/community", key: "nav.community" },
];

export function SiteHeader() {
  const pathname = usePathname() ?? "/";
  const router = useRouter();
  const { lang, t } = useLang();
  const { user, profile, ready, configured, isAdmin, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const basePath = stripLocale(pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname) setOpen(false);
  }, [pathname]);

  const href = (path: string) => localePath(lang, path);
  const isActive = (path: string) =>
    path === "/" ? basePath === "/" : basePath.startsWith(path);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[100] transition-all duration-500",
        scrolled
          ? "border-b border-white/10 bg-[var(--f1-carbon)]/85 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[var(--header-h)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link href={href("/")} className="group flex items-center gap-2.5">
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-lg bg-[var(--f1-red)]">
            <span className="checkered absolute inset-0 opacity-25" />
            <span className="relative font-black italic text-white">F1</span>
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-sm font-black uppercase tracking-[0.22em] text-white">
              {t("brand.name")}
            </span>
            <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">
              {t("brand.sub")}
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.path}
              href={href(item.path)}
              className={cn(
                "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive(item.path)
                  ? "text-white"
                  : "text-white/55 hover:text-white",
              )}
            >
              {t(item.key)}
              <span
                className={cn(
                  "absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[var(--f1-red)] transition-transform duration-300",
                  isActive(item.path) ? "scale-x-100" : "scale-x-0",
                )}
              />
            </Link>
          ))}
          {isAdmin ? (
            <Link
              href={href("/admin")}
              className="ml-1 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/35 px-3 py-1.5 text-sm font-medium text-amber-300 transition-colors hover:border-amber-400/70"
            >
              <ShieldCheck className="h-4 w-4" />
              {t("nav.admin")}
            </Link>
          ) : null}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <LangSwitcher />
          </div>

          {ready && user ? (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href={href("/profile")}
                className="flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-1.5 pr-3.5 text-sm transition-colors hover:border-[var(--f1-red)]/60"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[var(--f1-red)] to-[var(--f1-red-deep)] text-xs font-bold">
                  {displayNameOf(profile, user).slice(0, 1).toUpperCase()}
                </span>
                <span className="max-w-[120px] truncate text-white/85">
                  {displayNameOf(profile, user)}
                </span>
              </Link>
              <button
                type="button"
                onClick={async () => {
                  await signOut();
                  router.refresh();
                }}
                aria-label={t("nav.logout")}
                className="rounded-full border border-white/12 p-2 text-white/55 transition-colors hover:border-[var(--f1-red)]/60 hover:text-white"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <div className="hidden items-center gap-2 sm:flex">
              <Link
                href={href("/login")}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white"
              >
                {t("nav.login")}
              </Link>
              <Link
                href={href("/register")}
                className="rounded-full bg-[var(--f1-red)] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[var(--f1-red)]/25 transition-transform hover:scale-105"
              >
                {t("nav.register")}
              </Link>
            </div>
          )}

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={t("nav.menu")}
            className="rounded-lg border border-white/12 p-2 text-white/70 lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <div className="animate-dropdown-in border-t border-white/10 bg-[var(--f1-carbon)]/97 px-4 py-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV.map((item, index) => (
              <Link
                key={item.path}
                href={href(item.path)}
                style={{ animationDelay: `${index * 35}ms` }}
                className={cn(
                  "animate-slide-in-left rounded-lg border-l-2 px-3 py-2.5 text-sm font-medium",
                  isActive(item.path)
                    ? "border-[var(--f1-red)] bg-white/[0.05] text-white"
                    : "border-transparent text-white/60",
                )}
              >
                {t(item.key)}
              </Link>
            ))}
            {isAdmin ? (
              <Link
                href={href("/admin")}
                className="rounded-lg border-l-2 border-amber-400/60 px-3 py-2.5 text-sm font-medium text-amber-300"
              >
                {t("nav.admin")}
              </Link>
            ) : null}
          </nav>

          <div className="mt-3 border-t border-white/10 pt-3">
            <LangSwitcher compact />
          </div>

          <div className="mt-3 flex gap-2">
            {user ? (
              <>
                <Link
                  href={href("/profile")}
                  className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-white/12 py-2.5 text-sm"
                >
                  <UserIcon className="h-4 w-4" /> {t("nav.profile")}
                </Link>
                <button
                  type="button"
                  onClick={() => signOut()}
                  className="rounded-lg border border-white/12 px-4 py-2.5 text-sm text-white/70"
                >
                  {t("nav.logout")}
                </button>
              </>
            ) : (
              <>
                <Link
                  href={href("/login")}
                  className="flex-1 rounded-lg border border-white/12 py-2.5 text-center text-sm"
                >
                  {t("nav.login")}
                </Link>
                <Link
                  href={href("/register")}
                  className="flex-1 rounded-lg bg-[var(--f1-red)] py-2.5 text-center text-sm font-semibold"
                >
                  {t("nav.register")}
                </Link>
              </>
            )}
          </div>

          {!configured ? (
            <p className="mt-3 text-xs text-amber-400/80">
              {t("supabase.missingShort")}
            </p>
          ) : null}
        </div>
      ) : null}
    </header>
  );
}
