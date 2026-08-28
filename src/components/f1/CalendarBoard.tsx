"use client";

import { CalendarDays, ChevronRight, MapPin, Trophy } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { useLang } from "@/contexts/lang-context";
import { CALENDAR, driverById } from "@/lib/f1/data";
import { formatRaceRange } from "@/lib/f1/format";
import { roundResult } from "@/lib/f1/season";
import { loc } from "@/lib/f1/types";
import { localePath } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

export function CalendarBoard() {
  const { lang, t } = useLang();
  const [filter, setFilter] = useState("all");
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const filters: SelectOption[] = useMemo(
    () => [
      { value: "all", label: t("calendar.filterAll"), color: "var(--f1-red)" },
      { value: "upcoming", label: t("calendar.filterUpcoming"), color: "#00d7b6" },
      { value: "past", label: t("calendar.filterPast"), color: "#6692ff" },
      { value: "sprint", label: t("calendar.filterSprint"), color: "#ff8000" },
    ],
    [t],
  );

  const races = CALENDAR.filter((race) => {
    if (filter === "upcoming") return race.end >= today;
    if (filter === "past") return race.end < today;
    if (filter === "sprint") return race.sprint;
    return true;
  });

  const nextRound = races.find((race) => race.end >= today)?.round;

  return (
    <div>
      <CustomSelect
        options={filters}
        value={filter}
        onChange={setFilter}
        label={t("calendar.show")}
        className="max-w-xs"
      />

      <ol className="relative mt-8 space-y-3 border-l border-white/10 pl-5 sm:pl-8">
        {races.map((race, index) => {
          const past = race.end < today;
          const isNext = race.round === nextRound;
          const result = roundResult(race.round);
          const winnerId = result?.classification.find(
            (row) => row.position === 1,
          )?.driverId;
          const winner = winnerId ? driverById(winnerId) : undefined;

          return (
            <li
              key={race.round}
              style={{ animationDelay: `${Math.min(index, 14) * 45}ms` }}
              className="animate-slide-in-left relative"
            >
              <span
                className={cn(
                  "absolute -left-[26px] top-6 h-3 w-3 rounded-full border-2 sm:-left-[38px]",
                  past
                    ? "border-white/25 bg-[var(--f1-carbon)]"
                    : isNext
                      ? "animate-pulse-red border-[var(--f1-red)] bg-[var(--f1-red)]"
                      : "border-white/40 bg-[var(--f1-carbon)]",
                )}
              />
              <Link
                href={localePath(lang, `/races/${race.round}`)}
                className={cn(
                  "group flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300 hover:-translate-y-0.5 sm:gap-5 sm:p-4",
                  past
                    ? "border-white/8 bg-white/[0.015] opacity-80 hover:opacity-100"
                    : "border-white/12 bg-white/[0.03] hover:border-[var(--f1-red)]/50",
                )}
              >
                <span className="relative hidden h-20 w-28 shrink-0 overflow-hidden rounded-xl sm:block">
                  <Image
                    src={race.image}
                    alt={loc(race.gp, lang)}
                    fill
                    sizes="112px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                  <span className="absolute bottom-1.5 left-2 font-mono text-lg font-black">
                    {String(race.round).padStart(2, "0")}
                  </span>
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold sm:text-base">
                      {race.flag} {loc(race.gp, lang)}
                    </h3>
                    {race.sprint ? (
                      <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-amber-300">
                        {t("common.sprint")}
                      </span>
                    ) : null}
                    {isNext ? (
                      <span className="rounded-full border border-[var(--f1-red)]/50 bg-[var(--f1-red)]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[var(--f1-accent)]">
                        {t("common.next")}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/45">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {loc(race.circuit, lang)}, {loc(race.city, lang)}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5" />
                      {formatRaceRange(race.start, race.end, lang)}
                    </span>
                    {winner ? (
                      <span className="inline-flex items-center gap-1.5 text-[var(--f1-accent)]">
                        <Trophy className="h-3.5 w-3.5" />
                        {loc(winner.name, lang)}
                      </span>
                    ) : null}
                  </p>
                </div>

                <ChevronRight className="hidden h-5 w-5 shrink-0 text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[var(--f1-red)] sm:block" />
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
