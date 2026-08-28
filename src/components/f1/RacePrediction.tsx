"use client";

import { Check, Loader2, Trophy } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { PhotoSlot } from "@/components/f1/PhotoSlot";
import { useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { DRIVERS, driverImage, nextRace, teamById } from "@/lib/f1/data";
import { formatRaceRange } from "@/lib/f1/format";
import { loc } from "@/lib/f1/types";
import { localePath } from "@/lib/i18n-site/path";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { cn } from "@/lib/utils";

const CANDIDATES = 8;

export function RacePrediction() {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const { user, configured, canWrite } = useAuth();
  const [votes, setVotes] = useState<{ option_id: string; user_id: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const race = useMemo(() => nextRace(), []);
  const pollKey = race ? `winner-r${race.round}` : null;
  const candidates = useMemo(() => DRIVERS.slice(0, CANDIDATES), []);

  const load = useCallback(async () => {
    if (!supabase || !pollKey) {
      setLoading(false);
      return;
    }
    const { data, error: loadError } = await supabase
      .from(TABLES.pollVotes)
      .select("option_id, user_id")
      .eq("poll_key", pollKey);

    if (loadError) {
      setError(`${t("poll.loadError")} (${loadError.message})`);
      setLoading(false);
      return;
    }
    setVotes(data ?? []);
    setError(null);
    setLoading(false);
  }, [supabase, pollKey, t]);

  useEffect(() => {
    void load();
  }, [load]);

  const total = votes.length;
  const myVote = user ? votes.find((row) => row.user_id === user.id) : undefined;

  const vote = async (driverId: string) => {
    if (!supabase || !user || !canWrite || !pollKey) return;
    setSaving(driverId);
    const { error: saveError } = await supabase
      .from(TABLES.pollVotes)
      .upsert(
        { poll_key: pollKey, option_id: driverId, user_id: user.id },
        { onConflict: "poll_key,user_id" },
      );
    setSaving(null);
    if (saveError) {
      setError(`${t("poll.saveError")} (${saveError.message})`);
      return;
    }
    setError(null);
    await load();
  };

  if (!race || !pollKey) return null;

  return (
    <section className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02]">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
        <div>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--f1-accent)]">
            <Trophy className="h-3.5 w-3.5" />
            {t("poll.kicker")}
          </p>
          <h2 className="mt-2 text-lg font-black">
            {race.flag} {loc(race.gp, lang)}
          </h2>
          <p className="mt-1 text-xs text-white/40">
            {formatRaceRange(race.start, race.end, lang)} · {loc(race.circuit, lang)}
          </p>
        </div>
        <span className="rounded-full border border-white/12 px-3 py-1.5 font-mono text-xs text-white/55">
          {t("poll.total", { count: total })}
        </span>
      </header>

      <div className="space-y-2 p-5">
        {loading ? (
          <p className="flex items-center gap-2 text-sm text-white/40">
            <Loader2 className="h-4 w-4 animate-spin" />
            {t("common.loading")}
          </p>
        ) : (
          candidates.map((driver) => {
            const team = teamById(driver.teamId);
            const count = votes.filter((row) => row.option_id === driver.id).length;
            const share = total ? Math.round((count / total) * 100) : 0;
            const mine = myVote?.option_id === driver.id;
            return (
              <button
                key={driver.id}
                type="button"
                disabled={!user || !canWrite || saving !== null}
                onClick={() => vote(driver.id)}
                className={cn(
                  "relative flex w-full items-center gap-3 overflow-hidden rounded-xl border p-2.5 text-left transition-all duration-300",
                  mine
                    ? "border-[var(--f1-red)] bg-[var(--f1-red)]/10"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25",
                  (!user || !canWrite) && "cursor-not-allowed opacity-70",
                )}
              >
                <span
                  className="absolute inset-y-0 left-0 transition-all duration-700"
                  style={{
                    width: `${share}%`,
                    background: `linear-gradient(90deg, ${team?.color ?? "var(--f1-red)"}26, transparent)`,
                  }}
                />
                <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg">
                  <PhotoSlot
                    imageKey={`driver:${driver.id}`}
                    src={driverImage(driver.id)}
                    alt={loc(driver.name, lang)}
                    sizes="40px"
                    color={team?.color ?? "var(--f1-red)"}
                    badge={driver.shortName}
                  />
                </span>
                <span className="relative min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">
                    {driver.flag} {loc(driver.name, lang)}
                  </span>
                  <span className="block truncate text-[11px] text-white/40">
                    {team?.name}
                  </span>
                </span>
                <span className="relative flex shrink-0 items-center gap-2">
                  {mine ? (
                    <Check className="h-4 w-4 text-[var(--f1-accent)]" />
                  ) : null}
                  <span className="font-mono text-sm font-bold">{share}%</span>
                  <span className="w-8 text-right font-mono text-[11px] text-white/35">
                    {count}
                  </span>
                </span>
              </button>
            );
          })
        )}
      </div>

      <footer className="border-t border-white/10 p-5 pt-4">
        {!configured ? (
          <p className="text-xs text-amber-300/80">{t("supabase.missingShort")}</p>
        ) : !user ? (
          <p className="text-xs text-white/45">
            <Link
              href={localePath(lang, "/login")}
              className="font-semibold text-[var(--f1-accent)] hover:underline"
            >
              {t("nav.login")}
            </Link>{" "}
            — {t("poll.needAuth")}
          </p>
        ) : (
          <p className="text-xs text-white/40">
            {myVote ? t("poll.changeHint") : t("poll.voteHint")}
          </p>
        )}
        {error ? <p className="mt-2 text-xs text-red-400/90">{error}</p> : null}
      </footer>
    </section>
  );
}
