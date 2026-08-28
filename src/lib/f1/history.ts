import type { Localized } from "./types";

// Імена пілотів і назви команд подані латиницею — так їх пишуть у результатах FIA
// і в усіх довідниках, тому таблиця читається однаково обома мовами.
// Кубок конструкторів існує з 1958 року, тому до нього поле constructor порожнє.

export type ChampionSeason = {
  year: number;
  driver: string;
  flag: string;
  team: string;
  constructor: string | null;
};

export const CHAMPIONS: ChampionSeason[] = [
  { year: 1950, driver: "Giuseppe Farina", flag: "🇮🇹", team: "Alfa Romeo", constructor: null },
  { year: 1951, driver: "Juan Manuel Fangio", flag: "🇦🇷", team: "Alfa Romeo", constructor: null },
  { year: 1952, driver: "Alberto Ascari", flag: "🇮🇹", team: "Ferrari", constructor: null },
  { year: 1953, driver: "Alberto Ascari", flag: "🇮🇹", team: "Ferrari", constructor: null },
  { year: 1954, driver: "Juan Manuel Fangio", flag: "🇦🇷", team: "Maserati / Mercedes", constructor: null },
  { year: 1955, driver: "Juan Manuel Fangio", flag: "🇦🇷", team: "Mercedes", constructor: null },
  { year: 1956, driver: "Juan Manuel Fangio", flag: "🇦🇷", team: "Ferrari", constructor: null },
  { year: 1957, driver: "Juan Manuel Fangio", flag: "🇦🇷", team: "Maserati", constructor: null },
  { year: 1958, driver: "Mike Hawthorn", flag: "🇬🇧", team: "Ferrari", constructor: "Vanwall" },
  { year: 1959, driver: "Jack Brabham", flag: "🇦🇺", team: "Cooper", constructor: "Cooper" },
  { year: 1960, driver: "Jack Brabham", flag: "🇦🇺", team: "Cooper", constructor: "Cooper" },
  { year: 1961, driver: "Phil Hill", flag: "🇺🇸", team: "Ferrari", constructor: "Ferrari" },
  { year: 1962, driver: "Graham Hill", flag: "🇬🇧", team: "BRM", constructor: "BRM" },
  { year: 1963, driver: "Jim Clark", flag: "🇬🇧", team: "Lotus", constructor: "Lotus" },
  { year: 1964, driver: "John Surtees", flag: "🇬🇧", team: "Ferrari", constructor: "Ferrari" },
  { year: 1965, driver: "Jim Clark", flag: "🇬🇧", team: "Lotus", constructor: "Lotus" },
  { year: 1966, driver: "Jack Brabham", flag: "🇦🇺", team: "Brabham", constructor: "Brabham" },
  { year: 1967, driver: "Denny Hulme", flag: "🇳🇿", team: "Brabham", constructor: "Brabham" },
  { year: 1968, driver: "Graham Hill", flag: "🇬🇧", team: "Lotus", constructor: "Lotus" },
  { year: 1969, driver: "Jackie Stewart", flag: "🇬🇧", team: "Matra", constructor: "Matra" },
  { year: 1970, driver: "Jochen Rindt", flag: "🇦🇹", team: "Lotus", constructor: "Lotus" },
  { year: 1971, driver: "Jackie Stewart", flag: "🇬🇧", team: "Tyrrell", constructor: "Tyrrell" },
  { year: 1972, driver: "Emerson Fittipaldi", flag: "🇧🇷", team: "Lotus", constructor: "Lotus" },
  { year: 1973, driver: "Jackie Stewart", flag: "🇬🇧", team: "Tyrrell", constructor: "Lotus" },
  { year: 1974, driver: "Emerson Fittipaldi", flag: "🇧🇷", team: "McLaren", constructor: "McLaren" },
  { year: 1975, driver: "Niki Lauda", flag: "🇦🇹", team: "Ferrari", constructor: "Ferrari" },
  { year: 1976, driver: "James Hunt", flag: "🇬🇧", team: "McLaren", constructor: "Ferrari" },
  { year: 1977, driver: "Niki Lauda", flag: "🇦🇹", team: "Ferrari", constructor: "Ferrari" },
  { year: 1978, driver: "Mario Andretti", flag: "🇺🇸", team: "Lotus", constructor: "Lotus" },
  { year: 1979, driver: "Jody Scheckter", flag: "🇿🇦", team: "Ferrari", constructor: "Ferrari" },
  { year: 1980, driver: "Alan Jones", flag: "🇦🇺", team: "Williams", constructor: "Williams" },
  { year: 1981, driver: "Nelson Piquet", flag: "🇧🇷", team: "Brabham", constructor: "Williams" },
  { year: 1982, driver: "Keke Rosberg", flag: "🇫🇮", team: "Williams", constructor: "Ferrari" },
  { year: 1983, driver: "Nelson Piquet", flag: "🇧🇷", team: "Brabham", constructor: "Ferrari" },
  { year: 1984, driver: "Niki Lauda", flag: "🇦🇹", team: "McLaren", constructor: "McLaren" },
  { year: 1985, driver: "Alain Prost", flag: "🇫🇷", team: "McLaren", constructor: "McLaren" },
  { year: 1986, driver: "Alain Prost", flag: "🇫🇷", team: "McLaren", constructor: "Williams" },
  { year: 1987, driver: "Nelson Piquet", flag: "🇧🇷", team: "Williams", constructor: "Williams" },
  { year: 1988, driver: "Ayrton Senna", flag: "🇧🇷", team: "McLaren", constructor: "McLaren" },
  { year: 1989, driver: "Alain Prost", flag: "🇫🇷", team: "McLaren", constructor: "McLaren" },
  { year: 1990, driver: "Ayrton Senna", flag: "🇧🇷", team: "McLaren", constructor: "McLaren" },
  { year: 1991, driver: "Ayrton Senna", flag: "🇧🇷", team: "McLaren", constructor: "McLaren" },
  { year: 1992, driver: "Nigel Mansell", flag: "🇬🇧", team: "Williams", constructor: "Williams" },
  { year: 1993, driver: "Alain Prost", flag: "🇫🇷", team: "Williams", constructor: "Williams" },
  { year: 1994, driver: "Michael Schumacher", flag: "🇩🇪", team: "Benetton", constructor: "Williams" },
  { year: 1995, driver: "Michael Schumacher", flag: "🇩🇪", team: "Benetton", constructor: "Benetton" },
  { year: 1996, driver: "Damon Hill", flag: "🇬🇧", team: "Williams", constructor: "Williams" },
  { year: 1997, driver: "Jacques Villeneuve", flag: "🇨🇦", team: "Williams", constructor: "Williams" },
  { year: 1998, driver: "Mika Hakkinen", flag: "🇫🇮", team: "McLaren", constructor: "McLaren" },
  { year: 1999, driver: "Mika Hakkinen", flag: "🇫🇮", team: "McLaren", constructor: "Ferrari" },
  { year: 2000, driver: "Michael Schumacher", flag: "🇩🇪", team: "Ferrari", constructor: "Ferrari" },
  { year: 2001, driver: "Michael Schumacher", flag: "🇩🇪", team: "Ferrari", constructor: "Ferrari" },
  { year: 2002, driver: "Michael Schumacher", flag: "🇩🇪", team: "Ferrari", constructor: "Ferrari" },
  { year: 2003, driver: "Michael Schumacher", flag: "🇩🇪", team: "Ferrari", constructor: "Ferrari" },
  { year: 2004, driver: "Michael Schumacher", flag: "🇩🇪", team: "Ferrari", constructor: "Ferrari" },
  { year: 2005, driver: "Fernando Alonso", flag: "🇪🇸", team: "Renault", constructor: "Renault" },
  { year: 2006, driver: "Fernando Alonso", flag: "🇪🇸", team: "Renault", constructor: "Renault" },
  { year: 2007, driver: "Kimi Raikkonen", flag: "🇫🇮", team: "Ferrari", constructor: "Ferrari" },
  { year: 2008, driver: "Lewis Hamilton", flag: "🇬🇧", team: "McLaren", constructor: "Ferrari" },
  { year: 2009, driver: "Jenson Button", flag: "🇬🇧", team: "Brawn", constructor: "Brawn" },
  { year: 2010, driver: "Sebastian Vettel", flag: "🇩🇪", team: "Red Bull", constructor: "Red Bull" },
  { year: 2011, driver: "Sebastian Vettel", flag: "🇩🇪", team: "Red Bull", constructor: "Red Bull" },
  { year: 2012, driver: "Sebastian Vettel", flag: "🇩🇪", team: "Red Bull", constructor: "Red Bull" },
  { year: 2013, driver: "Sebastian Vettel", flag: "🇩🇪", team: "Red Bull", constructor: "Red Bull" },
  { year: 2014, driver: "Lewis Hamilton", flag: "🇬🇧", team: "Mercedes", constructor: "Mercedes" },
  { year: 2015, driver: "Lewis Hamilton", flag: "🇬🇧", team: "Mercedes", constructor: "Mercedes" },
  { year: 2016, driver: "Nico Rosberg", flag: "🇩🇪", team: "Mercedes", constructor: "Mercedes" },
  { year: 2017, driver: "Lewis Hamilton", flag: "🇬🇧", team: "Mercedes", constructor: "Mercedes" },
  { year: 2018, driver: "Lewis Hamilton", flag: "🇬🇧", team: "Mercedes", constructor: "Mercedes" },
  { year: 2019, driver: "Lewis Hamilton", flag: "🇬🇧", team: "Mercedes", constructor: "Mercedes" },
  { year: 2020, driver: "Lewis Hamilton", flag: "🇬🇧", team: "Mercedes", constructor: "Mercedes" },
  { year: 2021, driver: "Max Verstappen", flag: "🇳🇱", team: "Red Bull", constructor: "Mercedes" },
  { year: 2022, driver: "Max Verstappen", flag: "🇳🇱", team: "Red Bull", constructor: "Red Bull" },
  { year: 2023, driver: "Max Verstappen", flag: "🇳🇱", team: "Red Bull", constructor: "Red Bull" },
  { year: 2024, driver: "Max Verstappen", flag: "🇳🇱", team: "Red Bull", constructor: "McLaren" },
  { year: 2025, driver: "Lando Norris", flag: "🇬🇧", team: "McLaren", constructor: "McLaren" },
];

export type EraPhoto = {
  url: string;
  author: string;
  license: string;
  page: string;
};

export type Era = {
  id: string;
  from: number;
  to: number;
  title: Localized;
  text: Localized;
  /** Знімок саме того боліда чи пілота, про якого йде текст. */
  photo: EraPhoto;
};

// Знімки епох: Wikimedia Commons, вільні ліцензії. Автор і ліцензія показуються
// під фото — цього вимагають CC BY / CC BY-SA.
export const ERA_PHOTOS: Record<string, EraPhoto> = {
  "front-engine": {
    url: "/f1/history/front-engine.jpg",
    author: "Harry Pot for Anefo",
    license: "CC0",
    page: "https://commons.wikimedia.org/wiki/File:Grote_Prijs_van_Nederland_Zandvoort._Vooraan_J._M._Fangio_in_Mercedes_(de_latere,_Bestanddeelnr_907-1903.jpg",
  },
  "rear-engine": {
    url: "/f1/history/rear-engine.jpg",
    author: "Nationaal Archief",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Jim_Clark_Zandvoort_1963.jpg",
  },
  "wings": {
    url: "/f1/history/wings.jpg",
    author: "Lothar Spurzem",
    license: "CC BY-SA 3.0 de",
    page: "https://commons.wikimedia.org/wiki/File:1971_Emerson_Fittipaldi,_Lotus_72_(kl).JPG",
  },
  "ground-effect": {
    url: "/f1/history/ground-effect.jpg",
    author: "Milan Tošnar",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:Lotus_79,_R._Peterson_(1978).jpg",
  },
  "turbo": {
    url: "/f1/history/turbo.jpg",
    author: "Peter Long",
    license: "CC BY 2.0",
    page: "https://commons.wikimedia.org/wiki/File:Prost_Renault_RE40.jpg",
  },
  "electronics": {
    url: "/f1/history/electronics.jpg",
    author: "wileynorwichphoto",
    license: "CC BY 2.0",
    page: "https://commons.wikimedia.org/wiki/File:Ayrton_Senna_McLaren_MP4-6_1991_United_States.jpg",
  },
  "ferrari-era": {
    url: "/f1/history/ferrari-era.jpg",
    author: "Rick Dikeman",
    license: "CC BY-SA 3.0",
    page: "https://commons.wikimedia.org/wiki/File:Michael_Schumacher_Ferrari_2004.jpg",
  },
  "hybrid": {
    url: "/f1/history/hybrid.jpg",
    author: "Andrew Locking",
    license: "CC BY 2.0",
    page: "https://commons.wikimedia.org/wiki/File:Hamilton_-_2016_Monaco_GP_02.jpg",
  },
  "modern": {
    url: "/f1/history/modern.jpg",
    author: "Calreyn88",
    license: "CC BY-SA 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2023_Red_Bull_RB19.jpg",
  },
  "2026": {
    url: "/f1/history/2026.jpg",
    author: "Liauzh",
    license: "CC BY 4.0",
    page: "https://commons.wikimedia.org/wiki/File:2026_Chinese_GP_-_Mercedes_-_W17.jpg",
  },
};

export const ERAS: Era[] = [
  {
    id: "front-engine",
    photo: ERA_PHOTOS["front-engine"],
    from: 1950,
    to: 1958,
    title: { uk: "Двигун спереду", en: "The front-engine years" },
    text: {
      uk: "Перший чемпіонат стартував 13 травня 1950 року в Сільверстоуні. Боліди були переробленими довоєнними машинами з двигуном перед пілотом, шоломи — шкіряними, а ременів безпеки не було взагалі: вважалося безпечніше вилетіти з машини, ніж горіти в ній. П'ять титулів із перших восьми взяв Фанхіо.",
      en: "The first championship began on 13 May 1950 at Silverstone. The cars were reworked pre-war machines with the engine ahead of the driver, helmets were leather and there were no seatbelts at all: being thrown clear was considered safer than burning in the car. Fangio took five of the first eight titles.",
    },
  },
  {
    id: "rear-engine",
    photo: ERA_PHOTOS["rear-engine"],
    from: 1959,
    to: 1967,
    title: { uk: "Революція Cooper", en: "The Cooper revolution" },
    text: {
      uk: "Маленька британська Cooper переставила двигун за спину пілота — і виграла два титули поспіль. За два роки так зробили всі. Тоді ж у чемпіонат прийшли Lotus Коліна Чепмена з монококом замість трубчастої рами: жорсткіше, легше і безпечніше.",
      en: "The small British Cooper team moved the engine behind the driver and won two titles in a row. Within two years everyone had copied it. The same era brought Colin Chapman's Lotus and the monocoque chassis instead of a tubular frame: stiffer, lighter and safer.",
    },
  },
  {
    id: "wings",
    photo: ERA_PHOTOS.wings,
    from: 1968,
    to: 1976,
    title: { uk: "Антикрила і спонсори", en: "Wings and sponsors" },
    text: {
      uk: "У 1968-му на боліди поставили антикрила, а Lotus вийшов у кольорах тютюнового спонсора — обидва рішення змінили спорт назавжди. Паралельно Джекі Стюарт майже поодинці боровся за безпеку: бар'єри, медичний персонал, ремені. Його не любили за це, але саме тоді гонщики перестали гинути щосезону.",
      en: "Wings arrived in 1968, and Lotus ran in the colours of a tobacco sponsor — both changed the sport for good. At the same time Jackie Stewart fought almost alone for safety: barriers, medical crews, seatbelts. He was disliked for it, but that is when drivers stopped dying every season.",
    },
  },
  {
    id: "ground-effect",
    photo: ERA_PHOTOS["ground-effect"],
    from: 1977,
    to: 1982,
    title: { uk: "Граунд-ефект", en: "Ground effect" },
    text: {
      uk: "Lotus 78 перетворив днище боліда на перевернуте крило: машину присмоктувало до асфальту, швидкість у поворотах зросла стрибком. Перевантаження стали такими, що пілоти непритомніли, і в 1983-му граунд-ефект заборонили — щоб повернути його вже у 2022-му, але в керованому вигляді.",
      en: "The Lotus 78 turned the floor of the car into an inverted wing: the car was sucked to the road and cornering speeds jumped. The loads became so high that drivers blacked out, and ground effect was banned in 1983 — only to return in 2022 in a controlled form.",
    },
  },
  {
    id: "turbo",
    photo: ERA_PHOTOS.turbo,
    from: 1983,
    to: 1988,
    title: { uk: "Турбоери", en: "The turbo era" },
    text: {
      uk: "Renault привезла турбодвигун ще у 1977-му, і з нього сміялись. За п'ять років сміятись перестали: у кваліфікації мотори видавали понад 1000 кінських сил на півтора літра об'єму й жили рівно одне коло. У 1989-му турбо заборонили.",
      en: "Renault brought a turbo engine in 1977 and was laughed at. Five years later nobody was laughing: in qualifying the engines made over 1,000 horsepower from a litre and a half and lasted exactly one lap. Turbos were banned in 1989.",
    },
  },
  {
    id: "electronics",
    photo: ERA_PHOTOS.electronics,
    from: 1989,
    to: 1999,
    title: { uk: "Електроніка і 1994 рік", en: "Electronics and 1994" },
    text: {
      uk: "Активна підвіска, трекшн-контроль, ABS — на початку 90-х болід став наполовину комп'ютером. Після загибелі Сенни й Ратценбергера в Імолі-1994 FIA вирізала майже всі електронні помічники й почала переробляти траси. Це найважчий і найважливіший перелом в історії чемпіонату.",
      en: "Active suspension, traction control, ABS — by the early 1990s the car was half computer. After Senna and Ratzenberger died at Imola in 1994 the FIA stripped out almost every electronic aid and began redesigning circuits. It is the hardest and most important turning point in the sport's history.",
    },
  },
  {
    id: "ferrari-era",
    photo: ERA_PHOTOS["ferrari-era"],
    from: 2000,
    to: 2009,
    title: { uk: "Ера Шумахера", en: "The Schumacher era" },
    text: {
      uk: "П'ять титулів поспіль із Ferrari — досі найдовша чемпіонська серія одного пілота. Команда працювала як конвеєр: Шумахер, Тодт, Брон і Байрн вибудували систему, яку решта наздоганяла роками. Кінець ері поклали Алонсо і зміна регламенту.",
      en: "Five consecutive titles with Ferrari — still the longest championship run by one driver. The team worked like a production line: Schumacher, Todt, Brawn and Byrne built a system the rest spent years catching up with. Alonso and a rules change ended it.",
    },
  },
  {
    id: "hybrid",
    photo: ERA_PHOTOS.hybrid,
    from: 2014,
    to: 2021,
    title: { uk: "Гібридна ера", en: "The hybrid era" },
    text: {
      uk: "З 2014-го замість двигуна — силовий агрегат: турбо V6 плюс дві електричні машини, що збирають енергію з гальм і вихлопу. Mercedes підготувалась до реформи краще за всіх і виграла вісім Кубків конструкторів поспіль. Фінал 2021 року в Абу-Дабі досі обговорюють.",
      en: "From 2014 the engine became a power unit: a turbo V6 plus two electric machines harvesting energy from the brakes and exhaust. Mercedes prepared for the change better than anyone and won eight Constructors' Championships in a row. The 2021 Abu Dhabi finale is still argued about.",
    },
  },
  {
    id: "modern",
    photo: ERA_PHOTOS.modern,
    from: 2022,
    to: 2025,
    title: { uk: "Повернення граунд-ефекту", en: "Ground effect returns" },
    text: {
      uk: "Регламент 2022 року повернув граунд-ефект, щоб боліди могли їхати ближче один до одного. Перший сезон приніс «дельфінування» — машини підстрибували на прямих. Red Bull і Ферстаппен домінували три роки, поки у 2025-му McLaren не забрав обидва титули.",
      en: "The 2022 rules brought ground effect back so cars could follow each other closely. The first season brought porpoising — the cars bounced on the straights. Red Bull and Verstappen dominated for three years, until McLaren took both titles in 2025.",
    },
  },
  {
    id: "2026",
    photo: ERA_PHOTOS["2026"],
    from: 2026,
    to: 2026,
    title: { uk: "Регламент 2026", en: "The 2026 rules" },
    text: {
      uk: "Найбільша реформа за десятиліття: потужність ділиться майже порівну між ДВЗ і електрикою, зникає MGU-H, з'являється паливо зі стійких джерел і рухома аеродинаміка замість DRS. Боліди стали легшими й вужчими. Саме через ці правила в чемпіонат прийшли Audi і Cadillac.",
      en: "The biggest reform in a decade: power is split almost evenly between the engine and the electrical side, the MGU-H is gone, fuel comes from sustainable sources and active aerodynamics replaces DRS. The cars are lighter and narrower. These rules are why Audi and Cadillac joined the championship.",
    },
  },
];

export type LegendaryRace = {
  id: string;
  year: number;
  title: Localized;
  text: Localized;
};

export const LEGENDARY_RACES: LegendaryRace[] = [
  {
    id: "1957-nurburgring",
    year: 1957,
    title: { uk: "Нюрбургринг: коло Фанхіо", en: "Nurburgring: Fangio's lap" },
    text: {
      uk: "Фанхіо втратив на піт-стопі майже хвилину, а потім бив рекорд кола дев'ять разів поспіль і виграв на останньому колі. Йому було 46 років, і це був його п'ятий титул.",
      en: "Fangio lost nearly a minute in the pits, then broke the lap record nine times in a row and won on the final lap. He was 46, and it was his fifth title.",
    },
  },
  {
    id: "1976-season",
    year: 1976,
    title: { uk: "Лауда проти Ганта", en: "Lauda against Hunt" },
    text: {
      uk: "Лауда згорів у болиді на Нюрбургринзі, отримав останнє причастя — і повернувся за гонки. У фіналі в Фудзі під зливою він сам зупинив машину, віддавши титул Ганту одним очком.",
      en: "Lauda burned in his car at the Nurburgring and was read the last rites — then returned within weeks. In the Fuji finale, in torrential rain, he pulled in of his own accord and handed Hunt the title by a single point.",
    },
  },
  {
    id: "1979-dijon",
    year: 1979,
    title: { uk: "Діжон: останні кола Вільнева й Арну", en: "Dijon: Villeneuve and Arnoux" },
    text: {
      uk: "Два пілоти билися за друге місце три кола, торкаючись колесами і виїжджаючи на траву. Ця дуель досі вважається еталоном чесної боротьби без жодного контакту в сенсі «прибрати суперника».",
      en: "Two drivers fought over second place for three laps, banging wheels and running onto the grass. The duel is still the benchmark for hard but clean racing.",
    },
  },
  {
    id: "1988-monza",
    year: 1988,
    title: { uk: "Монца-1988: єдина осічка McLaren", en: "Monza 1988: McLaren's only slip" },
    text: {
      uk: "McLaren виграв 15 із 16 гонок сезону. Єдину поразку команда зазнала в Монці — через місяць після смерті Ентцо Феррарі, і виграла саме Ferrari дублем. У таке не повірив би жоден сценарист.",
      en: "McLaren won 15 of the 16 races that season. Their only defeat came at Monza, a month after Enzo Ferrari's death — and Ferrari took a one-two. No screenwriter would dare write it.",
    },
  },
  {
    id: "1993-donington",
    year: 1993,
    title: { uk: "Донінгтон: коло Сенни", en: "Donington: Senna's lap" },
    text: {
      uk: "Стартувавши п'ятим у дощ, Сенна обійшов чотирьох суперників за одне перше коло і виграв гонку з відривом у хвилину. Це коло називають найкращим в історії Формули 1.",
      en: "Starting fifth in the wet, Senna passed four cars on the opening lap alone and won the race by a minute. That lap is called the greatest in Formula 1 history.",
    },
  },
  {
    id: "2000-spa",
    year: 2000,
    title: { uk: "Спа: обгін Хаккінена", en: "Spa: Hakkinen's overtake" },
    text: {
      uk: "Хаккінен обійшов Шумахера по Кеммелю, розділивши трасу з відстаючим Заутером — три боліди в ряд там, де ледве вміщається два. Класика обгону, яку показують досі.",
      en: "Hakkinen passed Schumacher on the Kemmel straight, splitting the track with a lapped Sauber — three cars where there is barely room for two. A textbook overtake still shown today.",
    },
  },
  {
    id: "2008-interlagos",
    year: 2008,
    title: { uk: "Інтерлагос: титул на останньому повороті", en: "Interlagos: a title at the last corner" },
    text: {
      uk: "Ferrari вже святкувала чемпіонство Масси, коли Гемілтон обігнав Глока в останньому повороті останнього кола і взяв титул одним очком. Батько Масси плакав у боксах.",
      en: "Ferrari was already celebrating Massa's title when Hamilton passed Glock at the final corner of the final lap and took the championship by one point. Massa's father was in tears in the garage.",
    },
  },
  {
    id: "2021-abudhabi",
    year: 2021,
    title: { uk: "Абу-Дабі-2021", en: "Abu Dhabi 2021" },
    text: {
      uk: "Сейфті-кар за кілька кіл до фінішу, спірне рішення дирекції гонки — і титул змінив власника на останньому колі. Після цього FIA переписала процедуру й змінила гоночного директора.",
      en: "A safety car a few laps from the end, a disputed race-control decision — and the title changed hands on the last lap. The FIA rewrote the procedure and replaced the race director afterwards.",
    },
  },
  {
    id: "2025-abudhabi",
    year: 2025,
    title: { uk: "Абу-Дабі-2025: перший титул Норріса", en: "Abu Dhabi 2025: Norris's first title" },
    text: {
      uk: "Три претенденти приїхали у фінал із шансами на титул. Ферстаппен виграв гонку, але третього місця Норріса вистачило, щоб випередити його на два очки — і принести McLaren перший титул пілотів із 2008 року.",
      en: "Three contenders arrived at the finale with a shot at the title. Verstappen won the race, but Norris's third place was enough to beat him by two points — and give McLaren its first drivers' title since 2008.",
    },
  },
];

export function championsByDriver(): { driver: string; flag: string; titles: number }[] {
  const totals = new Map<string, { flag: string; titles: number }>();
  for (const season of CHAMPIONS) {
    const current = totals.get(season.driver);
    totals.set(season.driver, {
      flag: season.flag,
      titles: (current?.titles ?? 0) + 1,
    });
  }
  return [...totals.entries()]
    .map(([driver, value]) => ({ driver, ...value }))
    .sort((a, b) => b.titles - a.titles || a.driver.localeCompare(b.driver));
}

export function championsByTeam(): { team: string; titles: number }[] {
  const totals = new Map<string, number>();
  for (const season of CHAMPIONS) {
    if (!season.constructor) continue;
    totals.set(season.constructor, (totals.get(season.constructor) ?? 0) + 1);
  }
  return [...totals.entries()]
    .map(([team, titles]) => ({ team, titles }))
    .sort((a, b) => b.titles - a.titles || a.team.localeCompare(b.team));
}
