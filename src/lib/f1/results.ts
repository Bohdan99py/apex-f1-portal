import type { Lang } from "@/lib/i18n-site/dict";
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


// Ролики беремо НЕ з офіційного каналу Formula 1: там половина відео закрита для
// вбудовування й за регіонами. Замість цього — незалежні оглядові канали:
// англійською (race review / analysis / winners & losers), українською
// («Проста Формула», «#ЕФОДИН» та інші огляди Гран-прі).
// Пара на етап: [огляд гонки, другий погляд на вікенд].
// Етапи 1-12 сезону вже відбулись — там свої ролики на кожну мову.
// Для 13-23 (ще попереду) українських оглядів існувати не може, тому там показуємо
// англомовний контент по цій трасі з останнього проведеного сезону.
type LangVideos = { en: [string, string]; uk: [string, string] };

const FUTURE: Record<number, [string, string]> = {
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

const VIDEO_IDS: Record<number, LangVideos> = {
  1: {
    en: ["3o-fxmaETX4", "LZruTy7Bvvc"],
    uk: ["ryxORtfU92c", "12HeeGTWpu4"],
  },
  2: {
    en: ["X6kIQ27dFyI", "xMuSKZ5U9dM"],
    uk: ["8IO3f85-5hM", "K5r7uuPi5e0"],
  },
  3: {
    en: ["oQYhMP07qi8", "_clnUNxtUI8"],
    uk: ["A8A6CgLojNk", "IJGmEZDFNoA"],
  },
  4: {
    en: ["y79KqO1DKfA", "4703BVI4Giw"],
    uk: ["HLCKtB3DNKg", "IMC5A0_HXA8"],
  },
  5: {
    en: ["Slz85V_U8lg", "Tuf7qteyGnc"],
    uk: ["4kaLzfjw3jI", "GhFvQLDbw-M"],
  },
  6: {
    en: ["42wZNrxhktE", "lrcssUUFGUA"],
    uk: ["5n1rVbz0LLg", "0ZBXisv9zcg"],
  },
  7: {
    en: ["0jVk2QviEog", "_kWbw7xCAJY"],
    uk: ["UI9nywO7kns", "FKer3VEzvl4"],
  },
  8: {
    en: ["xL_3iJHDycY", "JTmJea2um04"],
    uk: ["IkEobct8oe8", "JziTPJeesOI"],
  },
  9: {
    en: ["z3XSJ0x-u5Q", "rnjmSOUYVp8"],
    uk: ["2Whm741uy0w", "Yk3n5AdSPws"],
  },
  10: {
    en: ["eemLEwRcZ8Q", "nZ86VYbVyaA"],
    uk: ["kxr4n9foN_Y", "8z0eGIqHBcA"],
  },
  11: {
    en: ["W6178tfeHJQ", "KIxi6yB4-Mo"],
    uk: ["bM2K4AFvBCM", "szwyOh6yTxA"],
  },
  12: {
    en: ["5qvzTu267Uk", "ZK4uB4hnmxw"],
    uk: ["UNf5SYruIKc", "nm79pG9fNE8"],
  },
  ...Object.fromEntries(
    Object.entries(FUTURE).map(([round, ids]) => [round, { en: ids, uk: ids }]),
  ),
};

export function raceHighlights(round: number, lang: Lang): Highlight[] {
  const ids = VIDEO_IDS[round]?.[lang];
  const race = CALENDAR.find((item) => item.round === round);
  if (!ids || !race) return [];

  return [
    {
      id: `r${round}-race-${lang}`,
      kind: "race",
      videoId: ids[0],
      title: {
        uk: `Огляд гонки — ${race.gp.uk}`,
        en: `Race review — ${race.gp.en}`,
      },
      note: {
        uk: `Розбір етапу на трасі «${race.circuit.uk}».`,
        en: `A breakdown of the round at ${race.circuit.en}.`,
      },
    },
    {
      id: `r${round}-extra-${lang}`,
      kind: "extra",
      videoId: ids[1],
      title: {
        uk: `Ще з вікенду — ${race.circuit.uk}`,
        en: `More from the weekend — ${race.circuit.en}`,
      },
      note: {
        uk: "Другий погляд на вікенд: підсумки, спринт або окремий розбір.",
        en: "A second take on the weekend: verdicts, the sprint or a separate analysis.",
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
