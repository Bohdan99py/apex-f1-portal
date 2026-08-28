"use client";

import { Loader2, Lock } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { useAuth } from "@/contexts/auth-context";
import { useLang } from "@/contexts/lang-context";
import {
  type AchievementTier,
  achievementProgress,
  fanLevel,
  fanScore,
  nextLevel,
} from "@/lib/f1/achievements";
import { useFanStats } from "@/lib/f1/fan-stats";
import { loc } from "@/lib/f1/types";
import type { DictKey } from "@/lib/i18n-site/dict";
import { localePath } from "@/lib/i18n-site/path";
import { cn } from "@/lib/utils";

const TIER_KEY: Record<AchievementTier, DictKey> = {
  bronze: "ach.tierBronze",
  silver: "ach.tierSilver",
  gold: "ach.tierGold",
};

const TIER_STYLE: Record<AchievementTier, string> = {
  bronze: "border-amber-700/50 text-amber-500/90",
  silver: "border-slate-300/40 text-slate-200/80",
  gold: "border-amber-300/60 text-amber-300",
};

const TIER_GLOW: Record<AchievementTier, string> = {
  bronze: "from-amber-700/25",
  silver: "from-slate-300/20",
  gold: "from-amber-300/30",
};

export function AchievementsBoard({ compact = false }: { compact?: boolean }) {
  const { lang, t } = useLang();
  const { user, profile } = useAuth();
  const { stats, loading } = useFanStats(user?.id, {
    hasTeam: Boolean(profile?.favorite_team),
    hasBio: Boolean(profile?.bio?.trim()),
    joinedAt: user?.created_at,
  });

  const rows = useMemo(() => achievementProgress(stats), [stats]);
  const score = fanScore(rows);
  const level = fanLevel(score);
  const upcoming = nextLevel(score);
  const done = rows.filter((row) => row.done).length;

  if (!user) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 text-sm text-white/55">
        {t("ach.needAuth")}{" "}
        <Link
          href={localePath(lang, "/login")}
          className="font-semibold text-[var(--f1-accent)] hover:underline"
        >
          {t("nav.login")}
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-5">
        <span
          className={cn(
            "pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-gradient-to-br to-transparent blur-2xl",
            TIER_GLOW[level.id === "champion" ? "gold" : "silver"],
          )}
        />
        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--f1-accent)]">
              {t("ach.level")}
            </p>
            <h2 className="mt-1.5 text-2xl font-black">
              {loc(level.title, lang)}
            </h2>
            <p className="mt-1 text-xs text-white/40">
              {t("ach.done", { done, total: rows.length })}
              {upcoming
                ? ` · ${t("ach.next", {
                    title: loc(upcoming.title, lang),
                    points: upcoming.from - score,
                  })}`
                : ` · ${t("ach.maxLevel")}`}
            </p>
          </div>
          <div className="text-right">
            <p className="font-mono text-4xl font-black text-[var(--f1-red)]">
              {score}
            </p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-white/35">
              {t("ach.score")}
            </p>
          </div>
        </div>

        {upcoming ? (
          <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
            <span
              className="block h-full rounded-full bg-gradient-to-r from-[var(--f1-red)] to-[var(--f1-accent)] transition-all duration-700"
              style={{
                width: `${Math.min(Math.round((score / upcoming.from) * 100), 100)}%`,
              }}
            />
          </div>
        ) : null}
      </header>

      {!compact ? (
        <>
          <p className="text-xs leading-relaxed text-white/35">
            {t("ach.lead")}
          </p>

          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { key: "ach.statComments" as DictKey, value: stats.comments },
              { key: "ach.statChat" as DictKey, value: stats.chatMessages },
              { key: "ach.statLikesGiven" as DictKey, value: stats.likesGiven },
              {
                key: "ach.statLikesReceived" as DictKey,
                value: stats.likesReceived,
              },
              { key: "ach.statVotes" as DictKey, value: stats.votes },
              { key: "ach.statDays" as DictKey, value: stats.daysHere },
            ].map((cell) => (
              <div
                key={cell.key}
                className="rounded-xl border border-white/10 bg-white/[0.02] p-3"
              >
                <dt className="text-[10px] uppercase tracking-[0.14em] text-white/30">
                  {t(cell.key)}
                </dt>
                <dd className="mt-1 font-mono text-xl font-black">
                  {cell.value}
                </dd>
              </div>
            ))}
          </dl>
        </>
      ) : null}

      {loading ? (
        <p className="flex items-center gap-2 text-sm text-white/40">
          <Loader2 className="h-4 w-4 animate-spin" />
          {t("common.loading")}
        </p>
      ) : null}

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row, index) => (
          <li
            key={row.achievement.id}
            style={{ animationDelay: `${Math.min(index, 9) * 40}ms` }}
            className={cn(
              "animate-rise-in relative overflow-hidden rounded-2xl border p-4 transition-colors",
              row.done
                ? "border-white/20 bg-white/[0.05]"
                : "border-white/8 bg-white/[0.02]",
            )}
          >
            <div className="flex items-start gap-3">
              <span
                className={cn(
                  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xl",
                  row.done
                    ? TIER_STYLE[row.achievement.tier]
                    : "border-white/10 text-white/25",
                )}
              >
                {row.done ? (
                  row.achievement.emoji
                ) : (
                  <Lock className="h-4 w-4" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={cn(
                    "text-sm font-black",
                    !row.done && "text-white/55",
                  )}
                >
                  {loc(row.achievement.title, lang)}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-white/40">
                  {loc(row.achievement.text, lang)}
                </p>
              </div>
              <span
                className={cn(
                  "shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em]",
                  TIER_STYLE[row.achievement.tier],
                  !row.done && "opacity-40",
                )}
              >
                {t(TIER_KEY[row.achievement.tier])}
              </span>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/8">
                <span
                  className={cn(
                    "block h-full rounded-full transition-all duration-700",
                    row.done ? "bg-emerald-400/70" : "bg-[var(--f1-red)]/60",
                  )}
                  style={{ width: `${row.percent}%` }}
                />
              </span>
              <span className="shrink-0 font-mono text-[11px] text-white/35">
                {row.value}/{row.achievement.goal}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
