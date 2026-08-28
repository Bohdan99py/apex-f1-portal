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

export const RACE_HIGHLIGHTS: Record<number, Highlight[]> = {
  1: [
    {
      id: "r1-start",
      kind: "season",
      title: { uk: "Старт в Альберт-Парку: Mercedes проти McLaren", en: "Albert Park start: Mercedes vs McLaren" },
      note: { uk: "Три широких у першому повороті й перша позиція, яку Антонеллі більше не віддав.", en: "Three wide into turn one and the lead Antonelli never gave back." },
      query: "F1 2026 Australian Grand Prix race start",
    },
    {
      id: "r1-classic",
      kind: "classic",
      title: { uk: "Класика Мельбурна: найкращі обгони траси", en: "Melbourne classics: the circuit's best overtakes" },
      note: { uk: "Добірка моментів Альберт-Парку минулих сезонів.", en: "A cut of Albert Park moments from previous seasons." },
      query: "F1 Albert Park best overtakes",
    },
  ],
  2: [
    {
      id: "r2-sprint",
      kind: "season",
      title: { uk: "Спринт у Шанхаї: атака Гемілтона по зовнішній", en: "Shanghai sprint: Hamilton's move around the outside" },
      note: { uk: "П'ять позицій за 19 кіл на зношеній гумі.", en: "Five places in 19 laps on worn rubber." },
      query: "F1 2026 Chinese Grand Prix sprint highlights",
    },
    {
      id: "r2-classic",
      kind: "classic",
      title: { uk: "Шанхай: найдовший поворот у календарі", en: "Shanghai: the longest corner on the calendar" },
      note: { uk: "Чому перший сектор Шанхая ламає передню гуму.", en: "Why Shanghai's first sector destroys front tyres." },
      query: "F1 Shanghai turn 1 explained",
    },
  ],
  3: [
    {
      id: "r3-rain",
      kind: "season",
      title: { uk: "Судзука: перехід на слік на коло раніше", en: "Suzuka: the slick call one lap early" },
      note: { uk: "Момент, який вирішив гонку і приніс Антонеллі другу перемогу.", en: "The call that decided the race and gave Antonelli win number two." },
      query: "F1 2026 Japanese Grand Prix highlights",
    },
    {
      id: "r3-classic",
      kind: "classic",
      title: { uk: "Секція «S» Судзуки очима пілота", en: "Suzuka's S curves from the cockpit" },
      note: { uk: "Онборд-коло однією з найшвидших конфігурацій траси.", en: "An onboard lap of one of the fastest layouts in racing." },
      query: "F1 Suzuka onboard lap",
    },
  ],
  4: [
    {
      id: "r4-ferrari",
      kind: "season",
      title: { uk: "Маямі: дуель Гемілтона й Леклера без командних наказів", en: "Miami: Hamilton vs Leclerc with no team orders" },
      note: { uk: "Останні п'ять кіл у межах DRS одне від одного.", en: "The last five laps within DRS of each other." },
      query: "F1 2026 Miami Grand Prix highlights",
    },
    {
      id: "r4-classic",
      kind: "classic",
      title: { uk: "Маямі: як будують трасу навколо стадіону", en: "Miami: building a circuit around a stadium" },
      note: { uk: "Огляд конфігурації та зон обгону.", en: "A look at the layout and its overtaking zones." },
      query: "Miami International Autodrome track guide",
    },
  ],
  5: [
    {
      id: "r5-hadjar",
      kind: "season",
      title: { uk: "Монреаль: перший подіум Ісака Хаджара", en: "Montreal: Isack Hadjar's first podium" },
      note: { uk: "Ризик із софтом після сейфті-кара на 44-му колі.", en: "The soft-tyre gamble after the lap-44 safety car." },
      query: "F1 2026 Canadian Grand Prix highlights",
    },
    {
      id: "r5-classic",
      kind: "classic",
      title: { uk: "«Стіна чемпіонів» у Монреалі", en: "Montreal's Wall of Champions" },
      note: { uk: "Історія останнього повороту, який зібрав чемпіонів світу.", en: "The story of the final corner that has caught world champions." },
      query: "Wall of Champions Montreal history",
    },
  ],
  6: [
    {
      id: "r6-monaco",
      kind: "season",
      title: { uk: "Монако: 20 кіл тиску Норріса на Леклера", en: "Monaco: 20 laps of Norris on Leclerc's gearbox" },
      note: { uk: "Менше секунди відриву і жодного шансу на обгін.", en: "Under a second apart, and nowhere to pass." },
      query: "F1 2026 Monaco Grand Prix highlights",
    },
    {
      id: "r6-classic",
      kind: "classic",
      title: { uk: "Онборд-коло Монте-Карло", en: "Monte Carlo onboard lap" },
      note: { uk: "Найповільніша і найточніша траса сезону зсередини.", en: "The season's slowest and most precise track from inside." },
      query: "F1 Monaco onboard lap",
    },
  ],
  7: [
    {
      id: "r7-mclaren",
      kind: "season",
      title: { uk: "Барселона: перше повноцінне оновлення McLaren", en: "Barcelona: McLaren's first full upgrade" },
      note: { uk: "Норріс лідирував від старту до фінішу.", en: "Norris led from lights to flag." },
      query: "F1 2026 Spanish Grand Prix highlights",
    },
    {
      id: "r7-classic",
      kind: "classic",
      title: { uk: "Каталунья: третій поворот як тест аеродинаміки", en: "Catalunya: turn three as an aero test" },
      note: { uk: "Чому Барселону використовують для оцінки болідів.", en: "Why Barcelona is the benchmark for judging a car." },
      query: "Circuit de Barcelona-Catalunya turn 3 aero",
    },
  ],
  8: [
    {
      id: "r8-verstappen",
      kind: "season",
      title: { uk: "Ред Булл Ринг: єдина перемога Ферстаппена в сезоні", en: "Red Bull Ring: Verstappen's only win of the year" },
      note: { uk: "Поул, найшвидше коло і лідерство від першого повороту.", en: "Pole, fastest lap and the lead from turn one." },
      query: "F1 2026 Austrian Grand Prix highlights",
    },
    {
      id: "r8-classic",
      kind: "classic",
      title: { uk: "Шпільберг: чотири повороти, три зони DRS", en: "Spielberg: four corners, three DRS zones" },
      note: { uk: "Чому тут найкоротше коло календаря.", en: "Why this is the shortest lap on the calendar." },
      query: "Red Bull Ring track guide F1",
    },
  ],
  9: [
    {
      id: "r9-silverstone",
      kind: "season",
      title: { uk: "Сільверстоун: дощ на 30-му колі й чотири зміни лідера", en: "Silverstone: lap-30 rain and four lead changes" },
      note: { uk: "Домашня перемога Норріса в найхаотичнішій гонці сезону.", en: "A home win for Norris in the season's most chaotic race." },
      query: "F1 2026 British Grand Prix highlights",
    },
    {
      id: "r9-classic",
      kind: "classic",
      title: { uk: "Копс і Мегготтс: як проходять швидкі зв'язки", en: "Copse and Maggotts: taking the fast complex" },
      note: { uk: "Найшвидші повороти сезону з онборда.", en: "The season's fastest corners from onboard." },
      query: "Silverstone Maggotts Becketts onboard",
    },
  ],
  10: [
    {
      id: "r10-spa",
      kind: "season",
      title: { uk: "Спа: інтермедіат на коло раніше за всіх", en: "Spa: intermediates one lap before everyone" },
      note: { uk: "Рішення Ferrari, яке принесло десять секунд переваги.", en: "The Ferrari call that was worth ten seconds." },
      query: "F1 2026 Belgian Grand Prix highlights",
    },
    {
      id: "r10-classic",
      kind: "classic",
      title: { uk: "О-Руж і Радійон: найвідоміша зв'язка Формули 1", en: "Eau Rouge and Raidillon: F1's most famous complex" },
      note: { uk: "Історія підйому, який досі лякає пілотів.", en: "The story of the climb that still scares drivers." },
      query: "Eau Rouge Raidillon history F1",
    },
  ],
  11: [
    {
      id: "r11-pitstop",
      kind: "season",
      title: { uk: "Хунгарорінг: піт-стоп 2,1 с, який виграв гонку", en: "Hungaroring: the 2.1s stop that won the race" },
      note: { uk: "Mercedes проти McLaren на єдиному вікні зупинок.", en: "Mercedes against McLaren in the only pit window that mattered." },
      query: "F1 2026 Hungarian Grand Prix highlights",
    },
    {
      id: "r11-classic",
      kind: "classic",
      title: { uk: "Будапешт: «Монако без стін»", en: "Budapest: 'Monaco without walls'" },
      note: { uk: "Чому на Хунгарорінгу майже не обганяють.", en: "Why the Hungaroring barely allows an overtake." },
      query: "Hungaroring track guide F1",
    },
  ],
  12: [
    {
      id: "r12-zandvoort",
      kind: "season",
      title: { uk: "Зандворт: банкінг Арені та друга поспіль перемога Норріса", en: "Zandvoort: the Arena banking and Norris's second win in a row" },
      note: { uk: "Дві секунди відриву після 72 кіл.", en: "Two seconds of margin after 72 laps." },
      query: "F1 2026 Dutch Grand Prix highlights",
    },
    {
      id: "r12-classic",
      kind: "classic",
      title: { uk: "Профільовані повороти Зандворта", en: "The banked corners of Zandvoort" },
      note: { uk: "Як банкінг змінює налаштування підвіски.", en: "How the banking changes suspension setup." },
      query: "Zandvoort banking explained F1",
    },
  ],
  13: [
    {
      id: "r13-classic",
      kind: "classic",
      title: { uk: "Монца: найшвидше коло календаря", en: "Monza: the fastest lap on the calendar" },
      note: { uk: "Онборд-коло «Храму швидкості».", en: "An onboard lap of the Temple of Speed." },
      query: "F1 Monza onboard lap",
    },
    {
      id: "r13-classic2",
      kind: "classic",
      title: { uk: "Перша шикана Монци: класика гальмування", en: "Monza's first chicane: a braking classic" },
      note: { uk: "Найпопулярніша зона обгону сезону.", en: "The most productive overtaking zone of the year." },
      query: "Monza first chicane overtakes",
    },
  ],
  14: [
    {
      id: "r14-classic",
      kind: "classic",
      title: { uk: "Барселона вдруге за сезон: що змінює вересень", en: "Barcelona twice in a season: what September changes" },
      note: { uk: "Температура треку і поведінка гуми восени.", en: "Track temperature and how the tyres behave in autumn." },
      query: "Circuit de Barcelona-Catalunya track guide",
    },
    {
      id: "r14-classic2",
      kind: "classic",
      title: { uk: "Класика Каталуньї: найкращі обгони", en: "Catalunya classics: the best overtakes" },
      note: { uk: "Добірка моментів траси за останні сезони.", en: "A cut of the circuit's moments from recent seasons." },
      query: "Barcelona F1 best overtakes",
    },
  ],
  15: [
    {
      id: "r15-classic",
      kind: "classic",
      title: { uk: "Баку: два кілометри прямої й стіни замку", en: "Baku: a two-kilometre straight and the castle walls" },
      note: { uk: "Чому міська траса Баку дає найбільше обгонів.", en: "Why the Baku street circuit produces the most overtakes." },
      query: "Baku City Circuit track guide F1",
    },
    {
      id: "r15-classic2",
      kind: "classic",
      title: { uk: "Хаос у Баку: найгучніші моменти", en: "Chaos in Baku: the loudest moments" },
      note: { uk: "Сейфті-кари, зіткнення й перевороти таблиці.", en: "Safety cars, contact and results turned upside down." },
      query: "Baku F1 chaotic moments",
    },
  ],
  16: [
    {
      id: "r16-classic",
      kind: "classic",
      title: { uk: "Сепанг повертається: чим траса була раніше", en: "Sepang returns: what the circuit used to be" },
      note: { uk: "Історія етапу, який пропав із календаря у 2017-му.", en: "The story of the race that dropped off the calendar in 2017." },
      query: "Sepang F1 history return",
    },
    {
      id: "r16-classic2",
      kind: "classic",
      title: { uk: "Спека й злива Сепанга", en: "Sepang's heat and downpours" },
      note: { uk: "Найважчі фізичні умови сезону.", en: "The toughest physical conditions of the year." },
      query: "Sepang Malaysian Grand Prix rain",
    },
  ],
  17: [
    {
      id: "r17-classic",
      kind: "classic",
      title: { uk: "Марина-Бей уночі: 23 повороти під прожекторами", en: "Marina Bay at night: 23 corners under the lights" },
      note: { uk: "Найдовша гонка сезону за часом.", en: "The longest race of the season by time." },
      query: "Singapore Marina Bay night race F1",
    },
    {
      id: "r17-classic2",
      kind: "classic",
      title: { uk: "Сінгапур: чому тут майже завжди сейфті-кар", en: "Singapore: why the safety car almost always comes out" },
      note: { uk: "Стіни, вологість і помилки на 60-му колі.", en: "Walls, humidity and mistakes on lap 60." },
      query: "Singapore Grand Prix safety car",
    },
  ],
  18: [
    {
      id: "r18-classic",
      kind: "classic",
      title: { uk: "Остін: перший поворот із перепадом висоти", en: "Austin: the uphill first corner" },
      note: { uk: "Найвідоміше гальмування Circuit of the Americas.", en: "The most famous braking zone at the Circuit of the Americas." },
      query: "COTA turn 1 F1 overtakes",
    },
    {
      id: "r18-classic2",
      kind: "classic",
      title: { uk: "Траса Америк: онборд-коло", en: "Circuit of the Americas: onboard lap" },
      note: { uk: "Секція, скопійована з Сільверстоуна й Хоккенхайма.", en: "The section borrowed from Silverstone and Hockenheim." },
      query: "COTA onboard lap F1",
    },
  ],
  19: [
    {
      id: "r19-classic",
      kind: "classic",
      title: { uk: "Мехіко: 2200 метрів над рівнем моря", en: "Mexico City: 2,200 metres above sea level" },
      note: { uk: "Як розріджене повітря змінює охолодження й притискання.", en: "How thin air changes cooling and downforce." },
      query: "Mexico City Grand Prix altitude explained",
    },
    {
      id: "r19-classic2",
      kind: "classic",
      title: { uk: "Стадіон-секція Ерманос Родрігес", en: "The stadium section at Hermanos Rodriguez" },
      note: { uk: "Найгучніші трибуни календаря.", en: "The loudest grandstands on the calendar." },
      query: "Hermanos Rodriguez stadium section F1",
    },
  ],
  20: [
    {
      id: "r20-classic",
      kind: "classic",
      title: { uk: "Інтерлагос: чому тут вирішуються чемпіонати", en: "Interlagos: why titles get decided here" },
      note: { uk: "Історія найдраматичніших фіналів у Сан-Паулу.", en: "The story of Sao Paulo's most dramatic finales." },
      query: "Interlagos F1 title deciders",
    },
    {
      id: "r20-classic2",
      kind: "classic",
      title: { uk: "Соска Сан-Паулу: підйом до старт-фінішу", en: "Sao Paulo's Senna S and the climb to the line" },
      note: { uk: "Класична зона обгону Бразилії.", en: "Brazil's classic overtaking zone." },
      query: "Interlagos Senna S overtakes",
    },
  ],
  21: [
    {
      id: "r21-classic",
      kind: "classic",
      title: { uk: "Лас-Вегас: гонка на Стрипі", en: "Las Vegas: racing on the Strip" },
      note: { uk: "Найшвидша міська траса сезону.", en: "The fastest street circuit of the season." },
      query: "Las Vegas Grand Prix track guide",
    },
    {
      id: "r21-classic2",
      kind: "classic",
      title: { uk: "Холодна ніч Вегаса й прогрів гуми", en: "Vegas's cold night and getting tyres in" },
      note: { uk: "Головна технічна проблема етапу.", en: "The weekend's main technical headache." },
      query: "Las Vegas F1 cold track tyre warm up",
    },
  ],
  22: [
    {
      id: "r22-classic",
      kind: "classic",
      title: { uk: "Лусаїл: швидкі зв'язки та навантаження на шию", en: "Lusail: fast complexes and neck loads" },
      note: { uk: "Чому Катар — фізично найважчий етап.", en: "Why Qatar is the most physical round of the year." },
      query: "Qatar Lusail F1 physical demands",
    },
    {
      id: "r22-classic2",
      kind: "classic",
      title: { uk: "Онборд-коло Лусаїла", en: "Lusail onboard lap" },
      note: { uk: "Траса, побудована для мотоциклів, у виконанні Формули 1.", en: "A circuit built for bikes, driven by an F1 car." },
      query: "Lusail onboard lap F1",
    },
  ],
  23: [
    {
      id: "r23-classic",
      kind: "classic",
      title: { uk: "Яс-Маріна: фінали, які вирішувалися на останньому колі", en: "Yas Marina: finales decided on the last lap" },
      note: { uk: "Найвідоміші завершення сезонів в Абу-Дабі.", en: "Abu Dhabi's most famous season endings." },
      query: "Abu Dhabi Grand Prix last lap title",
    },
    {
      id: "r23-classic2",
      kind: "classic",
      title: { uk: "Захід сонця в Абу-Дабі: гонка від дня до ночі", en: "Abu Dhabi sunset: a race from day into night" },
      note: { uk: "Як падіння температури змінює баланс боліда.", en: "How the temperature drop shifts the car balance." },
      query: "Abu Dhabi day to night race F1",
    },
  ],
};

export function raceResult(round: number): RaceResult | undefined {
  return RACE_RESULTS[round];
}

export function raceHighlights(round: number): Highlight[] {
  return RACE_HIGHLIGHTS[round] ?? [];
}

export function highlightUrl(highlight: Highlight): string {
  return `https://www.youtube.com/@Formula1/search?query=${encodeURIComponent(highlight.query)}`;
}
