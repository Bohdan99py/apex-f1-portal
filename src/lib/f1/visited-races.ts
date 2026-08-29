"use client";

const KEY = "apxf1_visited_races";

export function readVisitedRaces(): number[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (value): value is number => typeof value === "number" && value > 0,
    );
  } catch {
    return [];
  }
}

export function markRaceVisited(round: number): void {
  if (typeof window === "undefined") return;
  try {
    const current = readVisitedRaces();
    if (current.includes(round)) return;
    window.localStorage.setItem(KEY, JSON.stringify([...current, round]));
  } catch {
    return;
  }
}
