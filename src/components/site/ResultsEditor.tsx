"use client";

import { AlertTriangle, Check, Loader2, RotateCcw, Save } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CustomSelect, type SelectOption } from "@/components/ui/CustomSelect";
import { useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { CALENDAR, DRIVERS, teamById } from "@/lib/f1/data";
import type { ClassificationRow, RaceStatus, RoundResult } from "@/lib/f1/season";
import { useSeason } from "@/lib/f1/season-client";
import { loc } from "@/lib/f1/types";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { cn } from "@/lib/utils";

const STATUSES: RaceStatus[] = ["finished", "dnf", "dns", "dsq"];
const POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1];

type Draft = {
  driverId: string;
  position: string;
  status: RaceStatus;
  grid: string;
  points: string;
};

function toDraft(result: RoundResult | undefined): Draft[] {
  const rows = result?.classification ?? [];
  const known = new Set(rows.map((row) => row.driverId));
  const extra = DRIVERS.filter((driver) => !known.has(driver.id)).map(
    (driver) => ({
      driverId: driver.id,
      position: "",
      status: "dns" as RaceStatus,
      grid: "",
      points: "0",
    }),
  );

  return [
    ...rows.map((row) => ({
      driverId: row.driverId,
      position: row.position ? String(row.position) : "",
      status: row.status,
      grid: String(row.grid),
      points: String(row.points),
    })),
    ...extra,
  ];
}

export function ResultsEditor() {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const { user, isAdmin } = useAuth();
  const season = useSeason();

  const [round, setRound] = useState(() => {
    const today = new Date().toISOString().slice(0, 10);
    const past = CALENDAR.filter((race) => race.end < today);
    return past[past.length - 1]?.round ?? 1;
  });
  const [draft, setDraft] = useState<Draft[]>([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const current = season.rounds[round];
  const source = season.sources[round] ?? "snapshot";
  const conflict = season.conflicts.includes(round);

  useEffect(() => {
    setDraft(toDraft(current));
    setMessage(null);
    setError(null);
    // Перезбираємо чернетку лише при зміні етапу або приході свіжих даних.
  }, [current]);

  const roundOptions: SelectOption[] = useMemo(
    () =>
      CALENDAR.map((race) => ({
        value: String(race.round),
        label: `${race.round}. ${loc(race.gp, lang)}`,
        hint: season.sources[race.round] === "manual" ? "✎" : undefined,
      })),
    [lang, season.sources],
  );

  const update = (driverId: string, patch: Partial<Draft>) => {
    setDraft((prev) =>
      prev.map((row) => (row.driverId === driverId ? { ...row, ...patch } : row)),
    );
  };

  /** Очки за місцем — щоб не набивати їх руками. */
  const fillPoints = () => {
    setDraft((prev) =>
      prev.map((row) => {
        if (row.status !== "finished") return { ...row, points: "0" };
        const position = Number(row.position);
        const points = position >= 1 && position <= 10 ? POINTS[position - 1] : 0;
        return { ...row, points: String(points) };
      }),
    );
  };

  const save = async () => {
    if (!supabase || !user || !isAdmin) return;
    setSaving(true);
    setError(null);

    const classification: ClassificationRow[] = draft
      .filter((row) => row.position !== "" || row.status !== "dns")
      .map((row) => ({
        driverId: row.driverId,
        position: row.status === "finished" ? Number(row.position) || null : null,
        status: row.status,
        grid: Number(row.grid) || 0,
        laps: 0,
        points: Number(row.points) || 0,
        gap: null,
        reason: { uk: "Введено вручну", en: "Entered manually" },
      }))
      .sort((a, b) => (a.position ?? 99) - (b.position ?? 99));

    const payload: RoundResult = {
      round,
      laps: current?.laps ?? 0,
      pole: classification.find((row) => row.grid === 1)?.driverId ?? null,
      fastestLap: current?.fastestLap ?? null,
      classification,
      sprint: current?.sprint ?? null,
    };

    const { error: saveError } = await supabase
      .from(TABLES.raceOverrides)
      .upsert(
        { round, season: 2026, payload, updated_by: user.id, updated_at: new Date().toISOString() },
        { onConflict: "round" },
      );

    setSaving(false);
    if (saveError) {
      setError(`${t("results.saveError")} (${saveError.message})`);
      return;
    }
    setMessage(t("results.saved"));
  };

  const drop = async () => {
    if (!supabase || !isAdmin) return;
    setSaving(true);
    const { error: dropError } = await supabase
      .from(TABLES.raceOverrides)
      .delete()
      .eq("round", round);
    setSaving(false);
    if (dropError) {
      setError(`${t("results.dropError")} (${dropError.message})`);
      return;
    }
    setMessage(t("results.dropped"));
  };

  if (!isAdmin) return null;

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/70">
            {t("results.title")}
          </h2>
          <p className="mt-2 max-w-xl text-xs leading-relaxed text-white/45">
            {t("results.lead")}
          </p>
        </div>
        <CustomSelect
          options={roundOptions}
          value={String(round)}
          onChange={(value) => setRound(Number(value))}
          label={t("results.round")}
          className="w-full sm:w-72"
        />
      </header>

      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
        <span
          className={cn(
            "rounded-full border px-3 py-1 font-semibold",
            source === "manual"
              ? "border-amber-400/50 bg-amber-400/10 text-amber-300"
              : "border-white/15 text-white/45",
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
        {conflict ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 bg-amber-400/10 px-3 py-1 font-semibold text-amber-300">
            <AlertTriangle className="h-3.5 w-3.5" />
            {t("results.conflict")}
          </span>
        ) : null}
        {season.loading ? (
          <span className="inline-flex items-center gap-1.5 text-white/35">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            {t("common.loading")}
          </span>
        ) : null}
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full min-w-[560px] text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-[10px] uppercase tracking-[0.16em] text-white/35">
              <th className="p-2.5 font-medium">{t("race.driver")}</th>
              <th className="p-2.5 font-medium">{t("race.pos")}</th>
              <th className="p-2.5 font-medium">{t("race.grid")}</th>
              <th className="p-2.5 font-medium">{t("results.status")}</th>
              <th className="p-2.5 text-right font-medium">{t("common.points")}</th>
            </tr>
          </thead>
          <tbody>
            {draft.map((row) => {
              const driver = DRIVERS.find((item) => item.id === row.driverId);
              const team = driver ? teamById(driver.teamId) : undefined;
              return (
                <tr
                  key={row.driverId}
                  className="border-b border-white/[0.06] last:border-0"
                >
                  <td className="p-2.5">
                    <span className="flex items-center gap-2">
                      <span
                        className="h-4 w-1 shrink-0 rounded-full"
                        style={{ background: team?.color ?? "var(--f1-red)" }}
                      />
                      <span className="font-semibold">
                        {driver ? loc(driver.name, lang) : row.driverId}
                      </span>
                    </span>
                  </td>
                  <td className="p-2.5">
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={row.position}
                      onChange={(event) =>
                        update(row.driverId, { position: event.target.value })
                      }
                      className="w-16 rounded border border-white/12 bg-white/[0.03] px-2 py-1 font-mono text-sm outline-none focus:border-[var(--f1-red)]"
                    />
                  </td>
                  <td className="p-2.5">
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={row.grid}
                      onChange={(event) =>
                        update(row.driverId, { grid: event.target.value })
                      }
                      className="w-16 rounded border border-white/12 bg-white/[0.03] px-2 py-1 font-mono text-sm outline-none focus:border-[var(--f1-red)]"
                    />
                  </td>
                  <td className="p-2.5">
                    <div className="flex flex-wrap gap-1">
                      {STATUSES.map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => update(row.driverId, { status })}
                          className={cn(
                            "rounded border px-2 py-1 text-[10px] font-bold uppercase transition-colors",
                            row.status === status
                              ? "border-[var(--f1-red)] bg-[var(--f1-red)] text-white"
                              : "border-white/12 text-white/45 hover:text-white",
                          )}
                        >
                          {status === "finished" ? "FIN" : status.toUpperCase()}
                        </button>
                      ))}
                    </div>
                  </td>
                  <td className="p-2.5 text-right">
                    <input
                      type="number"
                      min={0}
                      max={50}
                      value={row.points}
                      onChange={(event) =>
                        update(row.driverId, { points: event.target.value })
                      }
                      className="w-16 rounded border border-white/12 bg-white/[0.03] px-2 py-1 text-right font-mono text-sm outline-none focus:border-[var(--f1-red)]"
                    />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={fillPoints}
          className="rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/65 transition-colors hover:border-white/35 hover:text-white"
        >
          {t("results.fillPoints")}
        </button>
        <button
          type="button"
          onClick={save}
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--f1-red)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:brightness-110 disabled:opacity-50"
        >
          <Save className="h-3.5 w-3.5" />
          {t("common.save")}
        </button>
        {source === "manual" ? (
          <button
            type="button"
            onClick={drop}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-white/65 transition-colors hover:border-[var(--f1-red)] hover:text-white disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            {t("results.drop")}
          </button>
        ) : null}
        {message ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-emerald-400">
            <Check className="h-3.5 w-3.5" />
            {message}
          </span>
        ) : null}
      </div>

      {error ? <p className="mt-3 text-xs text-red-400/90">{error}</p> : null}
    </section>
  );
}
