import type { DriverInfo } from "./types";

export const DRIVER_INFO: Record<string, DriverInfo> = {
  antonelli: {
    born: 2006,
    debut: 2025,
    history: {
      uk: "Вихованець академії Mercedes, якого Тото Вольфф поставив у бойовий болід одразу після Формули 2 — на місце Гемілтона. Перший сезон вийшов нерівним, але вже в другому Антонеллі очолив чемпіонат.",
      en: "A Mercedes academy graduate whom Toto Wolff put straight into a race seat from Formula 2 — replacing Hamilton. His first season was uneven, but by the second he was leading the championship.",
    },
    facts: [
      { uk: "Один із наймолодших пілотів в історії чемпіонату на момент дебюту.", en: "One of the youngest drivers in championship history at the time of his debut." },
      { uk: "Син менеджера гоночної команди — за кермом карта з семи років.", en: "The son of a racing team manager — in a kart from the age of seven." },
      { uk: "Пропустив звичний шлях через Формулу 3 і одразу поїхав у Формулі 2.", en: "Skipped the usual Formula 3 step and went straight to Formula 2." },
    ],
  },
  russell: {
    born: 1998,
    debut: 2019,
    history: {
      uk: "Три роки возив очки з Williams, яка в ті сезони була найповільнішою на решітці, і саме там заробив репутацію пілота, що вичавлює з машини максимум. У Mercedes із 2022-го, зараз — лідер команди.",
      en: "He spent three years scoring in a Williams that was the slowest car on the grid, and that is where he built a reputation for extracting the maximum. At Mercedes since 2022, now the team leader.",
    },
    facts: [
      { uk: "Виграв чемпіонати GP3 і Формули 2 з першої спроби — обидва поспіль.", en: "Won GP3 and Formula 2 at the first attempt — back to back." },
      { uk: "У 2020-му підмінив Гемілтона в Бахрейні й ледь не виграв ту гонку.", en: "Stood in for Hamilton at Bahrain 2020 and came within a whisker of winning." },
      { uk: "Директор асоціації пілотів GPDA — представляє інтереси гонщиків перед FIA.", en: "A director of the GPDA, representing the drivers' interests to the FIA." },
    ],
  },
  hamilton: {
    born: 1985,
    debut: 2007,
    history: {
      uk: "Семиразовий чемпіон світу і рекордсмен за кількістю перемог та поулів. У 2025-му перейшов у Ferrari — перехід, про який говорили як про головну трансферну подію десятиліття.",
      en: "A seven-time world champion and the record holder for wins and poles. In 2025 he moved to Ferrari — a transfer talked about as the story of the decade.",
    },
    facts: [
      { uk: "У дебютному сезоні 2007 року програв титул одним очком.", en: "Lost the title by a single point in his debut season in 2007." },
      { uk: "Перший і поки єдиний темношкірий пілот в історії Формули 1.", en: "The first and so far only Black driver in Formula 1 history." },
      { uk: "Заснував фонд Mission 44, який займається різноманіттям в автоспорті й освіті.", en: "Founded Mission 44, a charity working on diversity in motorsport and education." },
    ],
  },
  norris: {
    born: 1999,
    debut: 2019,
    history: {
      uk: "Провів у McLaren усю кар'єру у Формулі 1: від боротьби за десяте місце до чемпіонського титулу. Перша перемога прийшла аж на 110-й гонці — і після неї він більше не сходив з рівня переможця.",
      en: "He has spent his whole Formula 1 career at McLaren: from fighting for tenth to winning the title. His first victory came only in his 110th race — and he has raced like a winner ever since.",
    },
    facts: [
      { uk: "Номер 1 на болиді носить як чинний чемпіон світу.", en: "Carries number 1 as the reigning world champion." },
      { uk: "Один із найпопулярніших стримерів серед пілотів — грає в сімрейсинг у прямому ефірі.", en: "One of the biggest streamers among drivers — he sim-races live on air." },
      { uk: "Відкрито говорив про тривожність і тиск — рідкість для спорту, де прийнято мовчати.", en: "Has spoken openly about anxiety and pressure — rare in a sport that prefers silence." },
    ],
  },
  leclerc: {
    born: 1997,
    debut: 2018,
    history: {
      uk: "Монегаск, вихованець академії Ferrari, у команді з 2019 року. Уславився кваліфікаційною швидкістю: поули він бере навіть тоді, коли болід відверто повільніший за суперників.",
      en: "A Monegasque and Ferrari academy product, in the team since 2019. He is known for one-lap speed: he takes poles even when the car is clearly slower than its rivals.",
    },
    facts: [
      { uk: "Хрещений батько — Жуль Біанкі, пілот, який загинув після аварії в Судзуці 2014 року.", en: "His godfather was Jules Bianchi, the driver who died after a crash at Suzuka in 2014." },
      { uk: "Виріс за кілька сотень метрів від траси Гран-прі Монако.", en: "Grew up a few hundred metres from the Monaco Grand Prix circuit." },
      { uk: "Виграв Формулу 2 з першої спроби, взявши сім поулів у сезоні.", en: "Won Formula 2 at the first attempt with seven poles in the season." },
    ],
  },
  verstappen: {
    born: 1997,
    debut: 2015,
    history: {
      uk: "Дебютував у 17 років — після цього FIA підняла віковий поріг для суперліцензії. Чотириразовий чемпіон світу, у 2021-2024 роках виграв підряд чотири титули з Red Bull.",
      en: "He debuted at 17 — after which the FIA raised the age limit for a superlicence. A four-time world champion, he took four straight titles with Red Bull between 2021 and 2024.",
    },
    facts: [
      { uk: "Батько Йос теж їздив у Формулі 1, мати Софі — картингістка.", en: "His father Jos also raced in Formula 1; his mother Sophie was a karter." },
      { uk: "Рекорд сезону 2023: 19 перемог у 22 гонках.", en: "His 2023 record: 19 wins from 22 races." },
      { uk: "У вільний час серйозно займається сімрейсингом — виступає в 24-годинних онлайн-гонках.", en: "Sim-races seriously in his spare time, including 24-hour online events." },
    ],
  },
  piastri: {
    born: 2001,
    debut: 2023,
    history: {
      uk: "Австралієць, який виграв три юніорські серії поспіль — Формулу Renault, Формулу 3 і Формулу 2. Його перехід у McLaren став гучним контрактним скандалом, який довелося розбирати спеціальній комісії.",
      en: "The Australian won three junior series in a row — Formula Renault, Formula 3 and Formula 2. His move to McLaren became a contract row that a special panel had to settle.",
    },
    facts: [
      { uk: "У 2022-му публічно спростував заяву Alpine про свій перехід — тим самим твітом увійшов в історію.", en: "In 2022 he publicly denied Alpine's announcement of his own signing — that tweet made history." },
      { uk: "Три юніорські титули поспіль — і всі три з першої спроби.", en: "Three junior titles in a row, all of them at the first attempt." },
      { uk: "На трасі відомий крижаним спокоєм по радіо навіть у гострих ситуаціях.", en: "Known for ice-cold radio calm even in the tightest moments." },
    ],
  },
  hadjar: {
    born: 2004,
    debut: 2025,
    history: {
      uk: "Француз алжирського походження з академії Red Bull. Після сильного дебютного сезону в Racing Bulls його підняли в основну команду — рідкісний випадок такого швидкого підвищення.",
      en: "A French driver of Algerian descent from the Red Bull academy. After a strong rookie season at Racing Bulls he was promoted to the senior team — a rare case of such a quick step up.",
    },
    facts: [
      { uk: "У дебютній гонці розбив болід ще на прогрівальному колі — і все одно втримав місце.", en: "Crashed on the formation lap of his debut race — and still kept his seat." },
      { uk: "Другий у Формулі 2 у 2024 році, поступився лише чемпіону сезону.", en: "Runner-up in Formula 2 in 2024, beaten only by the champion." },
      { uk: "Вивчав інженерію паралельно з гоночною кар'єрою.", en: "Studied engineering alongside his racing career." },
    ],
  },
  lawson: {
    born: 2002,
    debut: 2023,
    history: {
      uk: "Новозеландець, який двічі заходив у Формулу 1 через заміни: спершу підмінив травмованого Ріккардо, потім отримав повноцінне місце. Кар'єра вийшла нерівною, зате він встиг поїздити і за старшу, і за молодшу команду Red Bull.",
      en: "The New Zealander entered Formula 1 twice through substitutions: first covering for the injured Ricciardo, then taking a full seat. His career has been bumpy, but he has raced for both the senior and junior Red Bull teams.",
    },
    facts: [
      { uk: "У дебютному вікенді в Зандворті одразу заїхав у очкову зону.", en: "Scored on his debut weekend at Zandvoort." },
      { uk: "Виграв Super Formula rookie-титул у Японії, паралельно будучи резервістом.", en: "Won the Super Formula rookie title in Japan while working as a reserve driver." },
      { uk: "Возить із собою новозеландський прапор на шоломі з перших сезонів у картингу.", en: "Has carried the New Zealand flag on his helmet since his karting days." },
    ],
  },
  gasly: {
    born: 1996,
    debut: 2017,
    history: {
      uk: "Пройшов шлях від молодшої команди Red Bull до старшої й назад — і саме після пониження виграв найнесподіванішу гонку десятиліття: Гран-прі Італії 2020 року в Монці.",
      en: "He went from Red Bull's junior team to the senior one and back — and it was after the demotion that he won the most unexpected race of the decade: the 2020 Italian Grand Prix at Monza.",
    },
    facts: [
      { uk: "Перемога в Монці-2020 — перша для французького пілота за 24 роки.", en: "The 2020 Monza win was the first for a French driver in 24 years." },
      { uk: "Чемпіон GP2 2016 року, після чого рік їздив у японській Super Formula.", en: "GP2 champion in 2016, after which he spent a year in Japan's Super Formula." },
      { uk: "Лідер Alpine і найдосвідченіший пілот команди.", en: "Alpine's team leader and its most experienced driver." },
    ],
  },
  alonso: {
    born: 1981,
    debut: 2001,
    history: {
      uk: "Дворазовий чемпіон світу 2005 і 2006 років, який перервав домінування Шумахера і Ferrari. Найстарший пілот решітки й один із небагатьох, хто повертався у Формулу 1 після повноцінного відходу.",
      en: "A two-time world champion in 2005 and 2006, the man who broke Schumacher and Ferrari's run. The oldest driver on the grid and one of the few to return to Formula 1 after a full retirement.",
    },
    facts: [
      { uk: "Виграв «24 години Ле-Мана» двічі й гонку в Дайтоні — полював на «потрійну корону».", en: "Won Le Mans twice and the Daytona 24 Hours while chasing the Triple Crown." },
      { uk: "Пропускав Гран-прі Монако заради спроби виграти Інді-500.", en: "Skipped the Monaco Grand Prix to try to win the Indy 500." },
      { uk: "На момент першого титулу був наймолодшим чемпіоном в історії.", en: "He was the youngest champion in history when he took his first title." },
    ],
  },
  sainz: {
    born: 1994,
    debut: 2015,
    history: {
      uk: "Син дворазового чемпіона світу з ралі. Пройшов Toro Rosso, Renault, McLaren і Ferrari, звідки його посунув перехід Гемілтона — після чого він обрав проєкт Williams, що будується під нову еру.",
      en: "The son of a two-time world rally champion. He went through Toro Rosso, Renault, McLaren and Ferrari, where Hamilton's arrival displaced him — after which he picked the Williams project being built for the new era.",
    },
    facts: [
      { uk: "Прізвисько Smooth Operator народилося з фрази інженера по радіо.", en: "The Smooth Operator nickname came from an engineer's radio call." },
      { uk: "Перша перемога — Сільверстоун 2022, після 150 гонок у чемпіонаті.", en: "His first win came at Silverstone in 2022, after 150 races." },
      { uk: "Батько виграв «Дакар» уже після п'ятдесяти років.", en: "His father won the Dakar Rally after turning fifty." },
    ],
  },
  albon: {
    born: 1996,
    debut: 2019,
    history: {
      uk: "Народився в Лондоні, виступає під прапором Таїланду. Після року в Red Bull утратив місце, рік був резервістом — і повернувся через Williams, де став беззаперечним лідером команди.",
      en: "Born in London, he races under the Thai flag. After a year at Red Bull he lost the seat, spent a season as reserve — and came back through Williams, where he became the undisputed team leader.",
    },
    facts: [
      { uk: "Уже мав контракт із Формулою E, коли Toro Rosso раптово запропонувала місце.", en: "He already had a Formula E contract when Toro Rosso suddenly offered a seat." },
      { uk: "У 2022-му приїхав десятим у Мельбурні, зробивши лише одну зупинку на 57-му колі.", en: "In 2022 he finished tenth in Melbourne after a single stop on lap 57." },
      { uk: "У міжсезоння стримить сімрейсинг і збирає на цьому чималу аудиторію.", en: "Streams sim racing in the off-season and has built a sizeable audience doing it." },
    ],
  },
  hulkenberg: {
    born: 1987,
    debut: 2010,
    history: {
      uk: "Найдосвідченіший пілот решітки. Довгі роки тримав сумний рекорд — найбільше гонок без подіуму, — аж поки не зламав його на Сільверстоуні 2025 року в дощ.",
      en: "The most experienced driver on the grid. For years he held the unhappy record of most races without a podium — until he broke it at a wet Silverstone in 2025.",
    },
    facts: [
      { uk: "Виграв «24 години Ле-Мана» з першої спроби у 2015 році.", en: "Won the Le Mans 24 Hours at the first attempt in 2015." },
      { uk: "Узяв поул у дощовій кваліфікації в Бразилії-2010 на болиді Williams.", en: "Took pole in wet qualifying in Brazil in 2010 driving a Williams." },
      { uk: "Кілька разів повертався в чемпіонат як заміна — і щоразу привозив очки.", en: "Came back several times as a stand-in — and scored points each time." },
    ],
  },
  bearman: {
    born: 2005,
    debut: 2024,
    history: {
      uk: "Британець з академії Ferrari, який дебютував за найдраматичніших обставин: у Джидді його посадили в болід Ferrari за кілька годин до кваліфікації замість Сайнса й він одразу привіз очки.",
      en: "A British Ferrari academy driver whose debut came in the most dramatic way: at Jeddah he was put into the Ferrari hours before qualifying in place of Sainz — and scored on the spot.",
    },
    facts: [
      { uk: "Сьоме місце в дебютній гонці, у яку його кинули без жодного тренування на болиді.", en: "Seventh on debut, thrown into the car without a single practice session in it." },
      { uk: "Виступав за Ferrari, Haas і Формулу 2 в одному сезоні.", en: "Raced for Ferrari, Haas and in Formula 2 all in the same season." },
      { uk: "Виграв одразу два чемпіонати Формули 4 — італійський і німецький — в один рік.", en: "Won two Formula 4 championships — Italian and German — in a single year." },
    ],
  },
  ocon: {
    born: 1996,
    debut: 2016,
    history: {
      uk: "Виріс у трейлері, у якому родина возила його на картингові етапи. Виграв Гран-прі Угорщини 2021 року — єдину перемогу в кар'єрі, зате здобуту тактично бездоганно.",
      en: "He grew up in the trailer his family drove to karting rounds. He won the 2021 Hungarian Grand Prix — his only victory, but a tactically flawless one.",
    },
    facts: [
      { uk: "У картингу роками боровся з Ферстаппеном — їхнє суперництво почалося ще дітьми.", en: "He fought Verstappen in karting for years — their rivalry started as children." },
      { uk: "Виграв Формулу 3 у 2014-му, обійшовши того ж Ферстаппена.", en: "Won Formula 3 in 2014, beating Verstappen to the title." },
      { uk: "Рік був резервістом Mercedes, поки чекав на місце в бойовому складі.", en: "Spent a year as Mercedes reserve while waiting for a race seat." },
    ],
  },
  lindblad: {
    born: 2007,
    debut: 2026,
    history: {
      uk: "Наймолодший пілот решітки й найсвіжіший випуск академії Red Bull. Через вік FIA спеціально переглядала правила видачі суперліцензії, щоб він міг стартувати.",
      en: "The youngest driver on the grid and the newest Red Bull academy graduate. Because of his age the FIA had to revisit its superlicence rules before he could start.",
    },
    facts: [
      { uk: "Британець з індійським корінням — виступав під обома прапорами в юніорських серіях.", en: "British with Indian roots — he raced under both flags in junior series." },
      { uk: "Виграв гонки у Формулі 3 ще до свого сімнадцятиріччя.", en: "Won Formula 3 races before turning seventeen." },
      { uk: "Перед дебютом накатував тестові кілометри на боліді минулих сезонів.", en: "Logged testing kilometres in a previous-season car before his debut." },
    ],
  },
  colapinto: {
    born: 2003,
    debut: 2024,
    history: {
      uk: "Перший аргентинець у Формулі 1 за понад двадцять років. Зайшов у чемпіонат серед сезону як заміна у Williams, одразу привіз очки — і отримав повноцінний контракт з Alpine.",
      en: "The first Argentine in Formula 1 in over twenty years. He came in mid-season as a Williams stand-in, scored immediately — and earned a full Alpine contract.",
    },
    facts: [
      { uk: "У другій же гонці за Williams привіз очки в Баку.", en: "Scored in Baku in only his second race for Williams." },
      { uk: "Аргентинські вболівальники їздять за ним на європейські етапи цілими автобусами.", en: "Argentine fans travel to European rounds to follow him by the busload." },
      { uk: "До Формули 1 виступав у Формулі 3 і Формулі 2 з перемогами в обох.", en: "Before Formula 1 he won races in both Formula 3 and Formula 2." },
    ],
  },
  bortoleto: {
    born: 2004,
    debut: 2025,
    history: {
      uk: "Бразилець, який виграв Формулу 3 і Формулу 2 два роки поспіль — таке вдавалося одиницям. Його менеджер — Фернандо Алонсо, і саме він вивів пілота на контракт із заводською командою.",
      en: "The Brazilian won Formula 3 and Formula 2 in back-to-back years — something only a handful have managed. His manager is Fernando Alonso, who steered him into a works team contract.",
    },
    facts: [
      { uk: "Обидва юніорські титули взяв із першої спроби в кожній серії.", en: "Took both junior titles at the first attempt in each series." },
      { uk: "Перший бразилець у бойовому складі Формули 1 після Феліпе Масси.", en: "The first Brazilian in a Formula 1 race seat since Felipe Massa." },
      { uk: "Підписав контракт із командою, яка за рік стала заводською Audi.", en: "Signed with the team that became the Audi works entry a year later." },
    ],
  },
  bottas: {
    born: 1989,
    debut: 2013,
    history: {
      uk: "П'ять сезонів був напарником Гемілтона в Mercedes у роки її домінування й допоміг узяти команді п'ять Кубків конструкторів. Після років у середняках і сезону резервістом повернувся у бойовий склад із новою командою Cadillac.",
      en: "He spent five seasons alongside Hamilton at Mercedes during its dominant years and helped the team to five Constructors' titles. After years in the midfield and a season as reserve he returned to a race seat with the new Cadillac team.",
    },
    facts: [
      { uk: "Десять перемог у Гран-прі й понад двадцять поулів.", en: "Ten Grand Prix wins and more than twenty poles." },
      { uk: "Відомий самоіронією: випускав велосипедний одяг і календар власного авторства заради благодійності.", en: "Famous for self-irony: he has released cycling kit and a charity calendar of his own making." },
      { uk: "Фін, який після Формули 1 перебрався жити в Австралію.", en: "A Finn who moved to Australia during his Formula 1 career." },
    ],
  },
  stroll: {
    born: 1998,
    debut: 2017,
    history: {
      uk: "Канадець, чий батько Лоуренс володіє командою Aston Martin. Попри розмови про місце «за гроші», у нього є подіум у першому ж сезоні й поул у дощовій Стамбульській кваліфікації.",
      en: "A Canadian whose father Lawrence owns the Aston Martin team. Despite the talk about a bought seat, he has a podium in his rookie year and a pole from wet qualifying in Istanbul.",
    },
    facts: [
      { uk: "Подіум у Баку в дебютному сезоні — у 18 років.", en: "A podium in Baku in his rookie season, aged 18." },
      { uk: "Поул у Стамбулі-2020 у складних дощових умовах.", en: "Pole at Istanbul in 2020 in tricky wet conditions." },
      { uk: "Виграв Формулу 3 і європейський чемпіонат Формули 4 до приходу в Формулу 1.", en: "Won Formula 3 and the European Formula 4 title before reaching Formula 1." },
    ],
  },
  tsunoda: {
    born: 2000,
    debut: 2021,
    history: {
      uk: "Провів у Формулі 1 п'ять повних сезонів, зокрема рік в основній команді Red Bull. У 2026-му — резервіст: тренується на симуляторі, працює з інженерами й виходить на старт, коли основного пілота немає.",
      en: "He spent five full seasons in Formula 1, including a year in the senior Red Bull team. In 2026 he is the reserve: simulator work, engineering support and a race seat whenever a regular driver is unavailable.",
    },
    facts: [
      { uk: "Перший японець у Формулі 1 після Камуї Кобаясі.", en: "The first Japanese driver in Formula 1 since Kamui Kobayashi." },
      { uk: "Найкращий фініш у кар'єрі — четверте місце.", en: "His best career finish is fourth place." },
      { uk: "Роль резервіста означає готовність сісти в болід будь-якої з команд групи в будь-який момент вікенду.", en: "The reserve role means being ready to jump into either of the group's cars at any point in a weekend." },
    ],
  },
  perez: {
    born: 1990,
    debut: 2011,
    history: {
      uk: "Мексиканець, який чотири сезони був напарником Ферстаппена в Red Bull і допоміг команді виграти Кубки конструкторів. Після паузи повернувся в чемпіонат разом із Cadillac.",
      en: "The Mexican spent four seasons as Verstappen's team-mate at Red Bull and helped the team to Constructors' titles. After a break he returned to the championship with Cadillac.",
    },
    facts: [
      { uk: "Перша перемога — Сахір-2020 із передостаннього місця після зіткнення на першому колі.", en: "His first win came at Sakhir 2020 from near-last after first-lap contact." },
      { uk: "Виграв Гран-прі Монако й Азербайджану — визнаний майстер міських трас.", en: "Won at Monaco and in Azerbaijan — a recognised street-circuit specialist." },
      { uk: "Гран-прі Мексики збирає заради нього одні з найгучніших трибун сезону.", en: "The Mexico City Grand Prix draws some of the loudest grandstands of the year for him." },
    ],
  },
};

export function driverInfo(id: string): DriverInfo | undefined {
  return DRIVER_INFO[id];
}
