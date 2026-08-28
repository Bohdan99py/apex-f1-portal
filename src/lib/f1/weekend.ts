import type { Localized, Race } from "./types";

export type SessionKind =
  | "practice"
  | "qualifying"
  | "sprintQualifying"
  | "sprint"
  | "race";

export type Session = {
  id: string;
  kind: SessionKind;
  name: Localized;
  /** ISO-дата дня сесії. */
  date: string;
  /** Місцевий час початку — типовий для формату вікенду. */
  time: string;
};

function shiftDate(iso: string, days: number): string {
  const date = new Date(`${iso}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

const NAMES: Record<string, Localized> = {
  fp1: { uk: "Вільна практика 1", en: "Practice 1" },
  fp2: { uk: "Вільна практика 2", en: "Practice 2" },
  fp3: { uk: "Вільна практика 3", en: "Practice 3" },
  sq: { uk: "Спринт-кваліфікація", en: "Sprint Qualifying" },
  sprint: { uk: "Спринт", en: "Sprint" },
  quali: { uk: "Кваліфікація", en: "Qualifying" },
  race: { uk: "Гонка", en: "Race" },
};

/**
 * Розклад вікенду будується з дат етапу і прапорця sprint — окремих даних не треба.
 * Час місцевий і відповідає типовому розкладу формату, а не конкретному етапу.
 */
export function weekendSessions(race: Race): Session[] {
  const friday = race.start;
  const saturday = shiftDate(race.start, 1);
  const sunday = race.end;

  if (race.sprint) {
    return [
      { id: "fp1", kind: "practice", name: NAMES.fp1, date: friday, time: "12:30" },
      { id: "sq", kind: "sprintQualifying", name: NAMES.sq, date: friday, time: "16:30" },
      { id: "sprint", kind: "sprint", name: NAMES.sprint, date: saturday, time: "12:00" },
      { id: "quali", kind: "qualifying", name: NAMES.quali, date: saturday, time: "16:00" },
      { id: "race", kind: "race", name: NAMES.race, date: sunday, time: "15:00" },
    ];
  }

  return [
    { id: "fp1", kind: "practice", name: NAMES.fp1, date: friday, time: "13:30" },
    { id: "fp2", kind: "practice", name: NAMES.fp2, date: friday, time: "17:00" },
    { id: "fp3", kind: "practice", name: NAMES.fp3, date: saturday, time: "12:30" },
    { id: "quali", kind: "qualifying", name: NAMES.quali, date: saturday, time: "16:00" },
    { id: "race", kind: "race", name: NAMES.race, date: sunday, time: "15:00" },
  ];
}

export type RaceWeather = {
  air: number;
  track: number;
  condition: Localized;
};

// Погода вікендів проведених етапів — частина звіту про гонку.
export const WEATHER: Record<number, RaceWeather> = {
  1: { air: 21, track: 34, condition: { uk: "Сухо, хмарно", en: "Dry, overcast" } },
  2: { air: 17, track: 28, condition: { uk: "Сухо, вітряно", en: "Dry, windy" } },
  3: { air: 15, track: 22, condition: { uk: "Дощ у другому секторі", en: "Rain in sector two" } },
  4: { air: 30, track: 47, condition: { uk: "Спека, ясно", en: "Hot and clear" } },
  5: { air: 19, track: 31, condition: { uk: "Сухо, змінна хмарність", en: "Dry, variable cloud" } },
  6: { air: 23, track: 38, condition: { uk: "Сухо, ясно", en: "Dry and clear" } },
  7: { air: 26, track: 44, condition: { uk: "Сухо, спекотно", en: "Dry and hot" } },
  8: { air: 24, track: 40, condition: { uk: "Сухо, ясно", en: "Dry and clear" } },
  9: { air: 16, track: 24, condition: { uk: "Дощ на 30-му колі", en: "Rain from lap 30" } },
  10: { air: 14, track: 18, condition: { uk: "Мокра траса, потім підсихає", en: "Wet track drying out" } },
  11: { air: 28, track: 46, condition: { uk: "Сухо, спекотно", en: "Dry and hot" } },
  12: { air: 20, track: 30, condition: { uk: "Сухо, вітер з моря", en: "Dry, sea breeze" } },
};

export function raceWeather(round: number): RaceWeather | undefined {
  return WEATHER[round];
}
