"use client";

import { Loader2, ShoppingBag, Star, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useLang } from "@/contexts/lang-context";
import { DRIVERS, TEAMS, teamById } from "@/lib/f1/data";
import { timeAgo } from "@/lib/f1/format";
import { teamLinks } from "@/lib/f1/team-links";
import { loc } from "@/lib/f1/types";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";

type Row = {
  username: string;
  display_name: string;
  favorite_team: string | null;
  favorite_driver?: string | null;
  created_at: string;
};

const COLUMNS =
  "username, display_name, favorite_team, favorite_driver, created_at";
const COLUMNS_LEGACY = "username, display_name, favorite_team, created_at";

export function CommunityPulse() {
  const supabase = getBrowserSupabase();
  const { lang, t } = useLang();
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    const read = (columns: string) =>
      supabase
        .from(TABLES.profiles)
        .select(columns)
        .order("created_at", { ascending: false })
        .limit(300);

    let { data, error: loadError } = await read(COLUMNS);
    if (loadError) {
      ({ data, error: loadError } = await read(COLUMNS_LEGACY));
    }

    if (loadError) {
      setError(`${t("pulse.loadError")} (${loadError.message})`);
      setLoading(false);
      return;
    }
    setRows((data as unknown as Row[]) ?? []);
    setError(null);
    setLoading(false);
  }, [supabase, t]);

  useEffect(() => {
    void load();
  }, [load]);

  const counted = TEAMS.map((team) => ({
    team,
    count: rows.filter((row) => row.favorite_team === team.id).length,
  })).sort((a, b) => b.count - a.count);

  const withTeam = counted.reduce((sum, row) => sum + row.count, 0);
  const max = counted[0]?.count ?? 0;

  const byDriver = DRIVERS.filter((item) => !item.reserve)
    .map((driver) => ({
      driver,
      count: rows.filter((row) => row.favorite_driver === driver.id).length,
    }))
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count);
  const driverMax = byDriver[0]?.count ?? 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {[
          { label: t("pulse.members"), value: String(rows.length) },
          { label: t("pulse.picked"), value: String(withTeam) },
          {
            label: t("pulse.leader"),
            value: counted[0]?.count ? counted[0].team.name : "—",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl border border-white/10 bg-white/[0.03] p-4"
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
              {card.label}
            </p>
            <p className="mt-2 font-mono text-2xl font-black">{card.value}</p>
          </div>
        ))}
      </div>

      <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
        <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-white/70">
          <Users className="h-4 w-4 text-[var(--f1-red)]" />
          {t("pulse.byTeam")}
        </h2>
        <p className="mt-1.5 text-[11px] normal-case tracking-normal text-white/35">
          {t("pulse.storeHint")}
        </p>

        {loading ? (
          <p className="mt-4 flex items-center gap-2 text-sm text-white/40">
            <Loader2 className="h-4 w-4 animate-spin" />
            {t("common.loading")}
          </p>
        ) : (
          <ul className="mt-4 space-y-2">
            {counted.map(({ team, count }) => {
              const share = max ? Math.round((count / max) * 100) : 0;
              const links = teamLinks(team.id);
              return (
                <li key={team.id}>
                  <a
                    href={links?.store ?? "#"}
                    target="_blank"
                    rel="noreferrer noopener"
                    title={`${team.name} — ${t("teams.store")}`}
                    className="relative block overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-2.5 transition-colors hover:border-white/30"
                  >
                    <span
                      className="absolute inset-y-0 left-0 transition-all duration-700"
                      style={{
                        width: `${share}%`,
                        background: `linear-gradient(90deg, ${team.color}26, transparent)`,
                      }}
                    />
                    <span className="relative flex items-center gap-3">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ background: team.color }}
                      />
                      <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                        {team.name}
                      </span>
                      <ShoppingBag className="h-3.5 w-3.5 shrink-0 text-white/25" />
                      <span className="font-mono text-sm font-bold">
                        {count}
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        )}
        {error ? <p className="mt-3 text-xs text-red-400/90">{error}</p> : null}
      </section>

      {byDriver.length ? (
        <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
          <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-[0.18em] text-white/70">
            <Star className="h-4 w-4 text-[var(--f1-red)]" />
            {t("pulse.byDriver")}
          </h2>
          <p className="mt-1.5 text-[11px] normal-case tracking-normal text-white/35">
            {t("pulse.byDriverHint")}
          </p>
          <ul className="mt-4 space-y-2">
            {byDriver.slice(0, 10).map(({ driver, count }) => {
              const team = teamById(driver.teamId);
              const color = team?.color ?? "var(--f1-red)";
              const share = driverMax
                ? Math.round((count / driverMax) * 100)
                : 0;
              return (
                <li
                  key={driver.id}
                  className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] p-2.5"
                >
                  <span
                    className="absolute inset-y-0 left-0 transition-all duration-700"
                    style={{
                      width: `${share}%`,
                      background: `linear-gradient(90deg, ${color}26, transparent)`,
                    }}
                  />
                  <span className="relative flex items-center gap-3">
                    <span
                      className="h-3 w-3 shrink-0 rounded-full"
                      style={{ background: color }}
                    />
                    <span className="min-w-0 flex-1 truncate text-sm font-semibold">
                      {driver.flag} {loc(driver.name, lang)}
                    </span>
                    <span className="hidden shrink-0 text-[11px] text-white/35 sm:inline">
                      {team?.name}
                    </span>
                    <span className="font-mono text-sm font-bold">{count}</span>
                  </span>
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}

      <section className="rounded-2xl border border-white/10 bg-white/[0.02] p-4 sm:p-5">
        <h2 className="text-sm font-bold uppercase tracking-[0.18em] text-white/70">
          {t("pulse.newest")}
        </h2>
        {rows.length === 0 && !loading ? (
          <p className="mt-3 text-sm text-white/40">{t("pulse.empty")}</p>
        ) : (
          <ul className="mt-4 space-y-2">
            {rows.slice(0, 8).map((row) => {
              const team = row.favorite_team
                ? teamById(row.favorite_team)
                : undefined;
              return (
                <li
                  key={row.username}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-2.5"
                >
                  <span
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold"
                    style={{
                      background: `${team?.color ?? "var(--f1-red)"}22`,
                      color: team?.color ?? "var(--f1-accent)",
                    }}
                  >
                    {(row.display_name || row.username)
                      .slice(0, 1)
                      .toUpperCase()}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">
                      {row.display_name || row.username}
                    </span>
                    <span className="block truncate text-[11px] text-white/40">
                      {team?.name ?? t("pulse.noTeam")}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-[11px] text-white/35">
                    {timeAgo(row.created_at, lang)}
                  </span>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
