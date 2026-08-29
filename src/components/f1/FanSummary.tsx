"use client";

import { Check, Loader2, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import { achievementProgress } from "@/lib/f1/achievements";
import { CALENDAR, driverById, normalizeTeamId, teamById } from "@/lib/f1/data";
import { useFanStats } from "@/lib/f1/fan-stats";
import {
  type PredictionRow,
  scorePredictions,
  WINNER_POLL_PREFIX,
} from "@/lib/f1/predictions";
import { useSeason } from "@/lib/f1/season-client";
import { loc } from "@/lib/f1/types";
import type { Lang } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

type Vote = { poll_key: string; option_id: string };

function driverLabel(id: string, lang: Lang): string {
  const driver = driverById(id);
  return driver ? `${driver.flag} ${loc(driver.name, lang)}` : id;
}

function PredictionLine({ row, lang }: { row: PredictionRow; lang: Lang }) {
  const { t } = useLang();
  const race = CALENDAR.find((item) => item.round === row.round);

  return (
    <li className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
      <span className="font-mono text-[11px] text-white/30">R{row.round}</span>
      <span className="min-w-0 flex-1 truncate text-sm font-semibold">
        {race ? `${race.flag} ${loc(race.gp, lang)}` : `Round ${row.round}`}
      </span>
      <span className="text-xs text-white/45">
        {driverLabel(row.pick, lang)}
      </span>
      {row.correct === null ? (
        <span className="rounded-full border border-white/12 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-white/35">
          {t("summary.pending")}
        </span>
      ) : row.correct ? (
        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
          <Check className="h-3.5 w-3.5" />
          {t("summary.hit")}
        </span>
      ) : (
        <span className="inline-flex items-center gap-1 text-xs text-white/35">
          <X className="h-3.5 w-3.5" />
          {row.winner ? driverLabel(row.winner, lang) : t("summary.miss")}
        </span>
      )}
    </li>
  );
}

export function FanSummary() {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const { user, profile } = useAuth();
  const { rounds } = useSeason();
  const [votes, setVotes] = useState<Vote[]>([]);
  const [loading, setLoading] = useState(true);

  const { stats } = useFanStats(user?.id, {
    hasTeam: Boolean(profile?.favorite_team),
    hasBio: Boolean(profile?.bio?.trim()),
    joinedAt: user?.created_at,
  });

  useEffect(() => {
    if (!supabase || !user) {
      setLoading(false);
      return;
    }
    let active = true;
    supabase
      .from(TABLES.pollVotes)
      .select("poll_key, option_id")
      .eq("user_id", user.id)
      .like("poll_key", `${WINNER_POLL_PREFIX}%`)
      .then(({ data }) => {
        if (!active) return;
        setVotes((data ?? []) as Vote[]);
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [supabase, user]);

  const score = useMemo(() => scorePredictions(votes, rounds), [votes, rounds]);
  const achievements = useMemo(() => achievementProgress(stats), [stats]);
  const earned = achievements.filter((row) => row.done).length;
  const team = profile?.favorite_team
    ? teamById(normalizeTeamId(profile.favorite_team))
    : undefined;
  const favourite = profile?.favorite_driver
    ? driverById(profile.favorite_driver)
    : undefined;
  const favouriteTeam = favourite ? teamById(favourite.teamId) : undefined;

  if (!user) return null;

  const tiles = [
    { label: t("summary.predictions"), value: String(score.made) },
    {
      label: t("summary.accuracy"),
      value: score.accuracy === null ? "—" : `${score.accuracy}%`,
      hint: t("summary.accuracyHint", {
        correct: score.correct,
        resolved: score.resolved,
      }),
    },
    { label: t("ach.statChat"), value: String(stats.chatMessages) },
    { label: t("ach.statComments"), value: String(stats.comments) },
    { label: t("ach.statLikesReceived"), value: String(stats.likesReceived) },
    {
      label: t("ach.title"),
      value: `${earned}/${achievements.length}`,
    },
  ];

  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-white/70">
          {t("summary.title")}
        </h2>
        <div className="flex flex-wrap items-center gap-2">
          {team ? (
            <span
              className="rounded-full border px-3 py-1 text-xs font-semibold"
              style={{
                borderColor: `${team.color}55`,
                color: team.color,
                background: `${team.color}12`,
              }}
            >
              {team.name}
            </span>
          ) : null}
          {favourite ? (
            <span
              className="rounded-full border px-3 py-1 text-xs font-semibold"
              style={{
                borderColor: `${favouriteTeam?.color ?? "var(--f1-red)"}55`,
                color: favouriteTeam?.color ?? "var(--f1-accent)",
                background: `${favouriteTeam?.color ?? "var(--f1-red)"}12`,
              }}
            >
              {favourite.flag} {loc(favourite.name, lang)}
            </span>
          ) : null}
        </div>
      </div>

      <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {tiles.map((tile) => (
          <div
            key={tile.label}
            className="rounded-xl border border-white/10 bg-white/[0.02] p-4"
          >
            <dt className="text-[10px] uppercase tracking-[0.16em] text-white/35">
              {tile.label}
            </dt>
            <dd className="mt-1.5 font-mono text-2xl font-black">
              {tile.value}
            </dd>
            {tile.hint ? (
              <p className="mt-1 text-[11px] text-white/30">{tile.hint}</p>
            ) : null}
          </div>
        ))}
      </dl>

      <h3 className="mt-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/40">
        {t("summary.history")}
      </h3>

      {loading ? (
        <p className="mt-3 flex items-center gap-2 text-sm text-white/40">
          <Loader2 className="h-4 w-4 animate-spin" />
          {t("common.loading")}
        </p>
      ) : score.rows.length ? (
        <ul className="mt-3 space-y-2">
          {score.rows.slice(0, 6).map((row) => (
            <PredictionLine key={row.round} row={row} lang={lang} />
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-white/45">
          {t("summary.empty")}{" "}
          <Link
            href={localePath(lang, "/community/predictions")}
            prefetch={false}
            className="font-semibold text-[var(--f1-accent)] hover:underline"
          >
            {t("summary.emptyCta")}
          </Link>
        </p>
      )}
    </section>
  );
}
