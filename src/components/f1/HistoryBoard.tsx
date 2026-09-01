"use client";

import { Crown, Flag, Sparkles } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import {
  CHAMPIONS,
  championsByDriver,
  championsByTeam,
  ERAS,
  LEGENDARY_RACES,
} from "@/lib/f1/history";
import { loc } from "@/lib/f1/types";
import { cn } from "@/lib/utils";

type TabId = "timeline" | "champions" | "records" | "races";

export function HistoryBoard() {
  const { lang, t } = useLang();
  const [tab, setTab] = useState<TabId>("timeline");
  const [query, setQuery] = useState("");

  const seasons = useMemo(() => {
    const value = query.trim().toLowerCase();
    const rows = [...CHAMPIONS].reverse();
    if (!value) return rows;
    return rows.filter((row) =>
      [String(row.year), row.driver, row.team, row.constructor ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(value),
    );
  }, [query]);

  const byDriver = useMemo(() => championsByDriver().slice(0, 12), []);
  const byTeam = useMemo(() => championsByTeam().slice(0, 12), []);
  const maxDriver = byDriver[0]?.titles ?? 1;
  const maxTeam = byTeam[0]?.titles ?? 1;

  const tabs: { id: TabId; label: string }[] = [
    { id: "timeline", label: t("history.tabEras") },
    { id: "champions", label: t("history.tabChampions") },
    { id: "records", label: t("history.tabRecords") },
    { id: "races", label: t("history.tabRaces") },
  ];

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300",
              tab === item.id
                ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white shadow-lg shadow-[var(--f1-red)]/25"
                : "border-white/12 text-white/60 hover:border-white/30 hover:text-white",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === "timeline" ? (
        <ol className="relative mt-8 space-y-4 border-l border-white/10 pl-5 sm:pl-8">
          {ERAS.map((era, index) => (
            <li
              key={era.id}
              style={{ animationDelay: `${index * 60}ms` }}
              className="animate-slide-in-left relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]"
            >
              <span className="absolute -left-[26px] top-7 z-10 h-3 w-3 rounded-full border-2 border-[var(--f1-red)] bg-[var(--f1-carbon)] sm:-left-[38px]" />

              <div className="sm:flex sm:items-stretch">
                <div className="relative h-48 w-full shrink-0 overflow-hidden sm:h-auto sm:w-56">
                  <Image
                    src={era.photo.url}
                    alt={loc(era.title, lang)}
                    fill
                    sizes="(max-width: 640px) 100vw, 224px"
                    className="object-cover"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[var(--f1-surface)] via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[var(--f1-surface)]" />
                </div>

                <div className="p-4 sm:p-5">
                  <p className="font-mono text-xs text-[var(--f1-accent)]">
                    {era.from}
                    {era.to !== era.from ? ` — ${era.to}` : ""}
                  </p>
                  <h2 className="mt-1.5 text-lg font-black">
                    {loc(era.title, lang)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-white/60">
                    {loc(era.text, lang)}
                  </p>
                  <p className="mt-3 text-[11px] text-white/25">
                    {t("common.photo")}: {era.photo.author} · {era.photo.license} ·{" "}
                    <a
                      href={era.photo.page}
                      target="_blank"
                      rel="noreferrer"
                      className="underline hover:text-white/50"
                    >
                      Wikimedia Commons
                    </a>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : null}

      {tab === "champions" ? (
        <div className="mt-8">
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("history.searchSeason")}
            className="w-full max-w-sm rounded-xl border border-white/12 bg-white/[0.03] px-4 py-2.5 text-sm outline-none transition-colors placeholder:text-white/30 focus:border-[var(--f1-red)]"
          />

          <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[520px] text-sm">
              <thead>
                <tr className="border-b border-white/10 text-left text-[10px] uppercase tracking-[0.16em] text-white/35">
                  <th className="p-3 font-medium">{t("history.year")}</th>
                  <th className="p-3 font-medium">{t("history.champion")}</th>
                  <th className="p-3 font-medium">{t("history.withTeam")}</th>
                  <th className="p-3 font-medium">{t("standings.teams")}</th>
                </tr>
              </thead>
              <tbody>
                {seasons.map((season) => (
                  <tr
                    key={season.year}
                    className="border-b border-white/[0.06] last:border-0"
                  >
                    <td className="p-3 font-mono font-black text-white/70">
                      {season.year}
                    </td>
                    <td className="p-3 font-semibold">
                      {season.flag} {season.driver}
                    </td>
                    <td className="p-3 text-white/50">{season.team}</td>
                    <td className="p-3 text-white/50">
                      {season.constructor ?? "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {seasons.length === 0 ? (
            <p className="mt-4 text-sm text-white/40">{t("history.nothing")}</p>
          ) : null}
          <p className="mt-3 text-[11px] text-white/30">{t("history.cupNote")}</p>
        </div>
      ) : null}

      {tab === "records" ? (
        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2 lg:items-start">
          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
              <Crown className="h-3.5 w-3.5 text-[var(--f1-accent)]" />
              {t("history.byDriver")}
            </h2>
            <ul className="mt-4 space-y-2">
              {byDriver.map((row) => (
                <li
                  key={row.driver}
                  className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-2.5"
                >
                  <span
                    className="absolute inset-y-0 left-0 bg-[var(--f1-red)]/15"
                    style={{ width: `${(row.titles / maxDriver) * 100}%` }}
                  />
                  <span className="relative flex items-center gap-3">
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                      {row.flag} {row.driver}
                    </span>
                    <span className="font-mono text-sm font-black">
                      {row.titles}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
            <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
              <Flag className="h-3.5 w-3.5 text-[var(--f1-accent)]" />
              {t("history.byTeam")}
            </h2>
            <ul className="mt-4 space-y-2">
              {byTeam.map((row) => (
                <li
                  key={row.team}
                  className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-2.5"
                >
                  <span
                    className="absolute inset-y-0 left-0 bg-[var(--f1-red)]/15"
                    style={{ width: `${(row.titles / maxTeam) * 100}%` }}
                  />
                  <span className="relative flex items-center gap-3">
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                      {row.team}
                    </span>
                    <span className="font-mono text-sm font-black">
                      {row.titles}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      ) : null}

      {tab === "races" ? (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {LEGENDARY_RACES.map((race, index) => (
            <article
              key={race.id}
              style={{ animationDelay: `${index * 50}ms` }}
              className="animate-rise-in rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5"
            >
              <p className="flex items-center gap-2 font-mono text-xs text-[var(--f1-accent)]">
                <Sparkles className="h-3.5 w-3.5" />
                {race.year}
              </p>
              <h2 className="mt-2 text-base font-black leading-snug">
                {loc(race.title, lang)}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-white/60">
                {loc(race.text, lang)}
              </p>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}
