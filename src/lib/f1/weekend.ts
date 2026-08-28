import type { CalendarRace, SessionId } from "./calendar";
import type { Localized } from "./types";

export type WeekendSession = {
  id: SessionId;
  name: Localized;
  date: string;
  /** UTC, як віддає API. null — час ще не оголошено. */
  time: string | null;
};

const NAMES: Record<SessionId, Localized> = {
  fp1: { uk: "Вільна практика 1", en: "Practice 1" },
  fp2: { uk: "Вільна практика 2", en: "Practice 2" },
  fp3: { uk: "Вільна практика 3", en: "Practice 3" },
  sq: { uk: "Спринт-кваліфікація", en: "Sprint Qualifying" },
  sprint: { uk: "Спринт", en: "Sprint" },
  quali: { uk: "Кваліфікація", en: "Qualifying" },
  race: { uk: "Гонка", en: "Race" },
};

/** Розклад приходить із API разом із календарем — нічого не добудовуємо. */
export function weekendSessions(race: CalendarRace): WeekendSession[] {
  return race.sessions.map((session) => ({
    id: session.id,
    name: NAMES[session.id],
    date: session.date,
    time: session.time,
  }));
}

/** UTC-час сесії у місцевому часі глядача. */
export function sessionStart(session: WeekendSession): Date | null {
  if (!session.time) return null;
  const value = new Date(`${session.date}T${session.time}`);
  return Number.isNaN(value.getTime()) ? null : value;
}
