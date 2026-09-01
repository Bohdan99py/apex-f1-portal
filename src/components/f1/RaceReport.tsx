"use client";

import {
  ArrowLeft,
  CalendarDays,
  Flag,
  MapPin,
  PlayCircle,
  Timer,
  Trophy,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Countdown } from "@/components/f1/Countdown";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { RaceCommunity } from "@/components/f1/RaceCommunity";
import {
  type RaceSection,
  RaceSectionNav,
} from "@/components/f1/RaceSectionNav";
import { useLang } from "@/contexts/lang-context";
import { calendarRace } from "@/lib/f1/calendar";
import { circuitFacts } from "@/lib/f1/circuits";
import { CALENDAR, driverById, driverImage, teamById } from "@/lib/f1/data";
import { formatRaceRange } from "@/lib/f1/format";
import {
  raceHighlights,
  youtubeEmbedUrl,
  youtubeIdFrom,
  youtubeThumb,
} from "@/lib/f1/results";
import { useRound } from "@/lib/f1/season-client";
import { type Highlight, loc } from "@/lib/f1/types";
import { markRaceVisited } from "@/lib/f1/visited-races";
import { weekendSessions } from "@/lib/f1/weekend";
import { localePath } from "@/lib/i18n-site/path";
import { useLabMedia } from "@/lib/lab/client";
import { cn } from "@/lib/utils";

const PODIUM_COLORS = ["#ffd45e", "#cfd6dd", "#c68a4a"];

export function RaceReport({ round }: { round: number }) {
  const { lang, t } = useLang();
  const media = useLabMedia();
  const [playingId, setPlayingId] = useState<string | null>(null);

  useEffect(() => {
    markRaceVisited(round);
  }, [round]);

  const race = CALENDAR.find((item) => item.round === round);
  const entry = calendarRace(round);
  const { result, source } = useRound(round);
  const facts = entry ? circuitFacts(entry.circuitId) : undefined;
  const highlights = raceHighlights(round, lang);

  if (!race || !entry) return null;

  const today = new Date().toISOString().slice(0, 10);
  const isPast = race.end < today;
  const sessions = weekendSessions(entry);

  const resolveVideoId = (item: Highlight) => {
    const override = media.videoUrl(item.id, "");
    return (override ? youtubeIdFrom(override) : null) ?? item.videoId;
  };
  const playing = highlights.find((item) => item.id === playingId);
  const playingVideoId = playing ? resolveVideoId(playing) : null;

  const classification = result?.classification ?? [];
  const winner = classification.find((row) => row.position === 1);
  const winnerDriver = winner ? driverById(winner.driverId) : undefined;
  const winnerTeam = winnerDriver ? teamById(winnerDriver.teamId) : undefined;

  const sections: RaceSection[] = [
    { id: "schedule", label: t("race.navSchedule") },
    ...(isPast && result ? [{ id: "result", label: t("race.navResult") }] : []),
    { id: "prediction", label: t("race.navPrediction") },
    { id: "chat", label: t("race.navChat") },
    { id: "highlights", label: t("race.navHighlights") },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 pb-16 pt-[calc(var(--header-h)+1.5rem)] sm:px-6 sm:pb-24 sm:pt-[calc(var(--header-h)+2rem)]">
      <Link
        href={localePath(lang, "/calendar")}
        className="inline-flex items-center gap-2 text-sm text-white/50 transition-colors hover:text-white"
      >
        <ArrowLeft className="h-4 w-4" />
        {t("race.backToCalendar")}
      </Link>

      <header className="relative mt-5 overflow-hidden rounded-3xl border border-white/10">
        <div className="relative h-56 w-full sm:h-72">
          <Image
            src={race.image}
            alt={loc(race.gp, lang)}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1024px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--f1-carbon)] via-[var(--f1-carbon)]/40 to-transparent" />
          <div className="absolute bottom-0 left-0 p-4 sm:p-8">
            <p className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-white/55">
              <span>
                {t("common.round")} {race.round} / {CALENDAR.length}
              </span>
              {race.sprint ? (
                <span className="rounded-full border border-amber-400/40 bg-amber-400/10 px-2 py-0.5 font-bold tracking-widest text-amber-300">
                  {t("common.sprint")}
                </span>
              ) : null}
              <span
                className={cn(
                  "rounded-full border px-2 py-0.5 font-bold tracking-widest",
                  isPast
                    ? "border-white/20 text-white/50"
                    : "border-[var(--f1-red)]/50 bg-[var(--f1-red)]/15 text-[var(--f1-accent)]",
                )}
              >
                {isPast ? t("race.finished") : t("race.upcoming")}
              </span>
              {isPast && result ? (
                <span
                  className={cn(
                    "rounded-full border px-2 py-0.5 font-bold tracking-widest",
                    source === "manual"
                      ? "border-amber-400/50 bg-amber-400/10 text-amber-300"
                      : "border-white/15 text-white/40",
                  )}
                >
                  {t(
                    source === "manual"
                      ? "race.sourceManual"
                      : source === "api"
                        ? "race.sourceLive"
                        : "race.sourceSnapshot",
                  )}
                </span>
              ) : null}
            </p>
            <h1 className="mt-2 text-2xl font-black sm:text-4xl">
              {race.flag} {loc(race.gp, lang)}
            </h1>
            <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-white/55">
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
        </div>
      </header>

      <RaceSectionNav items={sections} />

      {!isPast ? (
        <section className="mt-6">
          <Countdown
            target={`${race.start}T12:00:00Z`}
            labelKey="countdown.firstSession"
          />
        </section>
      ) : null}

      {facts ? (
        <section className="mt-6">
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {[
              {
                label: t("race.length"),
                value: `${facts.lengthKm} ${t("race.km")}`,
              },
              { label: t("race.turns"), value: String(facts.turns) },
              {
                label: t("race.laps"),
                value: String(result?.laps ?? facts.laps),
              },
              { label: t("race.firstGp"), value: String(facts.firstGp) },
              {
                label: t("race.direction"),
                value: facts.direction === "cw" ? t("race.cw") : t("race.ccw"),
              },
            ].map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
              >
                <dt className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                  {row.label}
                </dt>
                <dd className="mt-1.5 font-mono text-lg font-black">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-sm leading-relaxed text-white/50">
            {loc(facts.note, lang)}
          </p>
        </section>
      ) : null}

      <section
        id="schedule"
        className="mt-8 scroll-mt-[calc(var(--header-h)+4.5rem)]"
      >
        <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
          <Timer className="h-3.5 w-3.5 text-[var(--f1-red)]" />
          {t("race.schedule")}
        </h2>
        <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {sessions.map((session) => (
            <li
              key={session.id}
              className={cn(
                "flex items-center justify-between gap-3 rounded-xl border p-3.5",
                session.id === "race"
                  ? "border-[var(--f1-red)]/40 bg-[var(--f1-red)]/[0.07]"
                  : "border-white/10 bg-white/[0.02]",
              )}
            >
              <span className="text-sm font-semibold">
                {loc(session.name, lang)}
              </span>
              <span className="font-mono text-xs text-white/45">
                {session.date.slice(8, 10)}.{session.date.slice(5, 7)}
                {session.time ? ` · ${session.time.slice(0, 5)} UTC` : ""}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-2 text-[11px] text-white/30">{t("race.localTime")}</p>
      </section>

      {isPast && result ? (
        <>
          <div
            id="result"
            className="scroll-mt-[calc(var(--header-h)+4.5rem)]"
          />
          {winnerDriver ? (
            <section className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
              <div className="flex flex-wrap items-center gap-4 p-4 sm:p-5">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl">
                  <PhotoSlot
                    imageKey={`driver:${winnerDriver.id}`}
                    src={driverImage(winnerDriver.id)}
                    alt={loc(winnerDriver.name, lang)}
                    sizes="64px"
                    color={winnerTeam?.color ?? "var(--f1-red)"}
                    badge={winnerDriver.shortName}
                  />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--f1-accent)]">
                    <Trophy className="h-3.5 w-3.5" />
                    {t("race.winner")}
                  </p>
                  <p className="mt-1.5 text-xl font-black">
                    {winnerDriver.flag} {loc(winnerDriver.name, lang)}
                  </p>
                  <p className="text-sm text-white/45">{winnerTeam?.name}</p>
                </div>
              </div>
            </section>
          ) : null}

          <section className="mt-4">
            <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                {
                  label: t("calendar.pole"),
                  value: loc(
                    (result.pole ? driverById(result.pole)?.name : null) ?? {
                      uk: "—",
                      en: "—",
                    },
                    lang,
                  ),
                },
                {
                  label: t("calendar.fastestLap"),
                  value: loc(
                    (result.fastestLap
                      ? driverById(result.fastestLap)?.name
                      : null) ?? { uk: "—", en: "—" },
                    lang,
                  ),
                },
                {
                  label: t("race.laps"),
                  value: String(result.laps),
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <dt className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                    {row.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold">{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-8">
            <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
              <Flag className="h-3.5 w-3.5 text-[var(--f1-red)]" />
              {t("race.classification")}
            </h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-white/10">
              <table className="w-full min-w-[560px] text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-left text-[10px] uppercase tracking-[0.16em] text-white/35">
                    <th className="p-3 font-medium">{t("race.pos")}</th>
                    <th className="p-3 font-medium">{t("race.driver")}</th>
                    <th className="p-3 font-medium">{t("standings.teams")}</th>
                    <th className="p-3 text-center font-medium">
                      {t("race.grid")}
                    </th>
                    <th className="p-3 text-center font-medium">
                      {t("race.gained")}
                    </th>
                    <th className="p-3 font-medium">{t("race.result")}</th>
                    <th className="p-3 text-right font-medium">
                      {t("common.points")}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {classification.map((row) => {
                    const driver = driverById(row.driverId);
                    const team = driver ? teamById(driver.teamId) : undefined;
                    const gained =
                      row.position !== null ? row.grid - row.position : null;
                    return (
                      <tr
                        key={row.driverId}
                        className="border-b border-white/[0.06] last:border-0"
                      >
                        <td className="p-3">
                          <span
                            className="font-mono text-base font-black"
                            style={{
                              color:
                                row.position !== null && row.position <= 3
                                  ? PODIUM_COLORS[row.position - 1]
                                  : undefined,
                            }}
                          >
                            {row.position ?? "—"}
                          </span>
                        </td>
                        <td className="p-3">
                          <span className="flex items-center gap-2">
                            <span
                              className="h-4 w-1 shrink-0 rounded-full"
                              style={{
                                background: team?.color ?? "var(--f1-red)",
                              }}
                            />
                            <span className="font-semibold">
                              {driver ? loc(driver.name, lang) : row.driverId}
                            </span>
                            {row.status === "dnf" ? (
                              <span className="rounded-full border border-red-400/40 bg-red-400/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-red-300">
                                DNF
                              </span>
                            ) : null}
                          </span>
                        </td>
                        <td className="p-3 text-white/50">{team?.name}</td>
                        <td className="p-3 text-center font-mono text-white/50">
                          {row.grid}
                        </td>
                        <td className="p-3 text-center font-mono">
                          {gained === null ? (
                            <span className="text-white/25">—</span>
                          ) : gained > 0 ? (
                            <span className="text-emerald-400">+{gained}</span>
                          ) : gained < 0 ? (
                            <span className="text-red-400">{gained}</span>
                          ) : (
                            <span className="text-white/35">0</span>
                          )}
                        </td>
                        <td className="p-3 font-mono text-xs text-white/45">
                          {row.gap ?? loc(row.reason, lang)}
                        </td>
                        <td className="p-3 text-right font-mono font-bold">
                          {row.points || ""}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          {result.sprint ? (
            <section className="mt-8">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
                {t("race.sprintResult")}
              </h2>
              <ol className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {result.sprint.slice(0, 8).map((row) => {
                  const driver = driverById(row.driverId);
                  const team = driver ? teamById(driver.teamId) : undefined;
                  return (
                    <li
                      key={row.driverId}
                      className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-3"
                    >
                      <span className="w-6 text-center font-mono font-black text-white/70">
                        {row.position}
                      </span>
                      <span
                        className="h-4 w-1 shrink-0 rounded-full"
                        style={{ background: team?.color ?? "var(--f1-red)" }}
                      />
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                        {driver ? loc(driver.name, lang) : row.driverId}
                      </span>
                      <span className="font-mono text-sm text-white/50">
                        +{row.points}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </section>
          ) : null}
        </>
      ) : (
        <p className="mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/50">
          {t("calendar.resultsSoon")}
        </p>
      )}

      <RaceCommunity round={round} />

      <section
        id="highlights"
        className="mt-10 scroll-mt-[calc(var(--header-h)+4.5rem)]"
      >
        <h2 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
          <PlayCircle className="h-3.5 w-3.5 text-[var(--f1-red)]" />
          {t("calendar.tabHighlights")}
        </h2>

        {playing && playingVideoId ? (
          <div className="mt-3 space-y-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10 bg-black">
              <iframe
                key={playingVideoId}
                src={youtubeEmbedUrl(playingVideoId)}
                title={loc(playing.title, lang)}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            </div>
            <button
              type="button"
              onClick={() => setPlayingId(null)}
              className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/60 transition-colors hover:border-white/35 hover:text-white"
            >
              {t("calendar.backToList")}
            </button>
          </div>
        ) : (
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setPlayingId(item.id)}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] text-left transition-all duration-300 hover:-translate-y-1 hover:border-[var(--f1-red)]/50"
              >
                <span className="relative block h-36 overflow-hidden">
                  <Image
                    src={youtubeThumb(resolveVideoId(item))}
                    alt={loc(item.title, lang)}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, 400px"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <PlayCircle className="h-11 w-11 text-white/85 drop-shadow-lg" />
                  </span>
                </span>
                <span className="block p-4">
                  <span className="block text-sm font-bold leading-snug">
                    {loc(item.title, lang)}
                  </span>
                  <span className="mt-1.5 block text-xs text-white/45">
                    {loc(item.note, lang)}
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
