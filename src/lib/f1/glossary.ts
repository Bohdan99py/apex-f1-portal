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
    short: {
      uk: "Відрізок на одному комплекті",
      en: "A run on one set of tyres",
    },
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
    short: {
      uk: "Болід підстрибує на прямій",
      en: "The car bounces on the straight",
    },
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
    short: {
      uk: "Не фінішував / не стартував / дискваліфікований",
      en: "Did not finish / did not start / disqualified",
    },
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
  // ── Техніка: як болід взагалі їде ───────────────────────────────────────
  {
    id: "downforce",
    group: "tech",
    term: { uk: "Притискна сила", en: "Downforce" },
    short: { uk: "Аеродинамічна вага", en: "Aerodynamic load" },
    text: {
      uk: "Сила, з якою потік повітря притискає болід до асфальту. На швидкості вона в кілька разів перевищує вагу машини — саме тому Ф1 проходить швидкі повороти зі швидкістю, недосяжною для дорожнього авто.",
      en: "The force with which airflow presses the car onto the tarmac. At speed it is several times the car's own weight, which is why an F1 car takes fast corners at speeds no road car could hold.",
    },
  },
  {
    id: "aero-balance",
    group: "tech",
    term: { uk: "Аеробаланс", en: "Aero balance" },
    short: {
      uk: "Розподіл притискання по осях",
      en: "Front-to-rear load split",
    },
    text: {
      uk: "Скільки притискної сили припадає на передню вісь, а скільки на задню. Забагато спереду — задня вісь зривається (oversteer), забагато ззаду — машина не заходить у поворот (understeer).",
      en: "How much downforce sits on the front axle versus the rear. Too much at the front and the rear steps out (oversteer); too much at the rear and the car refuses to turn in (understeer).",
    },
  },
  {
    id: "ride-height",
    group: "tech",
    term: { uk: "Кліренс і нахил", en: "Ride height and rake" },
    short: { uk: "Висота днища над асфальтом", en: "How high the floor sits" },
    text: {
      uk: "Відстань від днища до асфальту спереду й ззаду. Нижче — більше притискання від днища, але вищий ризик зачепити трасу; різниця між передньою і задньою висотою називається нахилом (rake).",
      en: "The gap between the floor and the track at the front and rear. Lower means more downforce from the floor but a bigger risk of bottoming out; the difference between front and rear is called rake.",
    },
  },
  {
    id: "venturi",
    group: "tech",
    term: { uk: "Тунелі Вентурі", en: "Venturi tunnels" },
    short: { uk: "Канали в днищі", en: "Channels under the floor" },
    text: {
      uk: "Фігурні канали в днищі, які розганяють повітря під болідом і створюють зону низького тиску. Саме вони дають більшу частину притискання в сучасних машинах, а не крила.",
      en: "Shaped channels in the floor that accelerate air under the car and create a low-pressure zone. They, rather than the wings, generate most of a modern car's downforce.",
    },
  },
  {
    id: "brake-bias",
    group: "tech",
    term: { uk: "Баланс гальм", en: "Brake bias" },
    short: {
      uk: "Розподіл гальмівного зусилля",
      en: "Front-to-rear braking split",
    },
    text: {
      uk: "Відсоток гальмівного зусилля, що йде на передню вісь. Пілот крутить його прямо на кермі: більше вперед — стабільніше, але блокуються передні колеса; більше назад — гостріше на вході в поворот, але легко розвернутися.",
      en: "The percentage of braking effort sent to the front axle. The driver dials it from the wheel: more forward is stable but locks the fronts; more rearward is sharper on turn-in but easy to spin.",
    },
  },
  {
    id: "mgu-k",
    group: "tech",
    term: { uk: "MGU-K", en: "MGU-K" },
    short: { uk: "Мотор-генератор на валу", en: "The kinetic motor-generator" },
    text: {
      uk: "Електромотор, з'єднаний з двигуном. Під гальмуванням він працює генератором і заряджає батарею, під розгоном — віддає потужність назад на колеса.",
      en: "An electric motor linked to the engine. Under braking it works as a generator and charges the battery; under acceleration it feeds the power back to the wheels.",
    },
  },
  {
    id: "deployment",
    group: "tech",
    term: { uk: "Розгортання енергії", en: "Deployment" },
    short: {
      uk: "Як витрачається заряд батареї",
      en: "How the battery charge is spent",
    },
    text: {
      uk: "Стратегія витрати електричної потужності по колу. Заряду не вистачає на все коло на максимумі, тому інженери вибирають, на яких прямих віддати все, а де притримати.",
      en: "The plan for spending electrical power around a lap. There is not enough charge to run flat out everywhere, so engineers choose which straights get everything and where to hold back.",
    },
  },
  {
    id: "fuel-flow",
    group: "tech",
    term: { uk: "Обмеження подачі пального", en: "Fuel flow limit" },
    short: {
      uk: "Скільки пального встигає в двигун",
      en: "How much fuel the engine may take",
    },
    text: {
      uk: "Регламент обмежує не об'єм пального на гонку, а швидкість його подачі. Тому потужність двигуна впирається не в бак, а в дозволений потік, який рахує сертифікований датчик.",
      en: "The rules cap not the amount of fuel per race but the rate at which it can be delivered. Engine power is therefore limited by the permitted flow, measured by a homologated sensor.",
    },
  },
  {
    id: "active-aero",
    group: "tech",
    term: { uk: "Активна аеродинаміка", en: "Active aerodynamics" },
    short: {
      uk: "Крила, що змінюють положення",
      en: "Wings that change position",
    },
    text: {
      uk: "З 2026 року обидва крила мають два режими: закритий для поворотів (максимум притискання) і відкритий для прямих (мінімум опору). На відміну від DRS, доступна всім, а не лише переслідувачу.",
      en: "From 2026 both wings have two modes: closed for corners (maximum downforce) and open for straights (minimum drag). Unlike DRS it is available to everyone, not only the car behind.",
    },
  },
  {
    id: "halo",
    group: "tech",
    term: { uk: "Halo", en: "Halo" },
    short: {
      uk: "Захисна дуга над кокпітом",
      en: "The cockpit protection bar",
    },
    text: {
      uk: "Титанова дуга навколо голови пілота. Витримує вагу двоповерхового автобуса й уже врятувала кілька життів, попри те що після появи в 2018 році її дружно лаяли за вигляд.",
      en: "A titanium bar around the driver's head. It withstands the weight of a double-decker bus and has already saved several lives, despite being widely mocked for its looks when it arrived in 2018.",
    },
  },
  {
    id: "plank",
    group: "tech",
    term: { uk: "Дошка", en: "The plank" },
    short: { uk: "Контроль висоти днища", en: "The ride-height check" },
    text: {
      uk: "Планка під днищем із металевими вставками. Після гонки її міряють: сточилась більше за норму — болід їхав надто низько, і результат анулюють.",
      en: "A skid board under the floor with metal inserts. It is measured after the race: worn beyond the limit means the car ran too low, and the result is thrown out.",
    },
  },
  {
    id: "gearbox",
    group: "tech",
    term: { uk: "Коробка передач", en: "Gearbox" },
    short: {
      uk: "Вісім передач і перемикання за мілісекунди",
      en: "Eight gears, millisecond shifts",
    },
    text: {
      uk: "Секвентальна коробка на вісім передач уперед: перемикання займає кілька мілісекунд і робиться пелюсткою на кермі, без зчеплення. Передавальні числа фіксуються на весь сезон.",
      en: "A sequential eight-speed box: a shift takes a few milliseconds, done with a paddle and no clutch. The ratios are locked in for the whole season.",
    },
  },
  {
    id: "telemetry",
    group: "tech",
    term: { uk: "Телеметрія", en: "Telemetry" },
    short: { uk: "Потік даних із боліда", en: "The data stream from the car" },
    text: {
      uk: "Сотні датчиків передають на піт-волл швидкість, температури, тиски й навантаження в реальному часі. Керувати болідом дистанційно не можна — дані йдуть лише в один бік.",
      en: "Hundreds of sensors stream speed, temperatures, pressures and loads to the pit wall in real time. Remote control of the car is banned — the data only flows one way.",
    },
  },
  {
    id: "wind-tunnel",
    group: "tech",
    term: { uk: "Обмеження аеродосліджень", en: "Aero testing restriction" },
    short: {
      uk: "ATR: менше часу лідерам",
      en: "ATR: less time for the leaders",
    },
    text: {
      uk: "Час у аеродинамічній трубі й обсяг розрахунків розподіляють обернено до місця в Кубку конструкторів: чемпіон отримує найменше, останній — найбільше.",
      en: "Wind tunnel hours and simulation runs are handed out in reverse order of the Constructors' standings: the champion gets the least, the last-placed team the most.",
    },
  },
  {
    id: "minimum-weight",
    group: "tech",
    term: { uk: "Мінімальна маса", en: "Minimum weight" },
    short: { uk: "Легше не можна", en: "You may not go lighter" },
    text: {
      uk: "Регламент задає мінімальну масу боліда з пілотом, але без пального. Тому команди шукають легкі рішення не заради самої легкості, а щоб мати запас на баласт і рухати розвагу балансу.",
      en: "The rules set a minimum mass for the car with the driver but without fuel. Teams chase lightness not for its own sake but to free up ballast they can move around to tune the balance.",
    },
  },
  // ── Стратегія: додатково ────────────────────────────────────────────────
  {
    id: "double-stack",
    group: "strategy",
    term: { uk: "Подвійний піт-стоп", en: "Double stack" },
    short: {
      uk: "Два боліди підряд в один бокс",
      en: "Both cars in one window",
    },
    text: {
      uk: "Обидва боліди команди заїжджають одне за одним у те саме коло. Другий втрачає час, чекаючи, поки механіки закінчать із першим, — тому так роблять лише під сейфті-каром.",
      en: "Both team cars pit one after the other on the same lap. The second loses time waiting for the crew to finish with the first, so it is only done under a safety car.",
    },
  },
  {
    id: "delta",
    group: "strategy",
    term: { uk: "Дельта", en: "Delta time" },
    short: {
      uk: "Різниця з еталонним часом",
      en: "The gap to a reference time",
    },
    text: {
      uk: "Наскільки коло швидше чи повільніше за еталон: власне найкраще, час суперника або дозволений мінімум під віртуальним сейфті-каром.",
      en: "How much faster or slower a lap is than a reference: your own best, a rival's time, or the minimum allowed under a virtual safety car.",
    },
  },
  {
    id: "track-evolution",
    group: "strategy",
    term: { uk: "Гумування траси", en: "Track evolution" },
    short: { uk: "Асфальт стає швидшим", en: "The tarmac gets quicker" },
    text: {
      uk: "З кожним колом на трасі лишається шар гуми, зчеплення зростає, і кола стають швидшими. Тому в кваліфікації часто вигідно виїжджати останнім.",
      en: "Every lap leaves rubber on the track, grip rises and lap times fall. That is why running last in qualifying is often the place to be.",
    },
  },
  // ── Гонка: додатково ────────────────────────────────────────────────────
  {
    id: "out-lap",
    group: "race",
    term: { uk: "Виїзне й заїзне коло", en: "Out lap and in lap" },
    short: { uk: "Кола до і після боксів", en: "The laps around a pit stop" },
    text: {
      uk: "Заїзне — останнє коло перед боксами, на ньому вичавлюють усе з мертвої гуми. Виїзне — перше на свіжій: шини й гальма ще холодні, тому воно завжди повільніше за звичайне.",
      en: "The in lap is the last one before the pits, squeezing everything out of dead tyres. The out lap is the first on fresh ones: tyres and brakes are cold, so it is always slower than a normal lap.",
    },
  },
  {
    id: "clean-air",
    group: "race",
    term: { uk: "Чисте повітря", en: "Clean air" },
    short: { uk: "Їхати без нікого попереду", en: "Running with nobody ahead" },
    text: {
      uk: "Повітря, не збурене іншим болідом. У ньому машина має повне притискання, а гума не перегрівається — звідси фраза «випустіть його в чисте повітря, і він поїде».",
      en: 'Air undisturbed by another car. In it the car has full downforce and the tyres do not overheat — hence the phrase "give him clean air and he will fly".',
    },
  },
  // ── Регламент: додатково ────────────────────────────────────────────────
  {
    id: "stewards",
    group: "rules",
    term: { uk: "Стюарди", en: "The stewards" },
    short: { uk: "Судді етапу", en: "The race judges" },
    text: {
      uk: "Четверо суддів на кожному етапі, один із них — колишній пілот. Вони розбирають інциденти, слухають команди й вирішують, чи був контакт «гоночним епізодом», чи порушенням.",
      en: "Four judges at every round, one of them a former driver. They review incidents, hear the teams and decide whether contact was a racing incident or an offence.",
    },
  },
  {
    id: "time-penalty",
    group: "rules",
    term: { uk: "Штрафи в гонці", en: "In-race penalties" },
    short: {
      uk: "5 с, 10 с, drive-through, stop-go",
      en: "5s, 10s, drive-through, stop-go",
    },
    text: {
      uk: "Легкий рівень — 5 або 10 секунд, які додають на піт-стопі або до фінішного часу. Важчий — проїзд по піт-лейну (drive-through) чи зупинка в боксі на 10 секунд без обслуговування.",
      en: "The light end is a 5 or 10 second penalty, served at the pit stop or added to the final time. Heavier ones are a drive-through or a ten-second stop-go with no work on the car.",
    },
  },
  {
    id: "impeding",
    group: "rules",
    term: { uk: "Перешкоджання", en: "Impeding" },
    short: { uk: "Завадив на швидкому колі", en: "Blocking a flying lap" },
    text: {
      uk: "Класичний штраф кваліфікації: пілот на повільному колі опинився на траєкторії того, хто йшов на час. Карається втратою позицій на старті, навіть якщо вийшло випадково.",
      en: "The classic qualifying offence: a driver on a slow lap gets in the way of someone on a flying lap. It costs grid positions even when it was entirely accidental.",
    },
  },
  {
    id: "technical-directive",
    group: "rules",
    term: { uk: "Технічна директива", en: "Technical directive" },
    short: {
      uk: "Уточнення правил посеред сезону",
      en: "A mid-season clarification",
    },
    text: {
      uk: "Документ FIA, який пояснює, як саме читати пункт регламенту. Формально не змінює правил, але може посеред сезону закрити знахідку, на якій трималась перевага команди.",
      en: "An FIA document explaining how a rule should be read. Formally it changes nothing, but mid-season it can shut down the very trick a team's advantage was built on.",
    },
  },
];

export const GLOSSARY_GROUPS: { id: GlossaryGroup; label: Localized }[] = [
  { id: "race", label: { uk: "Гонка", en: "The race" } },
  {
    id: "strategy",
    label: { uk: "Стратегія і шини", en: "Strategy and tyres" },
  },
  { id: "tech", label: { uk: "Техніка", en: "Technical" } },
  { id: "rules", label: { uk: "Регламент", en: "Rules" } },
  { id: "flags", label: { uk: "Прапорці", en: "Flags" } },
];
