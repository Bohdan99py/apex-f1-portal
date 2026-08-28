import type { Localized } from "./types";

export type GlossaryGroup = "race" | "strategy" | "tech" | "rules" | "flags";

export type GlossaryTerm = {
  id: string;
  group: GlossaryGroup;
  term: Localized;
  short: Localized;
  text: Localized;
};

export const GLOSSARY: GlossaryTerm[] = [
  // ── Гонка ───────────────────────────────────────────────────────────────
  {
    id: "formation-lap",
    group: "race",
    term: { uk: "Прогрівальне коло", en: "Formation lap" },
    short: { uk: "Formation lap", en: "Formation lap" },
    text: {
      uk: "Коло перед стартом: пілоти гріють гуму й гальма зигзагами, перевіряють зчеплення й вишиковуються на решітці в тому ж порядку. Якщо хтось заглухне — старт відкладають.",
      en: "The lap before the start: drivers weave to warm tyres and brakes, check the clutch and line up on the grid in the same order. If someone stalls, the start is delayed.",
    },
  },
  {
    id: "drs",
    group: "race",
    term: { uk: "DRS", en: "DRS" },
    short: { uk: "Drag Reduction System", en: "Drag Reduction System" },
    text: {
      uk: "Рухома заслінка в задньому антикрилі. Відкривається, якщо в зоні виявлення ти менше ніж за секунду позаду суперника, і зменшує опір — болід їде швидше по прямій. Працює лише у визначених зонах і вимикається при жовтих прапорцях.",
      en: "A movable flap in the rear wing. It opens if you are within a second of the car ahead at the detection point and cuts drag, so the car goes faster on the straight. It works only in set zones and is disabled under yellow flags.",
    },
  },
  {
    id: "slipstream",
    group: "race",
    term: { uk: "Слipстрім", en: "Slipstream" },
    short: { uk: "Аеродинамічний мішок", en: "The tow" },
    text: {
      uk: "Зона розрідженого повітря за болідом попереду. Той, хто в неї потрапив, витрачає менше потужності на подолання опору й може розігнатися швидше — основа обгону на довгих прямих.",
      en: "The pocket of low-pressure air behind the car ahead. The following car spends less power fighting drag and accelerates harder — the basis of overtaking on long straights.",
    },
  },
  {
    id: "dirty-air",
    group: "race",
    term: { uk: "Брудне повітря", en: "Dirty air" },
    short: { uk: "Dirty air", en: "Dirty air" },
    text: {
      uk: "Турбулентний потік позаду боліда. У поворотах він забирає в переслідувача притискання, машина зісковзує й перегріває гуму — саме через це важко їхати впритул. Регламент 2022 року робився, щоб зменшити цей ефект.",
      en: "The turbulent wake behind a car. In corners it robs the following car of downforce, the car slides and overheats its tyres — which is why running close is hard. The 2022 rules were written to reduce it.",
    },
  },
  {
    id: "box",
    group: "race",
    term: { uk: "Box, box", en: "Box, box" },
    short: { uk: "Команда заїхати в бокси", en: "The call to pit" },
    text: {
      uk: "Команда по радіо заїхати на піт-стоп. Кажуть саме «box», а не «pit», бо німецьке Boxenstopp історично прижилося і слово краще чути крізь шум двигуна.",
      en: "The radio call to come in for a pit stop. Teams say 'box' rather than 'pit' because the German Boxenstopp stuck historically and the word cuts through engine noise better.",
    },
  },
  {
    id: "lift-and-coast",
    group: "race",
    term: { uk: "Lift and coast", en: "Lift and coast" },
    short: { uk: "Скинути газ до гальмування", en: "Off the throttle early" },
    text: {
      uk: "Пілот відпускає газ ще до зони гальмування й котиться накатом. Так економлять паливо й бережуть гальма — ціною кількох десятих на колі.",
      en: "The driver lifts off before the braking zone and coasts. It saves fuel and brakes at the cost of a few tenths a lap.",
    },
  },
  {
    id: "undercut",
    group: "strategy",
    term: { uk: "Андеркат", en: "Undercut" },
    short: { uk: "Заїхати в бокси раніше", en: "Pitting earlier" },
    text: {
      uk: "Заїхати на піт-стоп раніше за суперника. На свіжій гумі ти їдеш на 1-2 секунди швидше за коло, і коли суперник виїде зі своєї зупинки, ти вже попереду. Працює, поки нова гума дає перевагу.",
      en: "Pitting before your rival. On fresh tyres you are one or two seconds a lap quicker, so when the rival comes out of his stop you are already ahead. It works while the new tyre still has an advantage.",
    },
  },
  {
    id: "overcut",
    group: "strategy",
    term: { uk: "Оверкат", en: "Overcut" },
    short: { uk: "Заїхати в бокси пізніше", en: "Pitting later" },
    text: {
      uk: "Протилежність андеркату: лишитись на трасі довше. Спрацьовує, коли суперник вийшов у трафік, коли гума ще тримає або коли на трасі холодно й нові шини довго прогріваються.",
      en: "The opposite of the undercut: staying out longer. It pays off when the rival rejoins in traffic, when your tyres still have life, or when it is cold and new tyres take time to switch on.",
    },
  },
  {
    id: "stint",
    group: "strategy",
    term: { uk: "Стінт", en: "Stint" },
    short: { uk: "Відрізок на одному комплекті", en: "A run on one set of tyres" },
    text: {
      uk: "Відрізок гонки на одному комплекті шин — від виїзду до наступного піт-стопу. Стратегію описують саме стінтами: «медіум 18 кіл, потім хард до фінішу».",
      en: "A section of the race on one set of tyres, from leaving the pits to the next stop. Strategies are described in stints: 'medium for 18 laps, then hard to the end'.",
    },
  },
  {
    id: "compounds",
    group: "strategy",
    term: { uk: "Склади шин", en: "Tyre compounds" },
    short: { uk: "Soft, Medium, Hard", en: "Soft, Medium, Hard" },
    text: {
      uk: "На вікенд привозять три склади сухої гуми: софт (червоний) — найшвидший і найшвидше зношується, медіум (жовтий) — компроміс, хард (білий) — повільніший, але живе довше. Плюс інтермедіат (зелений) для мокрої траси і повний дощ (синій). У сухій гонці треба використати щонайменше два різних склади.",
      en: "Three dry compounds come to each weekend: soft (red) is fastest and wears quickest, medium (yellow) is the compromise, hard (white) is slower but lasts. Plus intermediates (green) for a damp track and full wets (blue). In a dry race you must use at least two different compounds.",
    },
  },
  {
    id: "degradation",
    group: "strategy",
    term: { uk: "Деградація", en: "Degradation" },
    short: { uk: "Втрата темпу через знос", en: "Losing pace as tyres wear" },
    text: {
      uk: "Поступова втрата зчеплення й темпу через знос і перегрів гуми. Саме деградація визначає, скільки кіл триває стінт і скільки зупинок закладати в стратегію.",
      en: "The gradual loss of grip and pace as tyres wear and overheat. Degradation decides how long a stint lasts and how many stops a strategy needs.",
    },
  },
  {
    id: "graining",
    group: "strategy",
    term: { uk: "Гранулювання", en: "Graining" },
    short: { uk: "Гума скочується в кульки", en: "Rubber rolls into balls" },
    text: {
      uk: "Гума зісковзує по асфальту, зривається клаптями й налипає назад кульками — поверхня шини стає нерівною, зчеплення падає. Часто трапляється на холодній трасі й іноді минає само, коли шина прогріється.",
      en: "The tyre slides, tears off in flakes and sticks back on as little balls, so the surface goes uneven and grip drops. It happens on a cold track and sometimes clears itself once the tyre comes in.",
    },
  },
  {
    id: "pit-window",
    group: "strategy",
    term: { uk: "Вікно піт-стопів", en: "Pit window" },
    short: { uk: "Коли вигідно заїжджати", en: "When stopping makes sense" },
    text: {
      uk: "Проміжок кіл, у якому зупинка дає найкращий результат: гума ще не вмерла, але вже втратила темп, а попереду немає трафіку. Сейфті-кар зміщує вікно миттєво — тому команди тримають напоготові кілька сценаріїв.",
      en: "The range of laps where stopping gives the best outcome: the tyres are past their peak but not dead, and there is clear air ahead. A safety car moves the window instantly, so teams keep several scenarios ready.",
    },
  },
  // ── Технічне ────────────────────────────────────────────────────────────
  {
    id: "power-unit",
    group: "tech",
    term: { uk: "Силовий агрегат", en: "Power unit" },
    short: { uk: "Power unit", en: "Power unit" },
    text: {
      uk: "Не просто двигун: турбований V6 плюс електричні машини, батарея й керуюча електроніка. У 2026-му потужність ділиться майже порівну між ДВЗ та електрикою. За сезон дозволена обмежена кількість компонентів — за перевищення дають штраф на решітці.",
      en: "Not just an engine: a turbocharged V6 plus electrical machines, a battery and control electronics. In 2026 power is split almost evenly between the engine and the electrical side. Only a limited number of components is allowed per season; exceeding it brings a grid penalty.",
    },
  },
  {
    id: "ers",
    group: "tech",
    term: { uk: "ERS", en: "ERS" },
    short: { uk: "Система рекуперації енергії", en: "Energy Recovery System" },
    text: {
      uk: "Збирає енергію при гальмуванні, зберігає її в батареї й віддає назад як додаткову потужність. Пілот керує розгортанням енергії по колу — звідси фрази на радіо про «режими» й «заряд».",
      en: "It harvests energy under braking, stores it in the battery and gives it back as extra power. The driver manages how the energy is deployed around the lap — hence the radio talk about modes and charge.",
    },
  },
  {
    id: "ground-effect",
    group: "tech",
    term: { uk: "Граунд-ефект", en: "Ground effect" },
    short: { uk: "Притискання через днище", en: "Downforce from the floor" },
    text: {
      uk: "Днище боліда працює як перевернуте крило: повітря під машиною прискорюється, тиск падає й машину присмоктує до траси. Дає притискання без великих крил, тому болід менше залежить від брудного повітря попереду.",
      en: "The floor works as an inverted wing: air under the car speeds up, pressure drops and the car is sucked to the road. It creates downforce without big wings, so the car depends less on clean air ahead.",
    },
  },
  {
    id: "porpoising",
    group: "tech",
    term: { uk: "Дельфінування", en: "Porpoising" },
    short: { uk: "Болід підстрибує на прямій", en: "The car bounces on the straight" },
    text: {
      uk: "Граунд-ефект присмоктує болід до асфальту, потік зривається, машина підскакує — і цикл повторюється кілька разів на секунду. У 2022-му через це пілоти скаржилися на болі в спині, і FIA ввела межу вертикальних коливань.",
      en: "Ground effect sucks the car down, the airflow stalls, the car springs back up — and the cycle repeats several times a second. In 2022 it left drivers with back pain and the FIA introduced a limit on vertical oscillation.",
    },
  },
  {
    id: "parc-ferme",
    group: "rules",
    term: { uk: "Парк-ферме", en: "Parc ferme" },
    short: { uk: "Режим закритого парку", en: "Closed-park conditions" },
    text: {
      uk: "З початку кваліфікації болід під режимом парк-ферме: налаштування міняти майже нічого не можна аж до старту гонки. Тому команди обирають конфігурацію під гонку заздалегідь, іноді жертвуючи місцем на решітці.",
      en: "From the start of qualifying the car is under parc ferme: almost nothing in the setup may change until the race starts. So teams pick a race-oriented setup in advance, sometimes sacrificing grid position.",
    },
  },
  {
    id: "cost-cap",
    group: "rules",
    term: { uk: "Бюджетна межа", en: "Cost cap" },
    short: { uk: "Cost cap", en: "Cost cap" },
    text: {
      uk: "Ліміт витрат команди за сезон, введений у 2021 році, щоб великі команди не могли просто перевитратити суперників. Зарплати пілотів і кількох топменеджерів у ліміт не входять. За порушення штрафують грошима й годинами в аеродинамічній трубі.",
      en: "A limit on what a team may spend in a season, introduced in 2021 so big teams cannot simply outspend everyone. Driver salaries and a few senior staff are excluded. Breaches are punished with fines and wind-tunnel time.",
    },
  },
  {
    id: "qualifying",
    group: "rules",
    term: { uk: "Кваліфікація Q1-Q3", en: "Qualifying Q1-Q3" },
    short: { uk: "Три сегменти", en: "Three segments" },
    text: {
      uk: "Три сегменти: після Q1 вибувають п'ять найповільніших, після Q2 — ще п'ять, у Q3 десятеро борються за поул. Порядок на решітці — за найкращим колом кожного пілота.",
      en: "Three segments: the five slowest drop out after Q1, five more after Q2, and ten fight for pole in Q3. The grid is set by each driver's best lap.",
    },
  },
  {
    id: "sprint",
    group: "rules",
    term: { uk: "Спринт", en: "Sprint" },
    short: { uk: "Коротка суботня гонка", en: "A short Saturday race" },
    text: {
      uk: "Гонка приблизно на сто кілометрів без обов'язкових піт-стопів. Має власну кваліфікацію і власні очки для першої вісімки. На результат недільної гонки не впливає — стартова решітка визначається окремою кваліфікацією.",
      en: "A race of about a hundred kilometres with no mandatory pit stops. It has its own qualifying and its own points for the top eight. It does not set the Sunday grid — that comes from a separate qualifying session.",
    },
  },
  {
    id: "grid-penalty",
    group: "rules",
    term: { uk: "Штраф на решітці", en: "Grid penalty" },
    short: { uk: "Втрата місць на старті", en: "Losing places at the start" },
    text: {
      uk: "Пілота відкидають на кілька позицій назад — за зіткнення, блокування суперника в кваліфікації або перевищення ліміту компонентів двигуна. Якщо штраф більший за решітку, стартує з піт-лейну.",
      en: "The driver is moved back several places — for causing a collision, blocking in qualifying or exceeding engine component limits. If the penalty is bigger than the grid, he starts from the pit lane.",
    },
  },
  {
    id: "penalty-points",
    group: "rules",
    term: { uk: "Штрафні бали", en: "Penalty points" },
    short: { uk: "Бали на суперліцензії", en: "Points on the superlicence" },
    text: {
      uk: "За порушення пілоту нараховують бали на суперліцензію. Дванадцять балів за дванадцять місяців — дискваліфікація на одну гонку. Бали згорають через рік після нарахування.",
      en: "Offences add points to a driver's superlicence. Twelve points in twelve months means a one-race ban. Each point expires a year after it was given.",
    },
  },
  // ── Прапорці й режими гонки ─────────────────────────────────────────────
  {
    id: "safety-car",
    group: "flags",
    term: { uk: "Сейфті-кар", en: "Safety car" },
    short: { uk: "Машина безпеки", en: "Safety car" },
    text: {
      uk: "Виїжджає, коли на трасі небезпечно: аварія, уламки, погана видимість. Пелотон вишиковується за ним, обгони заборонені, відриви зникають. Піт-стоп під сейфті-каром коштує менше часу — тому він часто перевертає гонку.",
      en: "It comes out when the track is unsafe: a crash, debris, poor visibility. The field lines up behind it, overtaking is banned and gaps disappear. A stop under the safety car costs less time, which is why it often turns a race upside down.",
    },
  },
  {
    id: "vsc",
    group: "flags",
    term: { uk: "Віртуальний сейфті-кар", en: "Virtual safety car" },
    short: { uk: "VSC", en: "VSC" },
    text: {
      uk: "Замість реальної машини пілотам дають дельта-час, який не можна перевищувати. Пелотон їде повільніше, але відриви зберігаються — на відміну від справжнього сейфті-кара.",
      en: "Instead of a real car, drivers are given a delta time they must not beat. The field slows down but the gaps are preserved, unlike under a full safety car.",
    },
  },
  {
    id: "yellow-flag",
    group: "flags",
    term: { uk: "Жовтий прапорець", en: "Yellow flag" },
    short: { uk: "Небезпека на трасі", en: "Danger ahead" },
    text: {
      uk: "Попереду небезпека: треба скинути швидкість, не обганяти й бути готовим зупинитись. Подвійний жовтий означає серйозну загрозу — можлива зупинка гонки.",
      en: "Danger ahead: slow down, do not overtake and be ready to stop. Double yellow means a serious hazard and the race may be stopped.",
    },
  },
  {
    id: "red-flag",
    group: "flags",
    term: { uk: "Червоний прапорець", en: "Red flag" },
    short: { uk: "Зупинка гонки", en: "The race is stopped" },
    text: {
      uk: "Гонку зупиняють, боліди повертаються на решітку. Під червоним прапорцем дозволено міняти гуму безкоштовно — тому вимушена зупинка часто дарує комусь ідеальну стратегію.",
      en: "The race is stopped and the cars return to the grid. Tyres may be changed for free under a red flag, so a stoppage often hands someone a perfect strategy.",
    },
  },
  {
    id: "blue-flag",
    group: "flags",
    term: { uk: "Синій прапорець", en: "Blue flag" },
    short: { uk: "Пропусти лідера", en: "Let the leader through" },
    text: {
      uk: "Показують пілоту, якого зараз обходять на коло: він зобов'язаний пропустити. Ігнорування карається — але й лідер не має права штовхати відстаючого в небезпечному місці.",
      en: "Shown to a driver about to be lapped: he must let the faster car by. Ignoring it is punished — though the leader may not force the issue in a dangerous place.",
    },
  },
  {
    id: "black-white-flag",
    group: "flags",
    term: { uk: "Чорно-білий прапорець", en: "Black and white flag" },
    short: { uk: "Останнє попередження", en: "A final warning" },
    text: {
      uk: "Попередження за неспортивну поведінку: виїзди за межі траси, надто агресивний захист позиції. Наступний крок — уже реальний штраф.",
      en: "A warning for unsporting behaviour: track limits, over-aggressive defending. The next step is a real penalty.",
    },
  },
  {
    id: "chequered",
    group: "flags",
    term: { uk: "Картатий прапорець", en: "Chequered flag" },
    short: { uk: "Фініш", en: "The finish" },
    text: {
      uk: "Кінець сесії. Пілот, який його побачив, має завершити коло й повернутись у бокси. Традиція чорно-білих клітинок прийшла з американських гонок початку XX століття.",
      en: "The end of the session. A driver who sees it must complete the lap and return to the pits. The black-and-white squares came from American racing in the early twentieth century.",
    },
  },
  {
    id: "track-limits",
    group: "rules",
    term: { uk: "Межі траси", en: "Track limits" },
    short: { uk: "Біла лінія — межа", en: "The white line is the edge" },
    text: {
      uk: "Болід має тримати хоча б одне колесо в межах білої лінії. Виїзд із перевагою скасовує коло в кваліфікації, а в гонці кілька повторів дають попередження і згодом штраф.",
      en: "At least one wheel must stay within the white line. Going beyond it deletes a qualifying lap, and repeated offences in the race bring a warning and then a penalty.",
    },
  },
  {
    id: "dnf",
    group: "race",
    term: { uk: "DNF / DNS / DSQ", en: "DNF / DNS / DSQ" },
    short: { uk: "Не фінішував / не стартував / дискваліфікований", en: "Did not finish / did not start / disqualified" },
    text: {
      uk: "DNF — зійшов через поломку чи аварію. DNS — не вийшов на старт. DSQ — результат анульовано за порушення технічного чи спортивного регламенту, наприклад через невідповідність боліда після гонки.",
      en: "DNF means retired with damage or a failure. DNS means the driver never started. DSQ means the result was thrown out for a technical or sporting breach, for example a car failing post-race checks.",
    },
  },
  {
    id: "fastest-lap",
    group: "race",
    term: { uk: "Найшвидше коло", en: "Fastest lap" },
    short: { uk: "Найкращий час у гонці", en: "The best lap time of the race" },
    text: {
      uk: "Найшвидше коло гонки. Раніше за нього давали додаткове очко пілоту з першої десятки, але це правило скасували — тепер це суто статистичний показник.",
      en: "The quickest lap of the race. It used to score an extra point for a driver finishing in the top ten, but that rule was dropped — it is now purely a statistic.",
    },
  },
];

export const GLOSSARY_GROUPS: { id: GlossaryGroup; label: Localized }[] = [
  { id: "race", label: { uk: "Гонка", en: "The race" } },
  { id: "strategy", label: { uk: "Стратегія і шини", en: "Strategy and tyres" } },
  { id: "tech", label: { uk: "Техніка", en: "Technical" } },
  { id: "rules", label: { uk: "Регламент", en: "Rules" } },
  { id: "flags", label: { uk: "Прапорці", en: "Flags" } },
];
