import { COMPLETED_ROUNDS, SEASON_RESULTS } from "./season";

// Усе в цьому файлі рахується з результатів гонок і нічого не бере з руками
// проставлених чисел. Тому таблиця заліку, форма пілота і графік позицій
// не можуть розійтися між собою.

export type DriverRoundEntry = {
  round: number;
  position: number | null;
  status: "finished" | "dnf" | "dns" | "dsq";
  grid: number;
  points: number;
  sprintPosition: number | null;
  sprintPoints: number;
};

export type DriverSeasonStats = {
  points: number;
  wins: number;
  podiums: number;
  poles: number;
  fastestLaps: number;
  retirements: number;
  bestFinish: number | null;
  finishes: number;
};

export function driverSeasonPoints(): Record<string, number> {
  const totals: Record<string, number> = {};
  for (const round of COMPLETED_ROUNDS) {
    const result = SEASON_RESULTS[round];
    for (const row of result.classification) {
      totals[row.driverId] = (totals[row.driverId] ?? 0) + row.points;
    }
    for (const row of result.sprint ?? []) {
      totals[row.driverId] = (totals[row.driverId] ?? 0) + row.points;
    }
  }
  return totals;
}

export function driverSeason(driverId: string): DriverRoundEntry[] {
  return COMPLETED_ROUNDS.map((round) => {
    const result = SEASON_RESULTS[round];
    const row = result.classification.find(
      (item) => item.driverId === driverId,
    );
    const sprint = result.sprint?.find((item) => item.driverId === driverId);
    return {
      round,
      position: row?.position ?? null,
      status: row?.status ?? "dns",
      grid: row?.grid ?? 0,
      points: row?.points ?? 0,
      sprintPosition: sprint?.position ?? null,
      sprintPoints: sprint?.points ?? 0,
    };
  });
}

export function driverStats(driverId: string): DriverSeasonStats {
  const season = driverSeason(driverId);
  const finishes = season.filter((entry) => entry.position !== null);
  const best = finishes.reduce<number | null>(
    (min, entry) =>
      entry.position !== null && (min === null || entry.position < min)
        ? entry.position
        : min,
    null,
  );

  return {
    points: season.reduce(
      (sum, entry) => sum + entry.points + entry.sprintPoints,
      0,
    ),
    wins: finishes.filter((entry) => entry.position === 1).length,
    podiums: finishes.filter((entry) => (entry.position ?? 99) <= 3).length,
    poles: COMPLETED_ROUNDS.filter(
      (round) => SEASON_RESULTS[round].pole === driverId,
    ).length,
    fastestLaps: COMPLETED_ROUNDS.filter(
      (round) => SEASON_RESULTS[round].fastestLap === driverId,
    ).length,
    retirements: season.filter((entry) => entry.status === "dnf").length,
    bestFinish: best,
    finishes: finishes.length,
  };
}

/** Таблиця заліку станом ПІСЛЯ вказаного етапу. */
export function standingsAfter(round: number): {
  driverId: string;
  points: number;
  position: number;
}[] {
  const totals: Record<string, number> = {};
  for (const item of COMPLETED_ROUNDS) {
    if (item > round) break;
    const result = SEASON_RESULTS[item];
    for (const row of result.classification) {
      totals[row.driverId] = (totals[row.driverId] ?? 0) + row.points;
    }
    for (const row of result.sprint ?? []) {
      totals[row.driverId] = (totals[row.driverId] ?? 0) + row.points;
    }
  }
  return Object.entries(totals)
    .map(([driverId, points]) => ({ driverId, points, position: 0 }))
    .sort((a, b) => b.points - a.points || a.driverId.localeCompare(b.driverId))
    .map((row, index) => ({ ...row, position: index + 1 }));
}

/** Як рухалась позиція пілота в заліку від етапу до етапу. */
export function championshipTrack(
  driverId: string,
): { round: number; position: number; points: number }[] {
  return COMPLETED_ROUNDS.map((round) => {
    const table = standingsAfter(round);
    const row = table.find((item) => item.driverId === driverId);
    return {
      round,
      position: row?.position ?? table.length,
      points: row?.points ?? 0,
    };
  });
}
