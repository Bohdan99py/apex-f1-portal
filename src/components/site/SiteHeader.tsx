"use client";

import {
  CalendarDays,
  Flag,
  GraduationCap,
  History,
  LogOut,
  Menu,
  MessagesSquare,
  Newspaper,
  Radio,
  ShieldCheck,
  Trophy,
  User as UserIcon,
  Users,
  X,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { LangSwitcher } from "@/components/site/LangSwitcher";
import { NotificationBell } from "@/components/site/NotificationBell";
import { displayNameOf, useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { useScrollLock } from "@/hooks/use-scroll-lock";
import { COMMUNITY_SECTIONS } from "@/lib/f1/community-nav";
import type { DictKey } from "@/lib/i18n-site/dict";
import { localePath, stripLocale } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

type NavItem = {
  path: string;
  key: DictKey;
  icon: typeof Flag;
  /** Підпункт розділу: у панелі малюється з відступом. */
  sub?: boolean;
};

// Пунктів стало забагато для горизонтального меню, тому вони згруповані
// й живуть у бічній панелі. Групи — це заголовки всередині панелі.
const NAV_GROUPS: { key: DictKey; items: NavItem[] }[] = [
  {
    key: "nav.groupSeason",
    items: [
      { path: "/calendar", key: "nav.calendar", icon: CalendarDays },
      { path: "/live", key: "nav.live", icon: Radio },
      { path: "/standings", key: "nav.standings", icon: Trophy },
    ],
  },
  {
    key: "nav.groupGrid",
    items: [
      { path: "/drivers", key: "nav.drivers", icon: UserIcon },
      { path: "/teams", key: "nav.teams", icon: Flag },
    ],
  },
  {
    key: "nav.groupRead",
    items: [
      { path: "/start", key: "nav.start", icon: GraduationCap },
      { path: "/news", key: "nav.news", icon: Newspaper },
      { path: "/history", key: "nav.history", icon: History },
      { path: "/wiki", key: "nav.wiki", icon: Users },
    ],
  },
  {
    key: "nav.groupTalk",
    items: [
      { path: "/community", key: "nav.community", icon: MessagesSquare },
      ...COMMUNITY_SECTIONS.map((section) => ({
        path: section.path,
        key: section.key,
        icon: section.icon,
        sub: true,
      })),
    ],
  },
];

const ALL_ITEMS = NAV_GROUPS.flatMap((group) => group.items);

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

  // Панель перекриває сторінку — поки вона відкрита, фон не гортається.
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const href = (path: string) => localePath(lang, path);

  // Підсвічується найточніший збіг: на /community/chat це «Чат падока»,
  // а не батьківський розділ «Спільнота».
  const active = ALL_ITEMS.filter(
    (item) => basePath === item.path || basePath.startsWith(`${item.path}/`),
  ).sort((a, b) => b.path.length - a.path.length)[0];

  const isActive = (path: string) => active?.path === path;

  return (
    <>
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
                {active ? t(active.key) : t("brand.sub")}
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-2">
            {ready && user ? <NotificationBell /> : null}

            {ready && user ? (
              <Link
                href={href("/profile")}
                className="hidden items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] py-1.5 pl-1.5 pr-3.5 text-sm transition-colors hover:border-[var(--f1-red)]/60 sm:flex"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[var(--f1-red)] to-[var(--f1-red-deep)] text-xs font-bold">
                  {displayNameOf(profile, user).slice(0, 1).toUpperCase()}
                </span>
                <span className="max-w-[120px] truncate text-white/85">
                  {displayNameOf(profile, user)}
                </span>
              </Link>
            ) : (
              <Link
                href={href("/login")}
                className="hidden rounded-full px-3.5 py-2 text-sm font-medium text-white/70 transition-colors hover:text-white sm:block"
              >
                {t("nav.login")}
              </Link>
            )}

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={t("nav.menu")}
              aria-expanded={open}
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-2 text-sm font-medium text-white/75 transition-colors hover:border-[var(--f1-red)]/60 hover:text-white"
            >
              <Menu className="h-4 w-4" />
              <span className="hidden sm:inline">{t("nav.menu")}</span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-[130]">
          <button
            type="button"
            aria-label={t("common.close")}
            onClick={() => setOpen(false)}
            className="animate-backdrop-in absolute inset-0 cursor-default bg-black/70 backdrop-blur-sm"
          />

          <aside className="animate-slide-in-right absolute inset-y-0 right-0 flex w-[min(300px,88vw)] flex-col border-l border-white/10 bg-[var(--f1-surface)] shadow-2xl">
            <header className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <span className="font-mono text-[0.7rem] uppercase tracking-[0.28em] text-white/40">
                {t("nav.menu")}
              </span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={t("common.close")}
                className="rounded-full border border-white/15 p-1.5 text-white/60 transition-colors hover:border-[var(--f1-red)] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </header>

            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <Link
                href={href("/")}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  basePath === "/"
                    ? "bg-[var(--f1-red)]/15 text-white"
                    : "text-white/65 hover:bg-white/[0.04] hover:text-white",
                )}
              >
                <Flag className="h-4 w-4 shrink-0" />
                {t("nav.home")}
              </Link>

              {NAV_GROUPS.map((group) => (
                <div key={group.key} className="mt-5 first:mt-3">
                  <p className="px-3 pb-2 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-white/25">
                    {t(group.key)}
                  </p>
                  {group.items.map((item) => (
                    <Link
                      key={item.path}
                      href={href(item.path)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg py-2.5 text-sm font-medium transition-colors",
                        item.sub
                          ? "ml-3 border-l border-white/10 pl-4 pr-3 text-[13px]"
                          : "px-3",
                        isActive(item.path)
                          ? "bg-[var(--f1-red)]/15 text-white"
                          : "text-white/65 hover:bg-white/[0.04] hover:text-white",
                      )}
                    >
                      <item.icon className="h-4 w-4 shrink-0" />
                      {t(item.key)}
                    </Link>
                  ))}
                </div>
              ))}

              {isAdmin ? (
                <div className="mt-5">
                  <Link
                    href={href("/admin")}
                    className="flex items-center gap-3 rounded-lg border border-amber-400/30 px-3 py-2.5 text-sm font-medium text-amber-300 transition-colors hover:border-amber-400/60"
                  >
                    <ShieldCheck className="h-4 w-4 shrink-0" />
                    {t("nav.admin")}
                  </Link>
                </div>
              ) : null}
            </nav>

            <footer className="border-t border-white/10 px-3 py-4">
              <div className="px-2">
                <LangSwitcher compact />
              </div>

              <div className="mt-3 flex gap-2 px-1">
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
                      onClick={async () => {
                        await signOut();
                        setOpen(false);
                        router.refresh();
                      }}
                      aria-label={t("nav.logout")}
                      className="rounded-lg border border-white/12 px-3 py-2.5 text-white/60 transition-colors hover:border-[var(--f1-red)] hover:text-white"
                    >
                      <LogOut className="h-4 w-4" />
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
                <p className="mt-3 px-2 text-[11px] text-amber-400/80">
                  {t("supabase.missingShort")}
                </p>
              ) : null}
            </footer>
          </aside>
        </div>
      ) : null}
    </>
  );
}
