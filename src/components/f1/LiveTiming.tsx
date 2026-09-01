"use client";

import { Loader2, Radio, RefreshCw, Timer } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { Countdown } from "@/components/f1/Countdown";
import { useLang } from "@/contexts/lang-context";
import { CALENDAR } from "@/lib/f1/data";
import type { LiveTiming as Timing } from "@/lib/f1/openf1";
import { loc } from "@/lib/f1/types";
import { localePath } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

const POLL_MS = 20_000;

const COMPOUND_COLORS: Record<string, string> = {
  SOFT: "#ff3333",
  MEDIUM: "#ffd233",
  HARD: "#f0f0f0",
  INTERMEDIATE: "#3ecf4c",
  WET: "#3b8fe0",
};

function lapTime(seconds: number | null): string {
  if (!seconds) return "—";
  const minutes = Math.floor(seconds / 60);
  const rest = seconds - minutes * 60;
  return `${minutes}:${rest.toFixed(3).padStart(6, "0")}`;
}

export function LiveTiming() {
  const { lang, t } = useLang();
  const [data, setData] = useState<Timing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      const response = await fetch("/api/f1/timing");
      const payload = await response.json();
      if (!payload.ok) {
        setError(payload.error ?? t("live.error"));
        return;
      }
      setData(payload as Timing);
      setError(null);
    } catch (fetchError) {
      setError(
        fetchError instanceof Error ? fetchError.message : t("live.error"),
      );
    } finally {
      setLoading(false);
    }
  }, [t]);

  useEffect(() => {
    void load();
  }, [load]);

  // Опитуємо джерело лише коли сесія справді йде — інакше немає що оновлювати.
  useEffect(() => {
    if (!data?.live) return;
    const timer = setInterval(() => void load(), POLL_MS);
    return () => clearInterval(timer);
  }, [data?.live, load]);

  const nextRace = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return CALENDAR.find((race) => race.end >= today);
  }, []);

  if (loading) {
    return (
      <p className="flex items-center gap-2 text-sm text-white/40">
        <Loader2 className="h-4 w-4 animate-spin" />
        {t("common.loading")}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
        <div>
          <p
            className={cn(
              "inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em]",
              data?.live ? "text-[var(--f1-accent)]" : "text-white/35",
            )}
          >
            <Radio
              className={cn("h-3.5 w-3.5", data?.live && "animate-pulse-red")}
            />
            {data?.live ? t("live.onAir") : t("live.offAir")}
          </p>
          <h2 className="mt-2 text-lg font-black">
            {data?.session
              ? `${data.session.name}${data.session.circuit ? ` · ${data.session.circuit}` : ""}`
              : t("live.noSession")}
          </h2>
          {data?.updatedAt ? (
            <p className="mt-1 font-mono text-[11px] text-white/35">
              {t("live.updated")} {data.updatedAt.slice(11, 19)} UTC
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => void load()}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/65 transition-colors hover:border-[var(--f1-red)] hover:text-white"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {t("live.refresh")}
        </button>
      </header>

      {!data?.live && nextRace ? (
        <section className="space-y-3 rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
          <p className="text-sm text-white/50">
            {t("live.nextUp")}{" "}
            <Link
              href={localePath(lang, `/races/${nextRace.round}`)}
              className="font-semibold text-white/85 hover:underline"
            >
              {nextRace.flag} {loc(nextRace.gp, lang)}
            </Link>
          </p>
          <Countdown
            target={`${nextRace.start}T12:00:00Z`}
            labelKey="countdown.firstSession"
          />
        </section>
      ) : null}

      {data && data.rows.length > 0 ? (
        <section>
          <h3 className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
            <Timer className="h-3.5 w-3.5 text-[var(--f1-red)]" />
            {t("live.order")}
          </h3>
          <ol className="mt-3 space-y-1.5">
            {data.rows.map((row) => (
              <li
                key={row.driverNumber}
                className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-2.5"
              >
                <span className="w-7 text-center font-mono text-lg font-black text-white/75">
                  {row.position}
                </span>
                <span
                  className="h-6 w-1 shrink-0 rounded-full"
                  style={{ background: row.colour }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-bold">
                    {row.acronym}
                    <span className="ml-2 font-normal text-white/45">
                      {row.name}
                    </span>
                  </span>
                  <span className="block truncate text-[11px] text-white/35">
                    {row.team}
                  </span>
                </span>

                {row.compound ? (
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-black"
                    style={{
                      borderColor: COMPOUND_COLORS[row.compound] ?? "#888",
                      color: COMPOUND_COLORS[row.compound] ?? "#888",
                    }}
                    title={row.compound}
                  >
                    {row.compound.slice(0, 1)}
                  </span>
                ) : null}

                <span className="hidden w-16 shrink-0 text-right font-mono text-xs text-white/45 sm:block">
                  {row.stintLaps ? `${row.stintLaps} ${t("live.laps")}` : "—"}
                </span>
                <span className="w-20 shrink-0 text-right font-mono text-xs text-white/70">
                  {lapTime(row.lastLap)}
                </span>
                <span className="hidden w-10 shrink-0 text-right font-mono text-xs text-white/35 sm:block">
                  {row.pitStops ? `${row.pitStops}×` : "—"}
                </span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-[11px] text-white/30">{t("live.columns")}</p>
        </section>
      ) : null}

      {data && data.messages.length > 0 ? (
        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40">
            {t("live.control")}
          </h3>
          <ul className="mt-3 space-y-2">
            {data.messages.map((message) => (
              <li
                key={`${message.date}-${message.text}`}
                className="flex gap-3 text-sm text-white/60"
              >
                <span className="shrink-0 font-mono text-[11px] text-white/30">
                  {message.date.slice(11, 16)}
                </span>
                <span>{message.text}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {error ? (
        <p className="rounded-xl border border-white/10 bg-white/[0.03] p-4 text-sm text-white/45">
          {t("live.error")} ({error})
        </p>
      ) : null}

      <p className="text-[11px] leading-relaxed text-white/30">
        {t("live.note")}
      </p>
    </div>
  );
}
