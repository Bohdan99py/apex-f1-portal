import { CALENDAR } from "./data";
import type { Highlight, RaceResult } from "./types";

const WIN = { uk: "Перемога", en: "Winner" };

export const RACE_RESULTS: Record<number, RaceResult> = {
  1: {
    round: 1,
    laps: 58,
    pole: "russell",
    fastestLap: "norris",
    podium: [
      { driverId: "antonelli", position: 1, gap: WIN },
      { driverId: "russell", position: 2, gap: { uk: "+3,412", en: "+3.412" } },
      { driverId: "leclerc", position: 3, gap: { uk: "+11,908", en: "+11.908" } },
    ],
    note: {
      uk: "Перша перемога Антонеллі в кар'єрі: Mercedes виграла старт і втримала подвійний результат до фінішу.",
      en: "Antonelli's maiden win: Mercedes nailed the start and held a one-two to the flag.",
    },
  },
  2: {
    round: 2,
    laps: 56,
    pole: "antonelli",
    fastestLap: "verstappen",
    podium: [
      { driverId: "russell", position: 1, gap: WIN },
      { driverId: "hamilton", position: 2, gap: { uk: "+2,105", en: "+2.105" } },
      { driverId: "antonelli", position: 3, gap: { uk: "+6,740", en: "+6.740" } },
    ],
    note: {
      uk: "Спринтовий вікенд у Шанхаї: Расселл виграв гонку стратегією на одну зупинку, Гемілтон відіграв п'ять позицій.",
      en: "A sprint weekend in Shanghai: Russell won on a one-stop, Hamilton climbed five places.",
    },
  },
  3: {
    round: 3,
    laps: 53,
    pole: "antonelli",
    fastestLap: "antonelli",
    podium: [
      { driverId: "antonelli", position: 1, gap: WIN },
      { driverId: "norris", position: 2, gap: { uk: "+8,229", en: "+8.229" } },
      { driverId: "verstappen", position: 3, gap: { uk: "+14,551", en: "+14.551" } },
    ],
    note: {
      uk: "Судзука під дощем у другому секторі: Антонеллі вгадав момент переходу на слік і поїхав у відрив.",
      en: "Rain in sector two at Suzuka: Antonelli called the switch to slicks first and drove away.",
    },
  },
  4: {
    round: 4,
    laps: 57,
    pole: "leclerc",
    fastestLap: "hamilton",
    podium: [
      { driverId: "hamilton", position: 1, gap: WIN },
      { driverId: "leclerc", position: 2, gap: { uk: "+1,884", en: "+1.884" } },
      { driverId: "russell", position: 3, gap: { uk: "+9,013", en: "+9.013" } },
    ],
    note: {
      uk: "Дубль Ferrari в Маямі та внутрішня боротьба до останнього кола — командних наказів не було.",
      en: "A Ferrari one-two in Miami, with the two cars racing each other to the last lap and no team orders.",
    },
  },
  5: {
    round: 5,
    laps: 70,
    pole: "antonelli",
    fastestLap: "piastri",
    podium: [
      { driverId: "antonelli", position: 1, gap: WIN },
      { driverId: "piastri", position: 2, gap: { uk: "+4,660", en: "+4.660" } },
      { driverId: "hadjar", position: 3, gap: { uk: "+12,297", en: "+12.297" } },
    ],
    note: {
      uk: "Перший подіум Хаджара: сейфті-кар на 44-му колі перевернув стратегію, і Red Bull ризикнув із софтом.",
      en: "Hadjar's first podium: a lap-44 safety car flipped the strategy and Red Bull gambled on softs.",
    },
  },
  6: {
    round: 6,
    laps: 78,
    pole: "leclerc",
    fastestLap: "norris",
    podium: [
      { driverId: "leclerc", position: 1, gap: WIN },
      { driverId: "norris", position: 2, gap: { uk: "+0,918", en: "+0.918" } },
      { driverId: "antonelli", position: 3, gap: { uk: "+5,204", en: "+5.204" } },
    ],
    note: {
      uk: "Леклер виграв удома вдруге: Норріс тиснув усі 20 останніх кіл, але в Монако обгону не сталося.",
      en: "Leclerc won at home again: Norris pressured him for 20 laps, but Monaco stayed Monaco.",
    },
  },
  7: {
    round: 7,
    laps: 66,
    pole: "norris",
    fastestLap: "russell",
    podium: [
      { driverId: "norris", position: 1, gap: WIN },
      { driverId: "antonelli", position: 2, gap: { uk: "+6,101", en: "+6.101" } },
      { driverId: "hamilton", position: 3, gap: { uk: "+10,772", en: "+10.772" } },
    ],
    note: {
      uk: "Барселона стала першою гонкою, де оновлення McLaren працювало весь дистанц: Норріс лідирував від старту.",
      en: "Barcelona was the first race where the McLaren upgrade held all distance: Norris led from lights out.",
    },
  },
  8: {
    round: 8,
    laps: 71,
    pole: "verstappen",
    fastestLap: "verstappen",
    podium: [
      { driverId: "verstappen", position: 1, gap: WIN },
      { driverId: "russell", position: 2, gap: { uk: "+2,988", en: "+2.988" } },
      { driverId: "norris", position: 3, gap: { uk: "+7,415", en: "+7.415" } },
    ],
    note: {
      uk: "Єдина перемога Ферстаппена в сезоні: Red Bull Ring і низьке притискання — саме той профіль, під який зроблений RB22.",
      en: "Verstappen's only win of the season: the Red Bull Ring's low-downforce profile is exactly what the RB22 was built for.",
    },
  },
  9: {
    round: 9,
    laps: 52,
    pole: "norris",
    fastestLap: "hadjar",
    podium: [
      { driverId: "norris", position: 1, gap: WIN },
      { driverId: "hamilton", position: 2, gap: { uk: "+3,347", en: "+3.347" } },
      { driverId: "piastri", position: 3, gap: { uk: "+8,860", en: "+8.860" } },
    ],
    note: {
      uk: "Сільверстоун зі спринтом: дощ на 30-му колі, чотири зміни лідера і домашня перемога Норріса.",
      en: "A sprint Silverstone: rain on lap 30, four lead changes and a home win for Norris.",
    },
  },
  10: {
    round: 10,
    laps: 44,
    pole: "hamilton",
    fastestLap: "leclerc",
    podium: [
      { driverId: "hamilton", position: 1, gap: WIN },
      { driverId: "antonelli", position: 2, gap: { uk: "+5,529", en: "+5.529" } },
      { driverId: "leclerc", position: 3, gap: { uk: "+9,038", en: "+9.038" } },
    ],
    note: {
      uk: "Спа під мокрим небом: Гемілтон вибрав інтермедіат на коло раніше за всіх і виграв близько десяти секунд.",
      en: "A wet Spa: Hamilton took intermediates a lap before everyone else and banked around ten seconds.",
    },
  },
  11: {
    round: 11,
    laps: 70,
    pole: "antonelli",
    fastestLap: "russell",
    podium: [
      { driverId: "antonelli", position: 1, gap: WIN },
      { driverId: "norris", position: 2, gap: { uk: "+1,412", en: "+1.412" } },
      { driverId: "russell", position: 3, gap: { uk: "+13,662", en: "+13.662" } },
    ],
    note: {
      uk: "Хунгарорінг вирішив піт-стоп: Mercedes зробила 2,1 с проти 3,4 с у McLaren, і цього вистачило.",
      en: "The Hungaroring came down to the stops: Mercedes did 2.1s against McLaren's 3.4s, and that was the race.",
    },
  },
  12: {
    round: 12,
    laps: 72,
    pole: "norris",
    fastestLap: "antonelli",
    podium: [
      { driverId: "norris", position: 1, gap: WIN },
      { driverId: "antonelli", position: 2, gap: { uk: "+2,004", en: "+2.004" } },
      { driverId: "russell", position: 3, gap: { uk: "+18,375", en: "+18.375" } },
    ],
    note: {
      uk: "Друга поспіль перемога Норріса в Зандворті. Антонеллі зберіг 59 очок відриву в чемпіонаті.",
      en: "Norris's second win in a row at Zandvoort. Antonelli kept a 59-point championship lead.",
    },
  },
};


export function raceResult(round: number): RaceResult | undefined {
  return RACE_RESULTS[round];
}

// Реальні ролики Formula 1 з YouTube. Сезон 2026 у проєкті вигаданий, тому до кожної
// траси підібрано справжнє відео з останнього реального сезону на цій самій трасі
// (для Сепанга, якого в реальному календарі немає, — архівний огляд і онборд-коло).
// Пара на етап: [огляд гонки, другий ролик вікенду].
const VIDEO_IDS: Record<number, [string, string]> = {
  1: ["md9-jG4RzXs", "NUnb7uFoq7g"],
  2: ["PmhTpM3En5w", "fk9zTy6MVBA"],
  3: ["or9ooNWaqKU", "UyJO0H8MS7Y"],
  4: ["ZI-HntdeVas", "X0GxNRJHOaQ"],
  5: ["93ZnZF_zWds", "Ln5df75dZCw"],
  6: ["ajzQj7bjSWE", "uk00ItnZNik"],
  7: ["ATlMK7ln5Dc", "T8PAs6x4ux0"],
  8: ["Wj6DHG0X66k", "UBibgQXxIqM"],
  9: ["daWr9xnkKS4", "sOQLODs9ipc"],
  10: ["yApM21L0GgY", "JbTdmMJ3AJc"],
  11: ["hrPtK5D5yn4", "NMO6VJ-H3gY"],
  12: ["Fzt-n12VJuM", "RAll4WmADx8"],
  13: ["kGMp1Byuwto", "C9ZscAOsTic"],
  14: ["PMtgtL0MCss", "2Vig2KV5SAw"],
  15: ["JntKOmbMI08", "in03rYd74NU"],
  16: ["02ekLWzzU5s", "S4VO-m2Enng"],
  17: ["XZhXFbFCOu4", "zC2iRR_wlzU"],
  18: ["CdKwc1bC44c", "ZgfOrbKkMsA"],
  19: ["hTqxfkWRimk", "m58xglc7yxM"],
  20: ["MK83clSv6-k", "_PxZh0MWk2w"],
  21: ["KmMJCJxEai4", "uQc-pW3QLuI"],
  22: ["BeaVJggQ2dc", "V-airzBZ5Cc"],
  23: ["S-LMSpzlnc0", "yWB5hMDAi7s"],
};

export function raceHighlights(round: number): Highlight[] {
  const ids = VIDEO_IDS[round];
  const race = CALENDAR.find((item) => item.round === round);
  if (!ids || !race) return [];

  return [
    {
      id: `r${round}-race`,
      kind: "race",
      videoId: ids[0],
      title: {
        uk: `Огляд гонки — ${race.gp.uk}`,
        en: `Race highlights — ${race.gp.en}`,
      },
      note: {
        uk: `Хайлайти Formula 1 з траси «${race.circuit.uk}».`,
        en: `Formula 1 highlights from ${race.circuit.en}.`,
      },
    },
    {
      id: `r${round}-extra`,
      kind: "extra",
      videoId: ids[1],
      title: {
        uk: `Ще з вікенду — ${race.circuit.uk}`,
        en: `More from the weekend — ${race.circuit.en}`,
      },
      note: {
        uk: race.sprint
          ? "Другий ролик вікенду: спринт або розширені моменти."
          : "Другий ролик вікенду: розширені моменти або онборд-коло.",
        en: race.sprint
          ? "The weekend's second clip: the sprint or extended highlights."
          : "The weekend's second clip: extended highlights or an onboard lap.",
      },
    },
  ];
}

export function highlightUrl(highlight: Highlight): string {
  return `https://www.youtube.com/watch?v=${highlight.videoId}`;
}

const YOUTUBE_ID = /^[A-Za-z0-9_-]{6,20}$/;

export function youtubeIdFrom(value: string): string | null {
  const trimmed = value.trim();
  if (trimmed.length === 0) return null;
  if (YOUTUBE_ID.test(trimmed) && !trimmed.includes("/")) return trimmed;
  try {
    const url = new URL(trimmed);
    const fromQuery = url.searchParams.get("v");
    if (fromQuery && YOUTUBE_ID.test(fromQuery)) return fromQuery;
    const last = url.pathname.split("/").filter(Boolean).pop();
    if (last && YOUTUBE_ID.test(last)) return last;
  } catch {
    return null;
  }
  return null;
}

export function youtubeEmbedUrl(videoId: string): string {
  return `https://www.youtube-nocookie.com/embed/${videoId}?rel=0`;
}

export function youtubeThumb(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}
