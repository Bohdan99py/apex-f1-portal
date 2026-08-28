"use client";

import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { getBrowserSupabase } from "@/lib/supabase/client";
import { TABLES } from "@/lib/supabase/tables";
import { type RoundResult, SEASON_RESULTS } from "./season";

/**
 * Звідки взявся результат конкретного етапу.
 *  snapshot — знімок у репозиторії (npm run f1:sync), працює завжди й миттєво;
 *  api      — свіжі дані з відкритого джерела через /api/f1/season;
 *  manual   — ручна правка адміна, вона головніша за все.
 */
export type RoundSource = "snapshot" | "api" | "manual";

export type SeasonState = {
  rounds: Record<number, RoundResult>;
  sources: Record<number, RoundSource>;
  /** Етапи, де ручна правка розходиться з API — адміну є що звірити. */
  conflicts: number[];
  fetchedAt: string | null;
  loading: boolean;
};

const SeasonContext = createContext<SeasonState>({
  rounds: SEASON_RESULTS,
  sources: {},
  conflicts: [],
  fetchedAt: null,
  loading: false,
});

type OverrideRow = {
  round: number;
  payload: RoundResult;
};

function sameResult(a: RoundResult, b: RoundResult): boolean {
  const key = (result: RoundResult) =>
    result.classification
      .map((row) => `${row.driverId}:${row.position ?? "x"}:${row.points}`)
      .sort()
      .join("|");
  return key(a) === key(b);
}

export function SeasonProvider({ children }: { children: ReactNode }) {
  const supabase = useMemo(() => getBrowserSupabase(), []);
  const [live, setLive] = useState<Record<number, RoundResult>>({});
  const [manual, setManual] = useState<Record<number, RoundResult>>({});
  const [fetchedAt, setFetchedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    // Свіжі результати. Якщо джерело недоступне — лишаємось на знімку.
    fetch("/api/f1/season")
      .then((response) => response.json())
      .then((data) => {
        if (!active || !data.ok) return;
        setLive(data.rounds ?? {});
        setFetchedAt(data.fetchedAt ?? null);
      })
      .catch(() => undefined)
      .finally(() => {
        if (active) setLoading(false);
      });

    // Ручні правки адміна.
    if (supabase) {
      supabase
        .from(TABLES.raceOverrides)
        .select("round, payload")
        .then(({ data }) => {
          if (!active || !data) return;
          const rows = data as OverrideRow[];
          setManual(
            Object.fromEntries(rows.map((row) => [row.round, row.payload])),
          );
        });
    }

    return () => {
      active = false;
    };
  }, [supabase]);

  const value = useMemo<SeasonState>(() => {
    const rounds: Record<number, RoundResult> = { ...SEASON_RESULTS };
    const sources: Record<number, RoundSource> = {};
    const conflicts: number[] = [];

    for (const round of Object.keys(rounds).map(Number)) {
      sources[round] = "snapshot";
    }
    for (const [round, result] of Object.entries(live)) {
      rounds[Number(round)] = result;
      sources[Number(round)] = "api";
    }
    for (const [key, result] of Object.entries(manual)) {
      const round = Number(key);
      const fromApi = live[round];
      if (fromApi && !sameResult(fromApi, result)) conflicts.push(round);
      rounds[round] = result;
      sources[round] = "manual";
    }

    return { rounds, sources, conflicts, fetchedAt, loading };
  }, [live, manual, fetchedAt, loading]);

  return (
    <SeasonContext.Provider value={value}>{children}</SeasonContext.Provider>
  );
}

export function useSeason(): SeasonState {
  return useContext(SeasonContext);
}

/** Результат етапу з урахуванням ручних правок і свіжих даних. */
export function useRound(round: number): {
  result: RoundResult | undefined;
  source: RoundSource;
} {
  const season = useSeason();
  return {
    result: season.rounds[round],
    source: season.sources[round] ?? "snapshot",
  };
}
