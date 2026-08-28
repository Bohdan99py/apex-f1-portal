import "server-only";
import { RACE_CALENDAR } from "./calendar";
import type { ClassificationRow, RoundResult, SprintRow } from "./season";
import type { Localized } from "./types";

const BASE = "https://api.jolpi.ca/ergast/f1";
const SEASON = 2026;
const UA = "ApexF1Portal/1.0 (https://github.com/Bohdan99py/apex-f1-portal)";

/** Скільки чекати після гонки, перш ніж питати API. Раніше результатів там немає. */
const RESULTS_DELAY_MS = 3 * 60 * 60 * 1000;

const HOUR = 3600;

/**
 * Скільки секунд тримати відповідь у кеші.
 *
 * Розклад сезону відомий наперед, тому немає сенсу смикати API постійно:
 *  - до «гонка + 3 години» кеш живе рівно до цього моменту;
 *  - півтори доби після гонки — оновлення щогодини (результати інколи
 *    уточнюють: штрафи, дискваліфікації після техконтролю);
 *  - у решту часу — раз на добу.
 */
export function refreshSeconds(now = new Date()): number {
  const times = RACE_CALENDAR.map((race) => {
    const session = race.sessions.find((item) => item.id === "race");
    const iso = session?.time
      ? `${session.date}T${session.time}`
      : `${race.date}T14:00:00Z`;
    return new Date(iso).getTime() + RESULTS_DELAY_MS;
  }).sort((a, b) => a - b);

  const current = now.getTime();
  const upcoming = times.find((time) => time > current);
  const lastPassed = [...times].reverse().find((time) => time <= current);

  if (lastPassed && current - lastPassed < 36 * 60 * 60 * 1000) {
    return HOUR;
  }
  if (upcoming) {
    const untilResults = Math.ceil((upcoming - current) / 1000);
    return Math.min(Math.max(untilResults, 5 * 60), 24 * HOUR);
  }
  return 24 * HOUR;
}

/** Момент, коли кеш оновиться наступного разу — показуємо його адміну. */
export function nextRefreshAt(now = new Date()): string {
  return new Date(now.getTime() + refreshSeconds(now) * 1000).toISOString();
}

type ApiResult = {
  round: string;
  Results?: {
    positionText: string;
    position: string;
    points: string;
    grid: string;
    laps: string;
    status: string;
    Driver: { driverId: string };
    Time?: { time: string };
    FastestLap?: { rank: string };
  }[];
  SprintResults?: {
    position: string;
    points: string;
    Driver: { driverId: string };
  }[];
  QualifyingResults?: { Driver: { driverId: string } }[];
};

// У проєкті свої id — ті самі мапи, що в scripts/f1-sync.py.
const DRIVER_IDS: Record<string, string> = {
  max_verstappen: "verstappen",
  arvid_lindblad: "lindblad",
};

function ourDriver(id: string): string {
  return DRIVER_IDS[id] ?? id;
}

const STATUS_UK: Record<string, string> = {
  Finished: "Фініш",
  Disqualified: "Дискваліфікація",
  Accident: "Аварія",
  Collision: "Зіткнення",
  Engine: "Двигун",
  "Power Unit": "Силовий агрегат",
  Gearbox: "Коробка передач",
  Hydraulics: "Гідравліка",
  Brakes: "Гальма",
  Suspension: "Підвіска",
  Electrical: "Електрика",
  Overheating: "Перегрів",
  Puncture: "Прокол",
  Retired: "Зійшов",
  Withdrew: "Знявся",
  "Did not start": "Не стартував",
};

function reason(status: string): Localized {
  if (STATUS_UK[status]) return { uk: STATUS_UK[status], en: status };
  const lap = status.match(/^\+(\d+) Lap/);
  if (lap) return { uk: `+${lap[1]} кола позаду`, en: status };
  return { uk: status, en: status };
}

function classify(positionText: string, status: string) {
  if (positionText === "R") return "dnf" as const;
  if (positionText === "D") return "dsq" as const;
  if (["W", "N", "F", "E"].includes(positionText)) return "dns" as const;
  if (status === "Did not start") return "dns" as const;
  return "finished" as const;
}

async function pull(path: string, revalidate: number): Promise<ApiResult[]> {
  const races: ApiResult[] = [];
  let offset = 0;
  let total: number | null = null;

  while (total === null || offset < total) {
    // Jolpica ріже limit до 100 незалежно від запиту — тому сторінками.
    const response = await fetch(
      `${BASE}/${SEASON}/${path}.json?limit=100&offset=${offset}`,
      {
        headers: { "User-Agent": UA, Accept: "application/json" },
        next: { revalidate },
      },
    );
    if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);

    const payload = await response.json();
    total = Number(payload.MRData.total);
    races.push(...(payload.MRData.RaceTable.Races ?? []));
    offset += 100;
  }
  return races;
}

function mergeByRound(races: ApiResult[], key: keyof ApiResult) {
  const merged = new Map<number, ApiResult>();
  for (const race of races) {
    const round = Number(race.round);
    const current = merged.get(round) ?? { ...race, [key]: [] };
    const list = (current[key] ?? []) as unknown[];
    merged.set(round, {
      ...current,
      [key]: [...list, ...((race[key] ?? []) as unknown[])],
    } as ApiResult);
  }
  return merged;
}

export type LiveSeason = {
  fetchedAt: string;
  nextRefreshAt: string;
  rounds: Record<number, RoundResult>;
};

/** Тягне сезон з API. Кеш Next тримає відповідь стільки, скільки скаже refreshSeconds. */
export async function fetchLiveSeason(): Promise<LiveSeason> {
  const revalidate = refreshSeconds();
  const [results, sprints, qualifying] = await Promise.all([
    pull("results", revalidate),
    pull("sprint", revalidate),
    pull("qualifying", revalidate),
  ]);

  const byRound = mergeByRound(results, "Results");
  const sprintByRound = mergeByRound(sprints, "SprintResults");
  const qualiByRound = mergeByRound(qualifying, "QualifyingResults");

  const rounds: Record<number, RoundResult> = {};

  for (const [round, race] of byRound) {
    const classification: ClassificationRow[] = [];
    let fastestLap: string | null = null;

    for (const row of race.Results ?? []) {
      const driverId = ourDriver(row.Driver.driverId);
      const status = classify(row.positionText, row.status);
      if (row.FastestLap?.rank === "1") fastestLap = driverId;

      classification.push({
        driverId,
        position: status === "finished" ? Number(row.position) : null,
        status,
        grid: Number(row.grid),
        laps: Number(row.laps),
        points: Number(row.points),
        gap: status === "finished" ? (row.Time?.time ?? null) : null,
        reason: reason(row.status),
      });
    }

    const sprintRows = sprintByRound.get(round)?.SprintResults;
    const sprint: SprintRow[] | null = sprintRows
      ? sprintRows.map((row) => ({
          driverId: ourDriver(row.Driver.driverId),
          position: Number(row.position),
          points: Number(row.points),
        }))
      : null;

    const poleDriver = qualiByRound.get(round)?.QualifyingResults?.[0];
    const pole = poleDriver
      ? ourDriver(poleDriver.Driver.driverId)
      : (classification.find((row) => row.grid === 1)?.driverId ?? null);

    rounds[round] = {
      round,
      laps: Math.max(...classification.map((row) => row.laps), 0),
      pole,
      fastestLap,
      classification,
      sprint,
    };
  }

  return {
    fetchedAt: new Date().toISOString(),
    nextRefreshAt: nextRefreshAt(),
    rounds,
  };
}
