import type { Lang } from "@/lib/i18n-site/dict";

export type Localized = Record<Lang, string>;

export function loc(value: Localized, lang: Lang): string {
  return value[lang] ?? value.uk;
}

export type TeamBase = Omit<Team, "points" | "position">;
export type DriverBase = Omit<Driver, "points" | "position">;

export type Team = {
  id: string;
  name: string;
  fullName: string;
  base: Localized;
  teamPrincipal: Localized;
  carModel: string;
  color: string;
  accent: string;
  points: number;
  position: number;
  drivers: string[];
};

export type Driver = {
  id: string;
  name: Localized;
  shortName: string;
  number: number;
  country: Localized;
  flag: string;
  teamId: string;
  points: number;
  position: number;
  /** Резервіст: підміняє основних пілотів, у складі команди не рахується. */
  reserve?: boolean;
};

export type Race = {
  round: number;
  country: Localized;
  flag: string;
  gp: Localized;
  circuit: Localized;
  city: Localized;
  start: string;
  end: string;
  sprint: boolean;
  image: string;
};

export type TeamInfo = {
  founded: number;
  firstEntry: number;
  driverTitles: number;
  constructorTitles: number;
  powerUnit: string;
  history: Localized;
  facts: Localized[];
};

export type DriverInfo = {
  born: number;
  debut: number;
  history: Localized;
  facts: Localized[];
};

export type ResultRow = {
  driverId: string;
  position: number;
  gap: Localized;
};

export type RaceResult = {
  round: number;
  laps: number;
  pole: string;
  fastestLap: string;
  podium: ResultRow[];
  note: Localized;
};

export type HighlightKind = "race" | "extra";

export type Highlight = {
  id: string;
  kind: HighlightKind;
  title: Localized;
  note: Localized;
  videoId: string;
};

export type NewsItem = {
  id: string;
  title: string;
  summary: string;
  url: string;
  image: string;
  publishedAt: string;
  approxDate: boolean;
  tags: string[];
  source: string;
};

export type UserRole = "guest" | "user" | "admin";
