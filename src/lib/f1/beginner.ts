import type { Localized } from "./types";

/**
 * Курс для тих, хто ніколи не дивився Формулу 1.
 * Порядок глав — це порядок питань, які виникають у новачка:
 * що це взагалі -> як влаштований вікенд -> звідки очки -> чому болід швидкий ->
 * навіщо піт-стопи -> за що карають -> як дивитись -> за кого вболівати.
 */
export type GuideBlock = {
  title: Localized;
  text: Localized;
  bullets?: Localized[];
};

export type GuideChapter = {
  id: string;
  emoji: string;
  title: Localized;
  lead: Localized;
  blocks: GuideBlock[];
  /** id термінів зі словника, які варто прочитати після глави. */
  terms: string[];
};

export const GUIDE_CHAPTERS: GuideChapter[] = [
  {
    id: "what",
    emoji: "🏁",
    title: { uk: "Що це взагалі таке", en: "What this all is" },
    lead: {
      uk: "Формула 1 — чемпіонат світу з кільцевих перегонів на найшвидших у світі гоночних автомобілях з відкритими колесами.",
      en: "Formula 1 is the world championship of circuit racing, run with the fastest open-wheel racing cars there are.",
    },
    blocks: [
      {
        title: { uk: "Сезон", en: "The season" },
        text: {
          uk: "Сезон триває з весни до зими і складається з двох з половиною десятків етапів у різних країнах. Кожен етап називається Гран-прі й займає три дні: пʼятниця й субота — підготовка та кваліфікація, неділя — сама гонка.",
          en: "A season runs from spring to winter and consists of some two dozen rounds in different countries. Each round is a Grand Prix and lasts three days: Friday and Saturday for practice and qualifying, Sunday for the race itself.",
        },
      },
      {
        title: { uk: "Хто змагається", en: "Who competes" },
        text: {
          uk: "На старті одинадцять команд, у кожній по двоє основних пілотів — разом двадцять два боліди. Команда будує власний болід: у Ф1 не можна купити чужу машину й поїхати, конструкція має бути своєю.",
          en: "Eleven teams line up, each with two race drivers — twenty two cars in all. Every team builds its own car: in F1 you cannot buy someone else's machine and race it, the design has to be yours.",
        },
      },
      {
        title: {
          uk: "Два чемпіонати одночасно",
          en: "Two championships at once",
        },
        text: {
          uk: "Особистий залік виграє пілот, Кубок конструкторів — команда, яка складає очки обох своїх пілотів. Часто це різні історії: пілот може стати чемпіоном, а його команда — програти кубок тим, у кого рівніші обидва гонщики.",
          en: "The drivers' title goes to a driver, the Constructors' Championship to the team, adding up both of its drivers' points. They often tell different stories: a driver can take the title while the team loses the cup to rivals with two evenly matched drivers.",
        },
      },
    ],
    terms: ["cost-cap", "wind-tunnel"],
  },
  {
    id: "weekend",
    emoji: "📅",
    title: { uk: "Як влаштований вікенд", en: "How a weekend works" },
    lead: {
      uk: "Гонка в неділю — лише фінал. До неї є тренування й кваліфікація, і саме вони визначають, у якому порядку всі поїдуть.",
      en: "Sunday's race is only the finale. Before it come practice and qualifying, and they decide the order everyone starts in.",
    },
    blocks: [
      {
        title: { uk: "Тренування", en: "Practice" },
        text: {
          uk: "Дві або три сесії, у яких команди пробують налаштування, різні шини й рахують, скільки пального піде на дистанцію. Часи в тренуваннях оманливі: ніхто не показує справжній темп, бо всі їдуть із різною кількістю пального.",
          en: "Two or three sessions where teams try setups and tyre compounds and work out how much fuel the distance will take. Practice times are misleading: nobody shows their real pace, because everyone runs different fuel loads.",
        },
      },
      {
        title: { uk: "Кваліфікація", en: "Qualifying" },
        text: {
          uk: "Субота, три відрізки. У Q1 відсіюються пʼятеро найповільніших, у Q2 ще пʼятеро, а в Q3 десятеро найшвидших борються за поул — перше місце на стартовій решітці. Тут рахується одне-єдине найкраще коло.",
          en: "Saturday, three segments. Q1 knocks out the five slowest, Q2 another five, and in Q3 the fastest ten fight for pole — first place on the starting grid. Only your single best lap counts.",
        },
      },
      {
        title: { uk: "Спринт", en: "The sprint" },
        text: {
          uk: "На кількох етапах сезону в суботу проводять коротку гонку приблизно на третину дистанції. Вона дає окремі очки верхівці й не впливає на стартову решітку недільної гонки.",
          en: "At a few rounds a short race, roughly a third of the distance, is run on Saturday. It scores its own points for the top finishers and does not set the grid for Sunday.",
        },
      },
      {
        title: { uk: "Гонка", en: "The race" },
        text: {
          uk: "Дистанція — приблизно 305 кілометрів, зазвичай півтори-дві години. Старт із місця з решітки, обовʼязковий заїзд у бокси для зміни шин і фінішний картатий прапорець.",
          en: "The distance is about 305 kilometres, usually an hour and a half to two hours. A standing start from the grid, a compulsory pit stop for tyres, and the chequered flag at the end.",
        },
      },
    ],
    terms: ["qualifying", "sprint", "formation-lap", "chequered"],
  },
  {
    id: "points",
    emoji: "🧮",
    title: { uk: "Звідки беруться очки", en: "Where the points come from" },
    lead: {
      uk: "Очки нараховують за місце на фініші. Хто набрав більше за сезон — той і чемпіон, без плей-оф і фіналів.",
      en: "Points are awarded for finishing position. Whoever scores most over the season is champion — no play-offs, no final.",
    },
    blocks: [
      {
        title: { uk: "Сітка очок", en: "The scale" },
        text: {
          uk: "Перша десятка отримує 25-18-15-12-10-8-6-4-2-1. Одинадцяте місце й нижче — нуль, тому боротьба за десяту позицію наприкінці гонки буває напруженішою за боротьбу за подіум.",
          en: "The top ten score 25-18-15-12-10-8-6-4-2-1. Eleventh and below get nothing, which is why the fight for tenth late in a race is often fiercer than the fight for the podium.",
        },
      },
      {
        title: { uk: "Подіум", en: "The podium" },
        text: {
          uk: "Перші три місця піднімаються на подіум після гонки. Це не дає додаткових очок, але саме подіуми рахують, коли говорять про рівень пілота.",
          en: "The top three climb the podium after the race. It brings no extra points, but podium counts are the shorthand people use when judging a driver.",
        },
      },
      {
        title: { uk: "Чого очки більше не дають", en: "What no longer scores" },
        text: {
          uk: "Раніше додаткове очко давали за найшвидше коло гонки. Правило скасували, бо його часто забирав пілот поза очковою зоною, який заїжджав у бокси за свіжою гумою в кінці гонки.",
          en: "There used to be a bonus point for the fastest lap. It was dropped because it was too often taken by a driver outside the points who pitted for fresh tyres near the end.",
        },
      },
    ],
    terms: ["fastest-lap", "dnf"],
  },
  {
    id: "car",
    emoji: "⚙️",
    title: { uk: "Чому болід такий швидкий", en: "Why the car is so fast" },
    lead: {
      uk: "Справа не стільки в потужності, скільки в тому, що болід тримається за асфальт повітрям.",
      en: "It is less about power and more about the fact that the car holds the road with air.",
    },
    blocks: [
      {
        title: { uk: "Гібридна силова установка", en: "The hybrid power unit" },
        text: {
          uk: "Це не просто двигун: разом із ним працюють електромотор і батарея, яка заряджається під час гальмування. У сучасному регламенті електрика дає приблизно половину всієї потужності.",
          en: "It is not just an engine: an electric motor works alongside it, fed by a battery that charges under braking. Under the current rules electric power provides roughly half of the total.",
        },
      },
      {
        title: { uk: "Притискна сила", en: "Downforce" },
        text: {
          uk: "Крила й днище перевертають принцип літака: замість підйомної сили створюють притискну. На швидкості вона перевищує вагу самої машини, тому болід проходить повороти там, де звичайне авто вже давно зірвалося б.",
          en: "The wings and floor invert the aeroplane principle: instead of lift they create downforce. At speed it exceeds the car's own weight, so the car takes corners where an ordinary machine would have let go long ago.",
        },
      },
      {
        title: { uk: "Гальма", en: "The brakes" },
        text: {
          uk: "З 300 до 100 кілометрів на годину болід гальмує приблизно за дві секунди. Пілот у цей момент витримує перевантаження близько 5g — так, ніби на нього тиснуть пʼять власних ваг.",
          en: "From 300 to 100 kilometres an hour takes roughly two seconds. The driver takes about 5g while it happens — as if five times their own weight were pressing on them.",
        },
      },
      {
        title: { uk: "Кермо", en: "The steering wheel" },
        text: {
          uk: "На кермі більше двадцяти органів керування: баланс гальм, режими двигуна, налаштування диференціала, радіо, ліміт піт-лейну. Частину з них пілот крутить прямо в повороті.",
          en: "The wheel carries over twenty controls: brake bias, engine modes, differential settings, radio, pit lane limiter. The driver operates some of them mid-corner.",
        },
      },
    ],
    terms: ["power-unit", "downforce", "ground-effect", "brake-bias", "ers"],
  },
  {
    id: "tyres",
    emoji: "🛞",
    title: { uk: "Шини і навіщо піт-стопи", en: "Tyres and why they pit" },
    lead: {
      uk: "Половина тактики Формули 1 — це гума. Вона зношується за десяток кіл, і момент заїзду в бокси часто вирішує гонку.",
      en: "Half of Formula 1 tactics is rubber. Tyres wear out in a dozen laps, and when you pit often decides the race.",
    },
    blocks: [
      {
        title: { uk: "Три склади гуми", en: "Three compounds" },
        text: {
          uk: "Мʼяка гума найшвидша, але вмирає найраніше; тверда повільніша, зате тримається довго; середня посередині. Плюс окремі шини для дощу.",
          en: "The soft tyre is fastest but dies soonest; the hard is slower but lasts; the medium sits between them. On top of that come separate wet-weather tyres.",
        },
      },
      {
        title: { uk: "Обовʼязковий заїзд", en: "The compulsory stop" },
        text: {
          uk: "У сухій гонці правила вимагають використати щонайменше два різні склади, тому мінімум один піт-стоп неминучий. Сама зупинка триває близько двох секунд — довше йде проїзд по піт-лейну з обмеженою швидкістю.",
          en: "In a dry race the rules require at least two different compounds, so at least one stop is unavoidable. The stop itself takes about two seconds — most of the loss is the speed-limited run through the pit lane.",
        },
      },
      {
        title: { uk: "Гра на випередження", en: "Playing the gap" },
        text: {
          uk: "Заїхати раніше за суперника й обігнати його свіжою гумою, поки він доїжджає на старій, називають андеркатом. Протилежне рішення — залишитись на трасі довше й скористатися чистим повітрям.",
          en: "Pitting before a rival and passing them on fresh rubber while they struggle on old tyres is the undercut. The opposite call is to stay out longer and use the clean air.",
        },
      },
    ],
    terms: [
      "compounds",
      "undercut",
      "overcut",
      "degradation",
      "pit-window",
      "stint",
    ],
  },
  {
    id: "rules",
    emoji: "🚦",
    title: {
      uk: "Правила, прапорці й покарання",
      en: "Rules, flags and penalties",
    },
    lead: {
      uk: "У гонці постійно щось трапляється, і майже на кожну ситуацію є свій сигнал.",
      en: "Something is always happening in a race, and nearly every situation has its own signal.",
    },
    blocks: [
      {
        title: { uk: "Прапорці", en: "Flags" },
        text: {
          uk: "Жовтий — небезпека попереду, обганяти не можна. Червоний — гонку зупинено. Синій — пропусти того, хто йде на коло попереду. Картатий — фініш.",
          en: "Yellow means danger ahead and no overtaking. Red stops the race. Blue tells you to let a car a lap ahead through. Chequered means the finish.",
        },
      },
      {
        title: { uk: "Сейфті-кар", en: "The safety car" },
        text: {
          uk: "Якщо на трасі уламки чи аварія, пелотон збирають за машиною безпеки й ведуть повільно. Відриви зникають, і гонка фактично починається заново — тому сейфті-кар часто рятує одних і руйнує плани іншим.",
          en: "If there is debris or a crash, the field is gathered behind the safety car and led round slowly. Gaps vanish and the race effectively restarts — which is why a safety car rescues some drivers and ruins other people's plans.",
        },
      },
      {
        title: { uk: "За що карають", en: "What gets punished" },
        text: {
          uk: "За зрізання поворотів, небезпечний маневр, зіткнення з чужої вини, перевищення швидкості на піт-лейні. Найпоширеніше покарання — пʼять секунд, які додають на піт-стопі або до фінішного часу.",
          en: "For cutting corners, dangerous moves, causing a collision, speeding in the pit lane. The most common penalty is five seconds, served at a pit stop or added to the finishing time.",
        },
      },
    ],
    terms: [
      "yellow-flag",
      "red-flag",
      "blue-flag",
      "safety-car",
      "vsc",
      "track-limits",
      "time-penalty",
    ],
  },
  {
    id: "watch",
    emoji: "📺",
    title: {
      uk: "Як дивитися першу гонку",
      en: "How to watch your first race",
    },
    lead: {
      uk: "На перший раз не намагайся стежити за всіма одразу. Обери двох-трьох пілотів і дивись за ними.",
      en: "For your first time, do not try to follow everyone. Pick two or three drivers and watch them.",
    },
    blocks: [
      {
        title: { uk: "На що дивитись насправді", en: "What to actually watch" },
        text: {
          uk: "Найцікавіше не в лідера, а там, де двоє йдуть поруч секунда в секунду. Дивись на відрив у кутку екрана: якщо він тане по три десяті за коло, за пʼять кіл буде атака.",
          en: "The best action is rarely at the front but where two cars run within a second of each other. Watch the gap in the corner of the screen: if it falls three tenths a lap, there will be an attack within five.",
        },
      },
      {
        title: { uk: "Командне радіо", en: "Team radio" },
        text: {
          uk: "Переговори пілота з інженером — половина задоволення. Саме там чути, як народжується рішення про піт-стоп і як пілот скаржиться на гуму за десять кіл до того, як це стане помітно.",
          en: "The exchanges between driver and engineer are half the fun. That is where a pit stop decision is born, and where a driver complains about the tyres ten laps before it becomes visible.",
        },
      },
      {
        title: { uk: "Живі дані", en: "Live data" },
        text: {
          uk: "Порядок, шини, останні кола й повідомлення дирекції гонки можна дивитися паралельно з трансляцією — на нашій сторінці «Ефір» усе це оновлюється під час сесії.",
          en: "Order, tyres, last lap times and race control messages can be followed alongside the broadcast — our Live page updates all of it during a session.",
        },
      },
    ],
    terms: ["delta", "clean-air", "out-lap", "box"],
  },
  {
    id: "pick",
    emoji: "❤️",
    title: { uk: "За кого вболівати", en: "Who to support" },
    lead: {
      uk: "Формула 1 стає цікавою в той момент, коли зʼявляється хтось свій. Спосіб вибрати — будь-який.",
      en: "Formula 1 becomes interesting the moment someone on the grid is yours. Any way of choosing works.",
    },
    blocks: [
      {
        title: { uk: "Три робочі способи", en: "Three ways that work" },
        text: {
          uk: "Обери за характером, за країною або просто за кольором боліда — снобізму тут немає, більшість уболівальників починали саме так.",
          en: "Choose by personality, by country, or simply by the colour of the car — there is no snobbery about it, most fans started exactly that way.",
        },
        bullets: [
          {
            uk: "За пілотом: у розділі «Пілоти» є біографія, статистика й графік боротьби кожного в чемпіонаті.",
            en: "By driver: the Drivers section has a biography, statistics and a championship progress chart for each of them.",
          },
          {
            uk: "За командою: у «Командах» видно історію, титули й склад на сезон.",
            en: "By team: the Teams section shows history, titles and this season's line-up.",
          },
          {
            uk: "За історією: розділ «Історія» пояснює, чому Ferrari й McLaren згадують окремо від решти.",
            en: "By history: the History section explains why Ferrari and McLaren are talked about apart from the rest.",
          },
        ],
      },
      {
        title: { uk: "Далі буде легше", en: "It gets easier" },
        text: {
          uk: "Після двох-трьох гонок імена запамʼятовуються самі, а незрозумілі слова з коментаря починають складатися в картину. Якщо якийсь термін загубився — він є в словнику з детальним поясненням.",
          en: "After two or three races the names stick by themselves and the commentary starts to make sense. If a term slips past you, it is in the glossary with a detailed explanation.",
        },
      },
    ],
    terms: ["stewards", "parc-ferme", "grid-penalty"],
  },
];

export function guideChapter(id: string): GuideChapter | undefined {
  return GUIDE_CHAPTERS.find((chapter) => chapter.id === id);
}
