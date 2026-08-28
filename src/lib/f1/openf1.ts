import "server-only";

/**
 * Живий таймінг під час сесії.
 *
 * Джерело: OpenF1 (https://openf1.org) — відкрите API телеметрії й таймінгу,
 * без ключа. Це ІНШЕ джерело, ніж Jolpica: там підсумкові результати, тут те,
 * що відбувається просто зараз.
 *
 * Обмеження, з якими доводиться жити:
 *  - у безкоштовному доступі є ліміт запитів (ловили 429), тому маршрут
 *    кешується і не смикає джерело частіше, ніж раз на 20 секунд;
 *  - частина ендпойнтів для окремих сесій просто відсутня (intervals віддавав
 *    404), тому кожен блок необов'язковий: не приїхав — показуємо решту.
 */

const BASE = "https://api.openf1.org/v1";
const UA = "ApexF1Portal/1.0 (https://github.com/Bohdan99py/apex-f1-portal)";

export const TIMING_REVALIDATE = 20;

async function ask<T>(path: string): Promise<T[] | null> {
  try {
    const response = await fetch(`${BASE}/${path}`, {
      headers: { "User-Agent": UA, Accept: "application/json" },
      next: { revalidate: TIMING_REVALIDATE },
    });
    if (!response.ok) return null;
    return (await response.json()) as T[];
  } catch {
    return null;
  }
}

type SessionRow = {
  session_key: number;
  session_name: string;
  session_type: string;
  date_start: string;
  date_end: string;
  country_name?: string;
  circuit_short_name?: string;
  year?: number;
};

type DriverRow = {
  driver_number: number;
  name_acronym: string;
  full_name: string;
  team_name: string;
  team_colour: string;
  headshot_url?: string;
};

type PositionRow = {
  driver_number: number;
  position: number;
  date: string;
};

type StintRow = {
  driver_number: number;
  stint_number: number;
  compound: string;
  lap_start: number;
  lap_end: number;
  tyre_age_at_start: number;
};

type LapRow = {
  driver_number: number;
  lap_number: number;
  lap_duration: number | null;
  is_pit_out_lap?: boolean;
};

type ControlRow = {
  date: string;
  category: string;
  message: string;
  flag?: string | null;
};

export type TimingRow = {
  position: number;
  driverNumber: number;
  acronym: string;
  name: string;
  team: string;
  colour: string;
  compound: string | null;
  stintLaps: number | null;
  lastLap: number | null;
  lapNumber: number | null;
  pitStops: number;
};

export type LiveTiming = {
  live: boolean;
  updatedAt: string;
  session: {
    name: string;
    type: string;
    startsAt: string;
    endsAt: string;
    circuit: string | null;
    country: string | null;
  } | null;
  rows: TimingRow[];
  messages: { date: string; text: string; flag: string | null }[];
};

function lastBy<T>(rows: T[], key: (row: T) => number): Map<number, T> {
  const map = new Map<number, T>();
  for (const row of rows) map.set(key(row), row);
  return map;
}

export async function fetchLiveTiming(): Promise<LiveTiming> {
  const updatedAt = new Date().toISOString();
  const sessions = await ask<SessionRow>("sessions?session_key=latest");
  const session = sessions?.[0] ?? null;

  if (!session) {
    return { live: false, updatedAt, session: null, rows: [], messages: [] };
  }

  const now = Date.now();
  const start = new Date(session.date_start).getTime();
  const end = new Date(session.date_end).getTime();
  // Вважаємо сесію живою від старту й ще 20 хвилин після розрахункового кінця.
  const live = now >= start && now <= end + 20 * 60 * 1000;

  const [drivers, positions, stints, laps, control] = await Promise.all([
    ask<DriverRow>("drivers?session_key=latest"),
    ask<PositionRow>("position?session_key=latest"),
    ask<StintRow>("stints?session_key=latest"),
    ask<LapRow>("laps?session_key=latest"),
    ask<ControlRow>("race_control?session_key=latest"),
  ]);

  const byNumber = new Map((drivers ?? []).map((row) => [row.driver_number, row]));
  const latestPosition = lastBy(positions ?? [], (row) => row.driver_number);

  const stintByDriver = new Map<number, StintRow>();
  for (const stint of stints ?? []) {
    const current = stintByDriver.get(stint.driver_number);
    if (!current || stint.stint_number > current.stint_number) {
      stintByDriver.set(stint.driver_number, stint);
    }
  }
  const stintCount = new Map<number, number>();
  for (const stint of stints ?? []) {
    stintCount.set(
      stint.driver_number,
      Math.max(stintCount.get(stint.driver_number) ?? 0, stint.stint_number),
    );
  }

  const lastLapByDriver = new Map<number, LapRow>();
  for (const lap of laps ?? []) {
    const current = lastLapByDriver.get(lap.driver_number);
    if (!current || lap.lap_number > current.lap_number) {
      lastLapByDriver.set(lap.driver_number, lap);
    }
  }

  const rows: TimingRow[] = [...latestPosition.values()]
    .map((entry) => {
      const driver = byNumber.get(entry.driver_number);
      const stint = stintByDriver.get(entry.driver_number);
      const lap = lastLapByDriver.get(entry.driver_number);
      return {
        position: entry.position,
        driverNumber: entry.driver_number,
        acronym: driver?.name_acronym ?? String(entry.driver_number),
        name: driver?.full_name ?? "",
        team: driver?.team_name ?? "",
        colour: driver?.team_colour ? `#${driver.team_colour}` : "#999999",
        compound: stint?.compound ?? null,
        stintLaps: stint ? stint.lap_end - stint.lap_start + 1 : null,
        lastLap: lap?.lap_duration ?? null,
        lapNumber: lap?.lap_number ?? null,
        // Кількість стінтів мінус перший = скільки разів заїжджав у бокси.
        pitStops: Math.max((stintCount.get(entry.driver_number) ?? 1) - 1, 0),
      };
    })
    .sort((a, b) => a.position - b.position);

  const messages = (control ?? [])
    .slice(-8)
    .reverse()
    .map((row) => ({
      date: row.date,
      text: row.message,
      flag: row.flag ?? null,
    }));

  return {
    live,
    updatedAt,
    session: {
      name: session.session_name,
      type: session.session_type,
      startsAt: session.date_start,
      endsAt: session.date_end,
      circuit: session.circuit_short_name ?? null,
      country: session.country_name ?? null,
    },
    rows,
    messages,
  };
}
