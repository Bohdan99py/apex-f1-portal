import type { Lang } from "@/lib/i18n-site/dict";
import { CALENDAR } from "./data";
import type { Highlight } from "./types";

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
