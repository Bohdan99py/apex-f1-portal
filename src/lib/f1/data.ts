import { RACE_CALENDAR, weekendStart } from "./calendar";
import { DRIVER_PHOTOS, TEAM_PHOTOS } from "./media";
import { COMPLETED_ROUNDS } from "./season";
import { driverSeasonPoints } from "./standings";
import type {
  Driver,
  DriverBase,
  NewsItem,
  Race,
  Team,
  TeamBase,
} from "./types";

export const SEASON = 2026;
export const ROUNDS_DONE = COMPLETED_ROUNDS.length;
export const ROUNDS_TOTAL = RACE_CALENDAR.length;

/** Дата останнього проведеного етапу — під нею показуємо «дані станом на». */
export const STANDINGS_UPDATED =
  RACE_CALENDAR.find((race) => race.round === ROUNDS_DONE)?.date ??
  RACE_CALENDAR[0].date;

export function px(id: number, w = 1200): string {
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
}

export const GALLERY = [
  11876812, 13641535, 14079604, 14258713, 14578740, 15350765, 17555046,
  17555047, 17859716, 19444082, 20196376, 28680794, 28680795, 28832062,
  28944070, 29004611, 29004612, 29004614, 29252129, 29276540, 29309753,
  29309759, 29382696, 30054749, 30054754, 30869721, 3102323, 33619325,
  34680412, 34926317, 35219022, 38184115, 38374472, 38862654, 4529780,
  9075316,
];

export function galleryImage(seed: string, w = 1200): string {
  let hash = 0;
  for (let i = 0; i < seed.length; i += 1) {
    hash = (hash * 31 + seed.charCodeAt(i)) % 100000;
  }
  return px(GALLERY[hash % GALLERY.length], w);
}

const TEAM_BASE: TeamBase[] = [
  {
    id: "mercedes",
    name: "Mercedes",
    fullName: "Mercedes-AMG Petronas F1 Team",
    base: { uk: "Бреклі, Велика Британія", en: "Brackley, United Kingdom" },
    teamPrincipal: { uk: "Тото Вольфф", en: "Toto Wolff" },
    carModel: "W17",
    color: "#00d7b6",
    accent: "#003f36",
    drivers: ["antonelli", "russell"],
  },
  {
    id: "ferrari",
    name: "Ferrari",
    fullName: "Scuderia Ferrari HP",
    base: { uk: "Маранелло, Італія", en: "Maranello, Italy" },
    teamPrincipal: { uk: "Фред Вассер", en: "Fred Vasseur" },
    carModel: "SF-26",
    color: "#ff2800",
    accent: "#4a0500",
    drivers: ["hamilton", "leclerc"],
  },
  {
    id: "mclaren",
    name: "McLaren",
    fullName: "McLaren Formula 1 Team",
    base: { uk: "Вокінг, Велика Британія", en: "Woking, United Kingdom" },
    teamPrincipal: { uk: "Андреа Стелла", en: "Andrea Stella" },
    carModel: "MCL40",
    color: "#ff8000",
    accent: "#4a2400",
    drivers: ["norris", "piastri"],
  },
  {
    id: "redbull",
    name: "Red Bull",
    fullName: "Oracle Red Bull Racing",
    base: { uk: "Мілтон-Кінс, Велика Британія", en: "Milton Keynes, United Kingdom" },
    teamPrincipal: { uk: "Лоран Мекіс", en: "Laurent Mekies" },
    carModel: "RB22",
    color: "#3671c6",
    accent: "#0b1e46",
    drivers: ["verstappen", "hadjar"],
  },
  {
    id: "racingbulls",
    name: "Racing Bulls",
    fullName: "Visa Cash App Racing Bulls",
    base: { uk: "Фаенца, Італія", en: "Faenza, Italy" },
    teamPrincipal: { uk: "Алан Перман", en: "Alan Permane" },
    carModel: "VCARB 03",
    color: "#6692ff",
    accent: "#141c3a",
    drivers: ["lawson", "lindblad"],
  },
  {
    id: "alpine",
    name: "Alpine",
    fullName: "BWT Alpine F1 Team",
    base: { uk: "Енстоун, Велика Британія", en: "Enstone, United Kingdom" },
    teamPrincipal: { uk: "Флавіо Бріаторе", en: "Flavio Briatore" },
    carModel: "A526",
    color: "#ff87bc",
    accent: "#3d1226",
    drivers: ["gasly", "colapinto"],
  },
  {
    id: "williams",
    name: "Williams",
    fullName: "Atlassian Williams Racing",
    base: { uk: "Гроув, Велика Британія", en: "Grove, United Kingdom" },
    teamPrincipal: { uk: "Джеймс Ваулз", en: "James Vowles" },
    carModel: "FW48",
    color: "#64c4ff",
    accent: "#0b2b3d",
    drivers: ["sainz", "albon"],
  },
  {
    id: "astonmartin",
    name: "Aston Martin",
    fullName: "Aston Martin Aramco F1 Team",
    base: { uk: "Сільверстоун, Велика Британія", en: "Silverstone, United Kingdom" },
    teamPrincipal: { uk: "Енді Кавелл", en: "Andy Cowell" },
    carModel: "AMR26",
    color: "#229971",
    accent: "#062e21",
    drivers: ["alonso", "stroll"],
  },
  {
    id: "haas",
    name: "Haas",
    fullName: "MoneyGram Haas F1 Team",
    base: { uk: "Каннаполіс, США", en: "Kannapolis, USA" },
    teamPrincipal: { uk: "Аяо Комацу", en: "Ayao Komatsu" },
    carModel: "VF-26",
    color: "#b6babd",
    accent: "#2a2c2e",
    drivers: ["bearman", "ocon"],
  },
  {
    id: "audi",
    name: "Audi",
    fullName: "Audi F1 Team",
    base: { uk: "Гінвіль, Швейцарія", en: "Hinwil, Switzerland" },
    teamPrincipal: { uk: "Джонатан Вітлі", en: "Jonathan Wheatley" },
    carModel: "R26",
    color: "#c5122e",
    accent: "#3a0510",
    drivers: ["hulkenberg", "bortoleto"],
  },
  {
    id: "cadillac",
    name: "Cadillac",
    fullName: "Cadillac Formula 1 Team",
    base: { uk: "Фішерс, США · Сільверстоун, Велика Британія", en: "Fishers, USA · Silverstone, United Kingdom" },
    teamPrincipal: { uk: "Грем Лоудон", en: "Graeme Lowdon" },
    carModel: "MAC-26",
    color: "#b3995d",
    accent: "#2b2415",
    drivers: ["bottas", "perez"],
  },
];

const DRIVER_BASE: DriverBase[] = [
  {
    id: "antonelli",
    name: { uk: "Кімі Антонеллі", en: "Kimi Antonelli" },
    shortName: "ANT",
    number: 12,
    country: { uk: "Італія", en: "Italy" },
    flag: "🇮🇹",
    teamId: "mercedes",
  },
  {
    id: "russell",
    name: { uk: "Джордж Расселл", en: "George Russell" },
    shortName: "RUS",
    number: 63,
    country: { uk: "Велика Британія", en: "United Kingdom" },
    flag: "🇬🇧",
    teamId: "mercedes",
  },
  {
    id: "hamilton",
    name: { uk: "Льюїс Гемілтон", en: "Lewis Hamilton" },
    shortName: "HAM",
    number: 44,
    country: { uk: "Велика Британія", en: "United Kingdom" },
    flag: "🇬🇧",
    teamId: "ferrari",
  },
  {
    id: "norris",
    name: { uk: "Ландо Норріс", en: "Lando Norris" },
    shortName: "NOR",
    number: 1,
    country: { uk: "Велика Британія", en: "United Kingdom" },
    flag: "🇬🇧",
    teamId: "mclaren",
  },
  {
    id: "leclerc",
    name: { uk: "Шарль Леклер", en: "Charles Leclerc" },
    shortName: "LEC",
    number: 16,
    country: { uk: "Монако", en: "Monaco" },
    flag: "🇲🇨",
    teamId: "ferrari",
  },
  {
    id: "verstappen",
    name: { uk: "Макс Ферстаппен", en: "Max Verstappen" },
    shortName: "VER",
    number: 3,
    country: { uk: "Нідерланди", en: "Netherlands" },
    flag: "🇳🇱",
    teamId: "redbull",
  },
  {
    id: "piastri",
    name: { uk: "Оскар Піастрі", en: "Oscar Piastri" },
    shortName: "PIA",
    number: 81,
    country: { uk: "Австралія", en: "Australia" },
    flag: "🇦🇺",
    teamId: "mclaren",
  },
  {
    id: "hadjar",
    name: { uk: "Ісак Хаджар", en: "Isack Hadjar" },
    shortName: "HAD",
    number: 6,
    country: { uk: "Франція", en: "France" },
    flag: "🇫🇷",
    teamId: "redbull",
  },
  {
    id: "lawson",
    name: { uk: "Ліам Лоусон", en: "Liam Lawson" },
    shortName: "LAW",
    number: 30,
    country: { uk: "Нова Зеландія", en: "New Zealand" },
    flag: "🇳🇿",
    teamId: "racingbulls",
  },
  {
    id: "gasly",
    name: { uk: "П'єр Гаслі", en: "Pierre Gasly" },
    shortName: "GAS",
    number: 10,
    country: { uk: "Франція", en: "France" },
    flag: "🇫🇷",
    teamId: "alpine",
  },
  {
    id: "alonso",
    name: { uk: "Фернандо Алонсо", en: "Fernando Alonso" },
    shortName: "ALO",
    number: 14,
    country: { uk: "Іспанія", en: "Spain" },
    flag: "🇪🇸",
    teamId: "astonmartin",
  },
  {
    id: "sainz",
    name: { uk: "Карлос Сайнс", en: "Carlos Sainz" },
    shortName: "SAI",
    number: 55,
    country: { uk: "Іспанія", en: "Spain" },
    flag: "🇪🇸",
    teamId: "williams",
  },
  {
    id: "albon",
    name: { uk: "Александер Албон", en: "Alexander Albon" },
    shortName: "ALB",
    number: 23,
    country: { uk: "Таїланд", en: "Thailand" },
    flag: "🇹🇭",
    teamId: "williams",
  },
  {
    id: "hulkenberg",
    name: { uk: "Ніко Хюлькенберг", en: "Nico Hulkenberg" },
    shortName: "HUL",
    number: 27,
    country: { uk: "Німеччина", en: "Germany" },
    flag: "🇩🇪",
    teamId: "audi",
  },
  {
    id: "bearman",
    name: { uk: "Олівер Берман", en: "Oliver Bearman" },
    shortName: "BEA",
    number: 87,
    country: { uk: "Велика Британія", en: "United Kingdom" },
    flag: "🇬🇧",
    teamId: "haas",
  },
  {
    id: "ocon",
    name: { uk: "Естебан Окон", en: "Esteban Ocon" },
    shortName: "OCO",
    number: 31,
    country: { uk: "Франція", en: "France" },
    flag: "🇫🇷",
    teamId: "haas",
  },
  {
    id: "lindblad",
    name: { uk: "Арвід Ліндблад", en: "Arvid Lindblad" },
    shortName: "LIN",
    number: 41,
    country: { uk: "Велика Британія", en: "United Kingdom" },
    flag: "🇬🇧",
    teamId: "racingbulls",
  },
  {
    id: "colapinto",
    name: { uk: "Франко Колапінто", en: "Franco Colapinto" },
    shortName: "COL",
    number: 43,
    country: { uk: "Аргентина", en: "Argentina" },
    flag: "🇦🇷",
    teamId: "alpine",
  },
  {
    id: "bortoleto",
    name: { uk: "Габріел Бортолето", en: "Gabriel Bortoleto" },
    shortName: "BOR",
    number: 5,
    country: { uk: "Бразилія", en: "Brazil" },
    flag: "🇧🇷",
    teamId: "audi",
  },
  {
    id: "bottas",
    name: { uk: "Валттері Боттас", en: "Valtteri Bottas" },
    shortName: "BOT",
    number: 77,
    country: { uk: "Фінляндія", en: "Finland" },
    flag: "🇫🇮",
    teamId: "cadillac",
  },
  {
    id: "stroll",
    name: { uk: "Ленс Стролл", en: "Lance Stroll" },
    shortName: "STR",
    number: 18,
    country: { uk: "Канада", en: "Canada" },
    flag: "🇨🇦",
    teamId: "astonmartin",
  },
  {
    id: "tsunoda",
    name: { uk: "Юкі Цунода", en: "Yuki Tsunoda" },
    shortName: "TSU",
    number: 22,
    country: { uk: "Японія", en: "Japan" },
    flag: "🇯🇵",
    teamId: "racingbulls",
    reserve: true,
  },
  {
    id: "perez",
    name: { uk: "Серхіо Перес", en: "Sergio Perez" },
    shortName: "PER",
    number: 11,
    country: { uk: "Мексика", en: "Mexico" },
    flag: "🇲🇽",
    teamId: "cadillac",
  },
];


// Очки й позиції НЕ проставляються руками: вони рахуються з результатів гонок
// (src/lib/f1/season.ts). Так залік, сторінки етапів і форма пілотів завжди
// узгоджені між собою — виправлення однієї гонки автоматично рухає таблицю.
function buildDrivers(): Driver[] {
  const points = driverSeasonPoints();
  return DRIVER_BASE.map((driver) => ({
    ...driver,
    points: points[driver.id] ?? 0,
    position: 0,
  }))
    .sort((a, b) => b.points - a.points || a.number - b.number)
    .map((driver, index) => ({ ...driver, position: index + 1 }));
}

function buildTeams(drivers: Driver[]): Team[] {
  return TEAM_BASE.map((team) => ({
    ...team,
    points: team.drivers.reduce(
      (sum, id) => sum + (drivers.find((d) => d.id === id)?.points ?? 0),
      0,
    ),
    position: 0,
  }))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name))
    .map((team, index) => ({ ...team, position: index + 1 }));
}

export const DRIVERS: Driver[] = buildDrivers();
export const TEAMS: Team[] = buildTeams(DRIVERS);

// Календар приходить із API (src/lib/f1/calendar.ts). Тут до нього додається лише
// обкладинка етапу і зручні межі вікенду: start — перша сесія, end — день гонки.
export const CALENDAR: Race[] = RACE_CALENDAR.map((race) => ({
  round: race.round,
  flag: race.flag,
  country: race.country,
  gp: race.gp,
  circuit: race.circuit,
  city: race.city,
  start: weekendStart(race),
  end: race.date,
  sprint: race.sprint,
  image: galleryImage(`${race.circuitId}-${race.round}`),
}));

export const FALLBACK_NEWS: NewsItem[] = [
  {
    id: "fallback-zandvoort-norris",
    title: "Norris wins the Dutch Grand Prix, Antonelli second",
    summary:
      "Lando Norris took his second win in a row as McLaren's upgrade package beat both Mercedes at Zandvoort. Kimi Antonelli finished second and kept a 37-point championship lead, with George Russell completing the podium.",
    url: "https://www.formula1.com/en/latest/all",
    image: px(28680794),
    publishedAt: "2026-08-23T15:00:00.000Z",
    approxDate: false,
    tags: ["Zandvoort", "McLaren"],
    source: "Archive",
  },
  {
    id: "fallback-verstappen-2030",
    title: "Verstappen extends his Red Bull deal to 2030",
    summary:
      "Max Verstappen will stay at Red Bull until the end of 2030. The agreement ends the speculation about a move to Mercedes that shadowed the first half of the 2026 season.",
    url: "https://www.formula1.com/en/latest/all",
    image: px(17555047),
    publishedAt: "2026-08-20T10:00:00.000Z",
    approxDate: false,
    tags: ["Red Bull"],
    source: "Archive",
  },
  {
    id: "fallback-hamilton-ferrari",
    title: "Hamilton urges Ferrari to turn up the heat on Mercedes",
    summary:
      "Ferrari sit second in the constructors' championship, 87 points behind Mercedes. Lewis Hamilton believes the car had the pace for more at Zandvoort and wants Maranello to speed up its upgrade programme before Monza.",
    url: "https://www.formula1.com/en/latest/all",
    image: px(13641535),
    publishedAt: "2026-08-25T09:30:00.000Z",
    approxDate: false,
    tags: ["Ferrari"],
    source: "Archive",
  },
];

export function teamById(id: string): Team | undefined {
  return TEAMS.find((team) => team.id === id);
}

export function driverById(id: string): Driver | undefined {
  return DRIVERS.find((driver) => driver.id === id);
}

// favorite_team у профілі колись зберігався назвою команди («Red Bull»), тепер — id
// («redbull»). Хелпер приймає обидва варіанти, щоб старі профілі не ламались.
export function normalizeTeamId(value: string | null | undefined): string {
  if (!value) return TEAMS[0].id;
  const byId = TEAMS.find((team) => team.id === value);
  if (byId) return byId.id;
  const byName = TEAMS.find(
    (team) => team.name.toLowerCase() === value.toLowerCase(),
  );
  return byName?.id ?? TEAMS[0].id;
}

export function teamLabel(value: string | null | undefined): string | null {
  if (!value) return null;
  return TEAMS.find((team) => team.id === value)?.name ?? value;
}

export function teamImage(id: string): string | null {
  return TEAM_PHOTOS[id]?.url ?? null;
}

export function driverImage(id: string): string | null {
  return DRIVER_PHOTOS[id]?.url ?? null;
}

export function nextRace(now = new Date()): Race | undefined {
  return CALENDAR.find((race) => new Date(`${race.end}T23:59:59Z`) >= now);
}

export function lastRace(now = new Date()): Race | undefined {
  const past = CALENDAR.filter((race) => new Date(`${race.end}T23:59:59Z`) < now);
  return past[past.length - 1];
}
