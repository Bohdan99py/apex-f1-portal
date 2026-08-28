"use client";

import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import {
  GLOSSARY,
  GLOSSARY_GROUPS,
  type GlossaryGroup,
} from "@/lib/f1/glossary";
import { glossaryDetail } from "@/lib/f1/glossary-details";
import { loc } from "@/lib/f1/types";
import { cn } from "@/lib/utils";

export function WikiBoard() {
  const { lang, t } = useLang();
  const [group, setGroup] = useState<GlossaryGroup | "all">("all");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(null);

  const terms = useMemo(() => {
    const value = query.trim().toLowerCase();
    return GLOSSARY.filter((term) => {
      if (group !== "all" && term.group !== group) return false;
      if (!value) return true;
      const detail = glossaryDetail(term.id);
      return [
        loc(term.term, lang),
        loc(term.short, lang),
        loc(term.text, lang),
        detail ? loc(detail, lang) : "",
      ]
        .join(" ")
        .toLowerCase()
        .includes(value);
    });
  }, [group, query, lang]);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <label className="relative block w-full sm:max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/30" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("wiki.search")}
            className="w-full rounded-xl border border-white/12 bg-white/[0.03] py-2.5 pl-10 pr-4 text-sm outline-none transition-colors placeholder:text-white/30 focus:border-[var(--f1-red)]"
          />
        </label>
        <p className="font-mono text-xs text-white/35">
          {t("wiki.found", { count: terms.length })}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {[
          { id: "all" as const, label: t("common.all") },
          ...GLOSSARY_GROUPS.map((item) => ({
            id: item.id,
            label: loc(item.label, lang),
          })),
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setGroup(item.id)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors",
              group === item.id
                ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white"
                : "border-white/12 text-white/55 hover:border-white/30 hover:text-white",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      <ul className="mt-6 space-y-2">
        {terms.map((term, index) => {
          const open = openId === term.id;
          const detail = glossaryDetail(term.id);
          return (
            <li
              key={term.id}
              style={{ animationDelay: `${Math.min(index, 12) * 35}ms` }}
              className="animate-rise-in overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
            >
              <button
                type="button"
                onClick={() => setOpenId(open ? null : term.id)}
                className="flex w-full items-baseline justify-between gap-4 p-4 text-left transition-colors hover:bg-white/[0.03]"
              >
                <span className="min-w-0">
                  <span className="block text-base font-black">
                    {loc(term.term, lang)}
                  </span>
                  <span className="mt-0.5 block truncate text-xs text-white/40">
                    {loc(term.short, lang)}
                  </span>
                </span>
                <span
                  className={cn(
                    "shrink-0 font-mono text-lg text-white/30 transition-transform duration-300",
                    open && "rotate-45",
                  )}
                >
                  +
                </span>
              </button>
              {open ? (
                <div className="border-t border-white/10 p-4">
                  <p className="text-sm leading-relaxed text-white/70">
                    {loc(term.text, lang)}
                  </p>
                  {detail ? (
                    <p className="mt-3 border-l-2 border-[var(--f1-red)]/40 pl-4 text-sm leading-relaxed text-white/50">
                      {loc(detail, lang)}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>

      {terms.length === 0 ? (
        <p className="mt-6 text-sm text-white/40">{t("wiki.empty")}</p>
      ) : null}
    </div>
  );
}
