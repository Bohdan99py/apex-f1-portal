"use client";

import { Home } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLang } from "@/contexts/lang-context";
import { COMMUNITY_SECTIONS } from "@/lib/f1/community-nav";
import { localePath, stripLocale } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

export function CommunitySubNav() {
  const { lang, t } = useLang();
  const base = stripLocale(usePathname() ?? "/");

  return (
    <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
      <Link
        href={localePath(lang, "/community")}
        className={cn(
          "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
          base === "/community"
            ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white"
            : "border-white/12 text-white/55 hover:border-white/30 hover:text-white",
        )}
      >
        <Home className="h-4 w-4" />
        {t("community.title")}
      </Link>

      {COMMUNITY_SECTIONS.map((section) => {
        const active = base === section.path;
        return (
          <Link
            key={section.id}
            href={localePath(lang, section.path)}
            prefetch={false}
            className={cn(
              "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors",
              active
                ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white shadow-lg shadow-[var(--f1-red)]/20"
                : "border-white/12 text-white/55 hover:border-white/30 hover:text-white",
            )}
          >
            <section.icon className="h-4 w-4" />
            {t(section.key)}
          </Link>
        );
      })}
    </nav>
  );
}
