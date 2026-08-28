"""Синхронізація сезону з реальними даними Formula 1.

Джерело: Jolpica-F1 (https://api.jolpi.ca/ergast/f1/) — відкритий наступник Ergast,
без ключа й реєстрації, ті самі схеми відповідей.

Що робить:
  1. Тягне календар із розкладом сесій, результати всіх гонок і спринтів,
     кваліфікації, залік пілотів і конструкторів.
  2. Генерує src/lib/f1/season.ts — повну класифікацію кожного етапу.
  3. Генерує src/lib/f1/calendar.ts — календар із реальними датами й сесіями.
  4. Звіряє залік, порахований із гонок, із заліком від API. Розбіжність =
     помилка генерації, скрипт про неї кричить.

Запуск:  PYTHONIOENCODING=utf-8 python scripts/f1-sync.py
"""

import io
import json
import os
import time
import urllib.error
import urllib.request

SEASON = 2026
BASE = "https://api.jolpi.ca/ergast/f1"
UA = "ApexF1Portal/1.0 (https://github.com/Bohdan99py/apex-f1-portal)"
CACHE = "temp/f1-api"

# ── Локалізація ────────────────────────────────────────────────────────────────
# API віддає лише англійські назви. Українські тримаємо тут, ключ — circuitId.
CIRCUITS = {
    "albert_park": ("🇦🇺", "Австралія", "Гран-прі Австралії", "Альберт-Парк", "Мельбурн"),
    "shanghai": ("🇨🇳", "Китай", "Гран-прі Китаю", "Шанхай", "Шанхай"),
    "suzuka": ("🇯🇵", "Японія", "Гран-прі Японії", "Судзука", "Судзука"),
    "miami": ("🇺🇸", "США", "Гран-прі Маямі", "Маямі Інтернешнл Автодром", "Маямі"),
    "villeneuve": ("🇨🇦", "Канада", "Гран-прі Канади", "Жиль Вільнев", "Монреаль"),
    "monaco": ("🇲🇨", "Монако", "Гран-прі Монако", "Монте-Карло", "Монте-Карло"),
    "catalunya": ("🇪🇸", "Іспанія", "Гран-прі Барселони", "Барселона-Каталунья", "Барселона"),
    "red_bull_ring": ("🇦🇹", "Австрія", "Гран-прі Австрії", "Ред Булл Ринг", "Шпільберг"),
    "silverstone": ("🇬🇧", "Велика Британія", "Гран-прі Великої Британії", "Сільверстоун", "Сільверстоун"),
    "spa": ("🇧🇪", "Бельгія", "Гран-прі Бельгії", "Спа-Франкоршам", "Спа"),
    "hungaroring": ("🇭🇺", "Угорщина", "Гран-прі Угорщини", "Хунгароринг", "Будапешт"),
    "zandvoort": ("🇳🇱", "Нідерланди", "Гран-прі Нідерландів", "Зандворт", "Зандворт"),
    "monza": ("🇮🇹", "Італія", "Гран-прі Італії", "Монца", "Монца"),
    "madring": ("🇪🇸", "Іспанія", "Гран-прі Іспанії", "Мадринг", "Мадрид"),
    "baku": ("🇦🇿", "Азербайджан", "Гран-прі Азербайджану", "Міська траса Баку", "Баку"),
    "sepang": ("🇲🇾", "Малайзія", "Гран-прі Бахрейну в Малайзії", "Сепанг", "Куала-Лумпур"),
    "marina_bay": ("🇸🇬", "Сінгапур", "Гран-прі Сінгапуру", "Марина-Бей", "Сінгапур"),
    "americas": ("🇺🇸", "США", "Гран-прі США", "Траса Америк", "Остін"),
    "rodriguez": ("🇲🇽", "Мексика", "Гран-прі Мексики", "Ерманос Родрігес", "Мехіко"),
    "interlagos": ("🇧🇷", "Бразилія", "Гран-прі Бразилії", "Інтерлагос", "Сан-Паулу"),
    "vegas": ("🇺🇸", "США", "Гран-прі Лас-Вегаса", "Траса Лас-Вегас Стріп", "Лас-Вегас"),
    "losail": ("🇶🇦", "Катар", "Гран-прі Катару", "Лусаїл", "Лусаїл"),
    "yas_marina": ("🇦🇪", "ОАЕ", "Гран-прі Абу-Дабі", "Яс-Маріна", "Абу-Дабі"),
}

# Статуси сходів: API віддає англійський рядок, тут український переклад.
STATUS_UK = {
    "Finished": "Фініш",
    "Disqualified": "Дискваліфікація",
    "Accident": "Аварія",
    "Collision": "Зіткнення",
    "Collision damage": "Пошкодження після зіткнення",
    "Engine": "Двигун",
    "Power Unit": "Силовий агрегат",
    "Gearbox": "Коробка передач",
    "Transmission": "Трансмісія",
    "Hydraulics": "Гідравліка",
    "Brakes": "Гальма",
    "Suspension": "Підвіска",
    "Electrical": "Електрика",
    "Electronics": "Електроніка",
    "Overheating": "Перегрів",
    "Water leak": "Втрата охолоджувальної рідини",
    "Oil leak": "Втрата мастила",
    "Puncture": "Прокол",
    "Wheel": "Колесо",
    "Damage": "Пошкодження",
    "Fuel pressure": "Тиск палива",
    "Retired": "Зійшов",
    "Withdrew": "Знявся",
    "Did not start": "Не стартував",
    "Did not qualify": "Не пройшов кваліфікацію",
    "Illness": "Хвороба",
    "Debris": "Уламки на трасі",
}


# У проєкті свої id (вони ж імена файлів фото, ключі досьє й пресетів Лабораторії),
# тому id з API приводимо до наших. Все інше збігається один в один.
DRIVER_IDS = {
    "max_verstappen": "verstappen",
    "arvid_lindblad": "lindblad",
}
TEAM_IDS = {
    "red_bull": "redbull",
    "aston_martin": "astonmartin",
    "rb": "racingbulls",
}


def our_driver(value: str) -> str:
    return DRIVER_IDS.get(value, value)


def our_team(value: str) -> str:
    return TEAM_IDS.get(value, value)


def status_uk(value: str) -> str:
    if value in STATUS_UK:
        return STATUS_UK[value]
    if value.startswith("+") and "Lap" in value:
        laps = value.split()[0]
        return f"{laps} кола позаду"
    return value


def get(path: str) -> dict:
    """Запит із кешем на диску: повторний запуск не бомбить API."""
    os.makedirs(CACHE, exist_ok=True)
    name = path.strip("/").replace("/", "_").replace("?", "_").replace("&", "_")
    cached = os.path.join(CACHE, f"{name}.json")
    if os.path.exists(cached):
        with io.open(cached, encoding="utf-8") as handle:
            return json.load(handle)

    url = f"{BASE}/{path}"
    request = urllib.request.Request(
        url, headers={"User-Agent": UA, "Accept": "application/json"}
    )
    for attempt in range(4):
        try:
            with urllib.request.urlopen(request, timeout=60) as response:
                payload = json.load(response)
            break
        except urllib.error.HTTPError as error:
            if error.code == 429 and attempt < 3:
                time.sleep(5 * (attempt + 1))
                continue
            raise
    else:
        raise RuntimeError(f"не вдалося отримати {url}")

    with io.open(cached, "w", encoding="utf-8") as handle:
        json.dump(payload, handle, ensure_ascii=False)
    time.sleep(0.7)
    return payload


def esc(value: str) -> str:
    return value.replace(chr(92), chr(92) * 2).replace('"', chr(92) + '"')


def localized(uk: str, en: str) -> str:
    return '{ uk: "%s", en: "%s" }' % (esc(uk), esc(en))


def get_paged(path: str, inner_key: str) -> dict:
    """Jolpica ріже limit до 100, тому дані доводиться збирати сторінками.

    Один етап може розірватись між сторінками, тому гонки зливаємо за round,
    а внутрішні списки (Results / SprintResults / QualifyingResults) склеюємо.
    """
    merged: dict[int, dict] = {}
    offset = 0
    total = None
    while total is None or offset < total:
        page = get(f"{path}?limit=100&offset={offset}")["MRData"]
        total = int(page["total"])
        for race in page["RaceTable"]["Races"]:
            round_number = int(race["round"])
            if round_number not in merged:
                merged[round_number] = {**race, inner_key: []}
            merged[round_number][inner_key].extend(race.get(inner_key, []))
        offset += 100
    return merged


# ── 1. Календар ───────────────────────────────────────────────────────────────
races = get(f"{SEASON}/races.json?limit=40")["MRData"]["RaceTable"]["Races"]
print(f"етапів у календарі: {len(races)}")

missing = [r["Circuit"]["circuitId"] for r in races if r["Circuit"]["circuitId"] not in CIRCUITS]
if missing:
    raise SystemExit(f"НЕМАЄ ПЕРЕКЛАДУ для трас: {missing} — додай у CIRCUITS")

# ── 2. Результати ─────────────────────────────────────────────────────────────
results_by_round = get_paged(f"{SEASON}/results.json", "Results")
sprint_by_round = get_paged(f"{SEASON}/sprint.json", "SprintResults")
quali_by_round = get_paged(f"{SEASON}/qualifying.json", "QualifyingResults")
print(f"гонок з результатами: {len(results_by_round)}, спринтів: {len(sprint_by_round)}")


def classify(row: dict) -> str:
    text = row["positionText"]
    status = row["status"]
    if text == "R":
        return "dnf"
    if text == "D":
        return "dsq"
    if text in {"W", "N", "F", "E"}:
        return "dns"
    if status == "Did not start":
        return "dns"
    return "finished"


season_blocks = []
computed_points: dict[str, int] = {}

for round_number in sorted(results_by_round):
    race = results_by_round[round_number]
    rows = []
    fastest_driver = None

    for row in race["Results"]:
        entry_driver = our_driver(row["Driver"]["driverId"])
        status = classify(row)
        points = int(float(row["points"]))
        computed_points[entry_driver] = computed_points.get(entry_driver, 0) + points

        fastest = row.get("FastestLap")
        if fastest and fastest.get("rank") == "1":
            fastest_driver = entry_driver

        finished = status == "finished"
        position = int(row["position"]) if finished else None
        gap = row.get("Time", {}).get("time") if finished else None

        rows.append(
            "      {\n"
            f'        driverId: "{entry_driver}",\n'
            f"        position: {position if position is not None else 'null'},\n"
            f'        status: "{status}",\n'
            f'        grid: {int(row["grid"])},\n'
            f'        laps: {int(row["laps"])},\n'
            f"        points: {points},\n"
            f'        gap: {json.dumps(gap, ensure_ascii=False) if gap else "null"},\n'
            f"        reason: {localized(status_uk(row['status']), row['status'])},\n"
            "      },"
        )

    sprint_rows = "null"
    if round_number in sprint_by_round:
        entries = []
        for row in sprint_by_round[round_number]["SprintResults"]:
            sprint_driver = our_driver(row["Driver"]["driverId"])
            points = int(float(row["points"]))
            computed_points[sprint_driver] = computed_points.get(sprint_driver, 0) + points
            entries.append(
                "      {\n"
                f'        driverId: "{sprint_driver}",\n'
                f'        position: {int(row["position"])},\n'
                f"        points: {points},\n"
                "      },"
            )
        sprint_rows = "[\n" + "\n".join(entries) + "\n    ]"

    pole = None
    if round_number in quali_by_round:
        pole = our_driver(quali_by_round[round_number]["QualifyingResults"][0]["Driver"]["driverId"])
    if pole is None:
        for row in race["Results"]:
            if int(row["grid"]) == 1:
                pole = our_driver(row["Driver"]["driverId"])
                break

    laps = max(int(row["laps"]) for row in race["Results"])
    season_blocks.append(
        f"  {round_number}: {{\n"
        f"    round: {round_number},\n"
        f"    laps: {laps},\n"
        f'    pole: {json.dumps(pole)},\n'
        f'    fastestLap: {json.dumps(fastest_driver)},\n'
        "    classification: [\n"
        + "\n".join(rows)
        + "\n    ],\n"
        f"    sprint: {sprint_rows},\n"
        "  },"
    )

season_ts = '''import type { Localized } from "./types";

// ЗГЕНЕРОВАНО: scripts/f1-sync.py — НЕ РЕДАГУВАТИ РУКАМИ.
// Джерело: Jolpica-F1 (https://api.jolpi.ca/ergast/f1/), відкритий наступник Ergast.
// Оновити після чергового Гран-прі:
//   PYTHONIOENCODING=utf-8 python scripts/f1-sync.py
//
// ЦЕ ДЖЕРЕЛО ПРАВДИ ДЛЯ ЗАЛІКУ: очки пілотів і команд рахуються звідси
// (див. src/lib/f1/standings.ts), а не проставляються руками.

export type RaceStatus = "finished" | "dnf" | "dns" | "dsq";

export type ClassificationRow = {
  driverId: string;
  position: number | null;
  status: RaceStatus;
  grid: number;
  laps: number;
  points: number;
  /** Час переможця або відставання, як віддає API. */
  gap: string | null;
  reason: Localized;
};

export type SprintRow = {
  driverId: string;
  position: number;
  points: number;
};

export type RoundResult = {
  round: number;
  laps: number;
  pole: string | null;
  fastestLap: string | null;
  classification: ClassificationRow[];
  sprint: SprintRow[] | null;
};

export const SEASON_RESULTS: Record<number, RoundResult> = {
'''
season_ts += "\n".join(season_blocks)
season_ts += """
};

export const COMPLETED_ROUNDS = Object.keys(SEASON_RESULTS)
  .map(Number)
  .sort((a, b) => a - b);

export function roundResult(round: number): RoundResult | undefined {
  return SEASON_RESULTS[round];
}
"""

io.open("src/lib/f1/season.ts", "w", encoding="utf-8", newline="").write(season_ts)
print("записано src/lib/f1/season.ts")

# ── 3. Календар у TS ──────────────────────────────────────────────────────────
SESSION_KEYS = [
    ("FirstPractice", "fp1"),
    ("SecondPractice", "fp2"),
    ("ThirdPractice", "fp3"),
    ("SprintQualifying", "sq"),
    ("Sprint", "sprint"),
    ("Qualifying", "quali"),
]

calendar_blocks = []
for race in races:
    round_number = int(race["round"])
    circuit_id = race["Circuit"]["circuitId"]
    flag, country_uk, gp_uk, circuit_uk, city_uk = CIRCUITS[circuit_id]
    location = race["Circuit"]["Location"]

    sessions = []
    for api_key, our_key in SESSION_KEYS:
        block = race.get(api_key)
        if not block:
            continue
        sessions.append(
            f'      {{ id: "{our_key}", date: "{block["date"]}", time: {json.dumps(block.get("time"))} }},'
        )
    sessions.append(
        f'      {{ id: "race", date: "{race["date"]}", time: {json.dumps(race.get("time"))} }},'
    )

    calendar_blocks.append(
        "  {\n"
        f"    round: {round_number},\n"
        f'    circuitId: "{circuit_id}",\n'
        f'    flag: "{flag}",\n'
        f"    country: {localized(country_uk, location['country'])},\n"
        f"    gp: {localized(gp_uk, race['raceName'])},\n"
        f"    circuit: {localized(circuit_uk, race['Circuit']['circuitName'])},\n"
        f"    city: {localized(city_uk, location['locality'])},\n"
        f'    date: "{race["date"]}",\n'
        f'    sprint: {"true" if "Sprint" in race else "false"},\n'
        "    sessions: [\n" + "\n".join(sessions) + "\n    ],\n"
        "  },"
    )

calendar_ts = '''import type { Localized } from "./types";

// ЗГЕНЕРОВАНО: scripts/f1-sync.py — НЕ РЕДАГУВАТИ РУКАМИ.
// Джерело: Jolpica-F1. Українські назви трас лежать у словнику CIRCUITS
// всередині скрипта — нову трасу треба перекласти там.

export type SessionId = "fp1" | "fp2" | "fp3" | "sq" | "sprint" | "quali" | "race";

export type RaceSession = {
  id: SessionId;
  date: string;
  /** UTC, як віддає API. Порожньо, якщо час ще не оголошено. */
  time: string | null;
};

export type CalendarRace = {
  round: number;
  circuitId: string;
  flag: string;
  country: Localized;
  gp: Localized;
  circuit: Localized;
  city: Localized;
  /** Дата гонки. Вікенд починається з першої сесії у sessions. */
  date: string;
  sprint: boolean;
  sessions: RaceSession[];
};

export const RACE_CALENDAR: CalendarRace[] = [
'''
calendar_ts += "\n".join(calendar_blocks)
calendar_ts += """
];

export function calendarRace(round: number): CalendarRace | undefined {
  return RACE_CALENDAR.find((race) => race.round === round);
}

/** Перша сесія вікенду — від неї рахуємо початок етапу. */
export function weekendStart(race: CalendarRace): string {
  return race.sessions[0]?.date ?? race.date;
}
"""

io.open("src/lib/f1/calendar.ts", "w", encoding="utf-8", newline="").write(calendar_ts)
print("записано src/lib/f1/calendar.ts")

# ── 4. Звірка заліку ──────────────────────────────────────────────────────────
standings = get(f"{SEASON}/driverstandings.json")["MRData"]["StandingsTable"][
    "StandingsLists"
]
api_points = {
    our_driver(row["Driver"]["driverId"]): int(float(row["points"]))
    for row in standings[0]["DriverStandings"]
}

problems = []
for standing_driver, points in sorted(api_points.items(), key=lambda kv: -kv[1]):
    ours = computed_points.get(standing_driver, 0)
    if ours != points:
        problems.append(f"  {standing_driver}: у нас {ours}, в API {points}")

if problems:
    print("РОЗБІЖНІСТЬ У ЗАЛІКУ:")
    print("\n".join(problems))
else:
    print(f"залік збігається з API по всіх {len(api_points)} пілотах")

# ── 5. Довідка по пілотах і командах ──────────────────────────────────────────
drivers = get(f"{SEASON}/drivers.json?limit=50")["MRData"]["DriverTable"]["Drivers"]
constructors = get(f"{SEASON}/constructors.json?limit=50")["MRData"]["ConstructorTable"][
    "Constructors"
]

report = {
    "drivers": [
        {
            "id": our_driver(d["driverId"]),
            "code": d.get("code"),
            "number": d.get("permanentNumber"),
            "name": f"{d['givenName']} {d['familyName']}",
            "nationality": d.get("nationality"),
            "born": d.get("dateOfBirth"),
        }
        for d in drivers
    ],
    "constructors": [
        {"id": our_team(c["constructorId"]), "name": c["name"], "nationality": c.get("nationality")}
        for c in constructors
    ],
    "points": api_points,
}
io.open("temp/f1-api/report.json", "w", encoding="utf-8").write(
    json.dumps(report, ensure_ascii=False, indent=1)
)
print(f"пілотів: {len(drivers)}, команд: {len(constructors)} — довідка в temp/f1-api/report.json")
