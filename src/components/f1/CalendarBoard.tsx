"use client";

import { CalendarDays, MapPin, Timer } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Countdown } from "@/components/f1/Countdown";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { Modal } from "@/components/ui/Modal";
import { useLang } from "@/contexts/lang-context";
import { CALENDAR } from "@/lib/f1/data";
import { formatRaceRange } from "@/lib/f1/format";
import { loc, type Race } from "@/lib/f1/types";
import { cn } from "@/lib/utils";

export function CalendarBoard() {
  const { lang, t } = useLang();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Race | null>(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const filters: SelectOption[] = useMemo(
    () => [
      { value: "all", label: t("calendar.filterAll"), color: "#e10600" },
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
                    ? "border-white/25 bg-[#0b0b0f]"
                    : isNext
                      ? "animate-pulse-red border-[#e10600] bg-[#e10600]"
                      : "border-white/40 bg-[#0b0b0f]",
                )}
              />
              <button
                type="button"
                onClick={() => setSelected(race)}
                className={cn(
                  "group flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300 hover:-translate-y-0.5 sm:gap-5 sm:p-4",
                  past
                    ? "border-white/8 bg-white/[0.015] opacity-70 hover:opacity-100"
                    : "border-white/12 bg-white/[0.03] hover:border-[#e10600]/50",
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
                      <span className="rounded-full border border-[#e10600]/50 bg-[#e10600]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#ff6b66]">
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
                  </p>
                </div>

                <Timer className="hidden h-5 w-5 shrink-0 text-white/25 transition-colors group-hover:text-[#e10600] sm:block" />
              </button>
            </li>
          );
        })}
      </ol>

      <Modal open={Boolean(selected)} onClose={() => setSelected(null)}>
        {selected ? (
          <div>
            <div className="relative h-52 w-full overflow-hidden sm:h-64">
              <Image
                src={selected.image}
                alt={loc(selected.gp, lang)}
                fill
                sizes="768px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#101017] via-[#101017]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/50">
                  {t("common.round")} {selected.round} · {loc(selected.country, lang)}
                </p>
                <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                  {selected.flag} {loc(selected.gp, lang)}
                </h2>
              </div>
            </div>
            <div className="space-y-6 p-6 sm:p-8">
              <dl className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: t("calendar.circuit"), value: loc(selected.circuit, lang) },
                  { label: t("calendar.city"), value: loc(selected.city, lang) },
                  {
                    label: t("calendar.dates"),
                    value: formatRaceRange(selected.start, selected.end, lang),
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <dt className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                      {row.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-semibold">{row.value}</dd>
                  </div>
                ))}
              </dl>
              {selected.end >= today ? (
                <Countdown
                  target={`${selected.start}T12:00:00Z`}
                  labelKey="countdown.firstSession"
                />
              ) : (
                <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/50">
                  {t("calendar.finished")}
                </p>
              )}
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
