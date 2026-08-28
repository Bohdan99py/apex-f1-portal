"use client";

import { CalendarDays, MapPin, PlayCircle, Timer, Trophy } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { Countdown } from "@/components/f1/Countdown";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { Modal } from "@/components/ui/Modal";
import { useLang } from "@/contexts/lang-context";
import { CALENDAR, driverById, SEASON, teamById } from "@/lib/f1/data";
import { formatRaceRange } from "@/lib/f1/format";
import {
  raceHighlights,
  raceResult,
  youtubeEmbedUrl,
  youtubeIdFrom,
  youtubeThumb,
} from "@/lib/f1/results";
import { type Highlight, loc, type Race } from "@/lib/f1/types";
import { useLabMedia } from "@/lib/lab/client";
import { cn } from "@/lib/utils";

type RaceTab = "info" | "results" | "highlights";

const PODIUM_COLORS = ["#ffd45e", "#cfd6dd", "#c68a4a"];

export function CalendarBoard() {
  const { lang, t } = useLang();
  const media = useLabMedia();
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Race | null>(null);
  const [tab, setTab] = useState<RaceTab>("info");
  const [playingId, setPlayingId] = useState<string | null>(null);
  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  useEffect(() => {
    if (selected) {
      setTab("info");
      setPlayingId(null);
    }
  }, [selected]);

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
  const result = selected ? raceResult(selected.round) : undefined;
  const highlights = selected ? raceHighlights(selected.round, lang) : [];

  const resolveVideoId = (item: Highlight) => {
    const override = media.videoUrl(item.id, "");
    return (override ? youtubeIdFrom(override) : null) ?? item.videoId;
  };

  const playing = highlights.find((item) => item.id === playingId);
  const playingVideoId = playing ? resolveVideoId(playing) : null;

  const tabs: { id: RaceTab; label: string }[] = [
    { id: "info", label: t("calendar.tabInfo") },
    { id: "results", label: t("calendar.tabResults") },
    { id: "highlights", label: t("calendar.tabHighlights") },
  ];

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
                    ? "border-white/25 bg-[var(--f1-carbon)]"
                    : isNext
                      ? "animate-pulse-red border-[var(--f1-red)] bg-[var(--f1-red)]"
                      : "border-white/40 bg-[var(--f1-carbon)]",
                )}
              />
              <button
                type="button"
                onClick={() => setSelected(race)}
                className={cn(
                  "group flex w-full items-center gap-4 overflow-hidden rounded-2xl border p-3 text-left transition-all duration-300 hover:-translate-y-0.5 sm:gap-5 sm:p-4",
                  past
                    ? "border-white/8 bg-white/[0.015] opacity-70 hover:opacity-100"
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
                  </p>
                </div>

                <Timer className="hidden h-5 w-5 shrink-0 text-white/25 transition-colors group-hover:text-[var(--f1-red)] sm:block" />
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
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--f1-surface)] via-[var(--f1-surface)]/30 to-transparent" />
              <div className="absolute bottom-0 left-0 p-6 sm:p-8">
                <p className="text-[11px] uppercase tracking-[0.24em] text-white/50">
                  {t("common.round")} {selected.round} · {loc(selected.country, lang)}
                </p>
                <h2 className="mt-2 text-2xl font-black sm:text-3xl">
                  {selected.flag} {loc(selected.gp, lang)}
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 border-b border-white/10 px-6 pb-4 pt-5 sm:px-8">
              {tabs.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-all duration-300 sm:text-sm",
                    tab === item.id
                      ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white shadow-lg shadow-[var(--f1-red)]/25"
                      : "border-white/12 text-white/60 hover:border-white/30 hover:text-white",
                  )}
                >
                  {item.id === "results" ? <Trophy className="h-3.5 w-3.5" /> : null}
                  {item.id === "highlights" ? (
                    <PlayCircle className="h-3.5 w-3.5" />
                  ) : null}
                  {item.label}
                </button>
              ))}
            </div>

            {tab === "info" ? (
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
            ) : null}

            {tab === "results" ? (
              <div className="space-y-5 p-6 sm:p-8">
                {result ? (
                  <>
                    <ol className="space-y-2.5">
                      {result.podium.map((row, index) => {
                        const driver = driverById(row.driverId);
                        const team = driver ? teamById(driver.teamId) : undefined;
                        return (
                          <li
                            key={row.driverId}
                            style={{ animationDelay: `${index * 70}ms` }}
                            className="animate-slide-in-left relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-3 pl-5 sm:p-4 sm:pl-6"
                          >
                            <span
                              className="absolute inset-y-0 left-0 w-1.5"
                              style={{ background: team?.color ?? "var(--f1-red)" }}
                            />
                            <span
                              className="w-7 shrink-0 text-center font-mono text-2xl font-black"
                              style={{ color: PODIUM_COLORS[index] }}
                            >
                              {row.position}
                            </span>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-sm font-bold sm:text-base">
                                {driver ? `${driver.flag} ${loc(driver.name, lang)}` : row.driverId}
                              </p>
                              <p className="mt-0.5 truncate text-xs text-white/40">
                                {team?.name} · {driver?.shortName}
                              </p>
                            </div>
                            <span className="shrink-0 font-mono text-sm text-white/60">
                              {loc(row.gap, lang)}
                            </span>
                          </li>
                        );
                      })}
                    </ol>

                    <dl className="grid gap-4 sm:grid-cols-3">
                      {[
                        {
                          label: t("calendar.pole"),
                          value: loc(
                            driverById(result.pole)?.name ?? { uk: "—", en: "—" },
                            lang,
                          ),
                        },
                        {
                          label: t("calendar.fastestLap"),
                          value: loc(
                            driverById(result.fastestLap)?.name ?? { uk: "—", en: "—" },
                            lang,
                          ),
                        },
                        { label: t("calendar.laps"), value: String(result.laps) },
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

                    <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-white/60">
                      {loc(result.note, lang)}
                    </p>
                  </>
                ) : (
                  <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/50">
                    {t("calendar.resultsSoon")}
                  </p>
                )}
              </div>
            ) : null}

            {tab === "highlights" ? (
              <div className="space-y-4 p-6 sm:p-8">
                {playing ? (
                  <div className="space-y-3">
                    <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
                      <iframe
                        key={playingVideoId ?? ""}
                        src={youtubeEmbedUrl(playingVideoId ?? "")}
                        title={loc(playing.title, lang)}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 h-full w-full"
                      />
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-bold">{loc(playing.title, lang)}</p>
                      <div className="flex items-center gap-2">
                        <a
                          href={`https://www.youtube.com/watch?v=${playingVideoId}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/60 transition-colors hover:border-[var(--f1-red)] hover:text-white"
                        >
                          <PlayCircle className="h-3.5 w-3.5" />
                          {t("calendar.openYoutube")}
                        </a>
                        <button
                          type="button"
                          onClick={() => setPlayingId(null)}
                          className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/60 transition-colors hover:border-white/35 hover:text-white"
                        >
                          {t("calendar.backToList")}
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2">
                    {highlights.map((item, index) => {
                      const videoId = resolveVideoId(item);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setPlayingId(item.id)}
                          style={{ animationDelay: `${index * 70}ms` }}
                          className="animate-rise-in group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--f1-red)]/50"
                        >
                          <span className="relative block h-32 overflow-hidden">
                            <Image
                              src={youtubeThumb(videoId)}
                              alt={loc(item.title, lang)}
                              fill
                              unoptimized
                              sizes="(max-width: 640px) 100vw, 340px"
                              className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                            <span className="absolute inset-0 flex items-center justify-center">
                              <PlayCircle className="h-11 w-11 text-white/85 drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
                            </span>
                            <span className="absolute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/80 backdrop-blur">
                              {item.kind === "race"
                                ? t("calendar.highlightRace")
                                : t("calendar.highlightExtra")}
                            </span>
                          </span>
                          <span className="block p-4">
                            <span className="block text-sm font-bold leading-snug">
                              {loc(item.title, lang)}
                            </span>
                            <span className="mt-1.5 block text-xs leading-relaxed text-white/45">
                              {loc(item.note, lang)}
                            </span>
                            <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--f1-accent)]">
                              <PlayCircle className="h-3.5 w-3.5" />
                              {t("calendar.watch")}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                )}
                <p className="text-xs leading-relaxed text-white/35">
                  {t("calendar.highlightsNote", { season: SEASON })}
                </p>
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
