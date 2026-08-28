import type { Localized } from "./types";

export type CircuitFacts = {
  lengthKm: number;
  turns: number;
  laps: number;
  firstGp: number;
  direction: "cw" | "ccw";
  note: Localized;
};

// Довжина, кількість поворотів і рік першого Гран-прі — реальні характеристики трас.
// Кількість кіл для проведених етапів збігається з season.ts.
export const CIRCUITS: Record<number, CircuitFacts> = {
  1: {
    lengthKm: 5.278,
    turns: 14,
    laps: 58,
    firstGp: 1996,
    direction: "cw",
    note: {
      uk: "Парковий трек навколо озера: швидкі зв'язки, стіни близько й майже немає зон вильоту.",
      en: "A parkland track around a lake: quick sequences, close walls and almost no run-off.",
    },
  },
  2: {
    lengthKm: 5.451,
    turns: 16,
    laps: 56,
    firstGp: 2004,
    direction: "cw",
    note: {
      uk: "Перший поворот — спіраль, що звужується понад 180 градусів і вбиває передню ліву гуму.",
      en: "Turn one is a tightening spiral of more than 180 degrees that destroys the front-left tyre.",
    },
  },
  3: {
    lengthKm: 5.807,
    turns: 18,
    laps: 53,
    firstGp: 1987,
    direction: "cw",
    note: {
      uk: "Єдина траса календаря у вигляді вісімки. Перший сектор — еталон швидких змін напрямку.",
      en: "The only figure-of-eight layout on the calendar. Sector one is the benchmark for direction changes.",
    },
  },
  4: {
    lengthKm: 5.412,
    turns: 19,
    laps: 57,
    firstGp: 2022,
    direction: "ccw",
    note: {
      uk: "Траса навколо стадіону Hard Rock: три довгі прямі й повільний технічний третій сектор.",
      en: "A circuit around the Hard Rock Stadium: three long straights and a slow technical third sector.",
    },
  },
  5: {
    lengthKm: 4.361,
    turns: 14,
    laps: 70,
    firstGp: 1978,
    direction: "cw",
    note: {
      uk: "Острівна траса з жорсткими гальмуваннями і «стіною чемпіонів» на виході з останньої шикани.",
      en: "An island circuit of heavy braking zones, ending with the Wall of Champions at the final chicane.",
    },
  },
  6: {
    lengthKm: 3.337,
    turns: 19,
    laps: 78,
    firstGp: 1950,
    direction: "cw",
    note: {
      uk: "Найповільніша і найвужча траса сезону. Помилка в сантиметр — і вікенд закінчено.",
      en: "The slowest and narrowest track of the year. A centimetre of error ends the weekend.",
    },
  },
  7: {
    lengthKm: 4.657,
    turns: 14,
    laps: 66,
    firstGp: 1991,
    direction: "cw",
    note: {
      uk: "Еталон для оцінки боліда: тут є все — швидкі дуги, повільні шпильки й довга пряма.",
      en: "The benchmark for judging a car: fast arcs, slow hairpins and a long straight, all in one lap.",
    },
  },
  8: {
    lengthKm: 4.318,
    turns: 10,
    laps: 71,
    firstGp: 1970,
    direction: "cw",
    note: {
      uk: "Найкоротше коло календаря: десять поворотів, три зони DRS і різкий перепад висоти.",
      en: "The shortest lap of the calendar: ten corners, three DRS zones and a sharp elevation change.",
    },
  },
  9: {
    lengthKm: 5.891,
    turns: 18,
    laps: 52,
    firstGp: 1950,
    direction: "cw",
    note: {
      uk: "Колишній військовий аеродром і батьківщина чемпіонату. Мегготтс-Беккеттс проходять на 280 км/год.",
      en: "A former airfield and the birthplace of the championship. Maggotts-Becketts is taken at 280 km/h.",
    },
  },
  10: {
    lengthKm: 7.004,
    turns: 19,
    laps: 44,
    firstGp: 1950,
    direction: "cw",
    note: {
      uk: "Найдовше коло сезону в Арденнах, де на різних кінцях траси буває різна погода.",
      en: "The longest lap of the season, in the Ardennes, where one end of the track can be wet and the other dry.",
    },
  },
  11: {
    lengthKm: 4.381,
    turns: 14,
    laps: 70,
    firstGp: 1986,
    direction: "cw",
    note: {
      uk: "«Монако без стін»: вузько, звивисто й майже неможливо обігнати без різниці в стратегії.",
      en: "'Monaco without walls': narrow, twisty and near-impossible to pass on without a strategy offset.",
    },
  },
  12: {
    lengthKm: 4.259,
    turns: 14,
    laps: 72,
    firstGp: 1952,
    direction: "cw",
    note: {
      uk: "Дюнна траса з профільованими поворотами: банкінг Арені дозволяє проходити віраж удвох.",
      en: "A dune circuit with banked corners: the Arena banking lets two cars go through side by side.",
    },
  },
  13: {
    lengthKm: 5.793,
    turns: 11,
    laps: 53,
    firstGp: 1950,
    direction: "cw",
    note: {
      uk: "«Храм швидкості»: найнижче притискання сезону і найвища середня швидкість кола.",
      en: "The Temple of Speed: the lowest downforce of the year and the highest average lap speed.",
    },
  },
  14: {
    lengthKm: 4.657,
    turns: 14,
    laps: 66,
    firstGp: 1991,
    direction: "cw",
    note: {
      uk: "Другий візит у Барселону за сезон — восени трек холодніший, і гума працює інакше.",
      en: "A second Barcelona visit in one season — in autumn the track is cooler and the tyres behave differently.",
    },
  },
  15: {
    lengthKm: 6.003,
    turns: 20,
    laps: 51,
    firstGp: 2016,
    direction: "ccw",
    note: {
      uk: "Два кілометри прямої і вузька ділянка під стінами старого міста — рекорд за кількістю обгонів.",
      en: "Two kilometres of straight and a narrow squeeze under the old city walls — the overtaking record holder.",
    },
  },
  16: {
    lengthKm: 5.543,
    turns: 15,
    laps: 56,
    firstGp: 1999,
    direction: "cw",
    note: {
      uk: "Широка траса з двома довгими прямими, спекою під 35 градусів і зливами в другій половині дня.",
      en: "A wide track with two long straights, 35-degree heat and afternoon downpours.",
    },
  },
  17: {
    lengthKm: 4.94,
    turns: 19,
    laps: 62,
    firstGp: 2008,
    direction: "ccw",
    note: {
      uk: "Нічна міська траса під прожекторами: найдовша гонка сезону за часом і найважча фізично.",
      en: "A floodlit night street circuit: the longest race of the season by time and the toughest physically.",
    },
  },
  18: {
    lengthKm: 5.513,
    turns: 20,
    laps: 56,
    firstGp: 2012,
    direction: "ccw",
    note: {
      uk: "Перший поворот — крутий підйом наосліп; далі секція, змальована з Сільверстоуна.",
      en: "Turn one is a steep blind climb; then comes a section modelled on Silverstone.",
    },
  },
  19: {
    lengthKm: 4.304,
    turns: 17,
    laps: 71,
    firstGp: 1963,
    direction: "ccw",
    note: {
      uk: "2200 метрів над рівнем моря: розріджене повітря забирає притискання й ускладнює охолодження.",
      en: "2,200 metres above sea level: thin air costs downforce and makes cooling difficult.",
    },
  },
  20: {
    lengthKm: 4.309,
    turns: 15,
    laps: 71,
    firstGp: 1973,
    direction: "ccw",
    note: {
      uk: "Проти годинникової стрілки, з перепадом висоти й підйомом до старт-фінішу, де вирішувались титули.",
      en: "Anti-clockwise, with elevation change and a climb to the line where titles have been decided.",
    },
  },
  21: {
    lengthKm: 6.201,
    turns: 17,
    laps: 50,
    firstGp: 2023,
    direction: "ccw",
    note: {
      uk: "Найшвидша міська траса сезону: гонка вночі по Стрипу при температурі близько десяти градусів.",
      en: "The fastest street circuit of the year: a night race down the Strip at around ten degrees.",
    },
  },
  22: {
    lengthKm: 5.419,
    turns: 16,
    laps: 57,
    firstGp: 2021,
    direction: "cw",
    note: {
      uk: "Побудована для мотоциклів: суцільні швидкі дуги, через які навантаження на шию найвище в сезоні.",
      en: "Built for motorcycles: a run of fast arcs that put the highest neck loads of the season on drivers.",
    },
  },
  23: {
    lengthKm: 5.281,
    turns: 16,
    laps: 58,
    firstGp: 2009,
    direction: "ccw",
    note: {
      uk: "Гонка від заходу сонця до ночі: за дистанцію температура треку падає, і баланс боліда їде.",
      en: "A race from sunset into night: the track temperature drops through the distance and the balance shifts.",
    },
  },
};

export function circuitFacts(round: number): CircuitFacts | undefined {
  return CIRCUITS[round];
}
