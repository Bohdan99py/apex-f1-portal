import type { Localized } from "./types";

/**
 * Другий рівень пояснення до термінів зі словника: як це виглядає на практиці,
 * що з цим іде не так і на що дивитись у трансляції.
 *
 * Лежить окремо від GLOSSARY, щоб короткі означення лишались читабельними —
 * там одне-два речення, тут абзац.
 */
export const GLOSSARY_DETAILS: Record<string, Localized> = {
  "formation-lap": {
    uk: "Зигзаги потрібні не для краси: гума працює лише у вузькому вікні температур, а холодний гальмівний диск на першому ж гальмуванні дасть блокування. Якщо болід не зрушив з місця, пілот піднімає руку, старт переносять, а дистанцію скорочують на коло. Друге прогрівальне коло буває після дощу — трасі дають підсохнути.",
    en: "The weaving is not for show: tyres only work inside a narrow temperature window, and a cold brake disc will lock at the first braking point. If a car does not move, the driver raises a hand, the start is aborted and the distance is cut by a lap. A second formation lap happens after rain, to let the track dry.",
  },
  drs: {
    uk: "Зона виявлення і зона відкриття рознесені: система міряє відрив у контрольній точці й лише потім, уже на прямій, дозволяє відкрити заслінку. Тому переслідувач іноді «не дістає» DRS, хоч і їде поруч — на точці заміру відрив був більший за секунду. Закривається заслінка автоматично при першому торканні гальма. З 2026 року цю роль перебирає рухома аеродинаміка, доступна обом болідам, а не лише тому, хто наздоганяє.",
    en: "The detection point and the activation zone are separate: the system measures the gap at a fixed point and only then, on the straight, allows the flap to open. That is why a chasing car sometimes fails to get DRS even while running alongside — at the detection point the gap was over a second. The flap shuts automatically at the first touch of the brakes. From 2026 active aerodynamics takes over this role, available to both cars rather than only the one behind.",
  },
  slipstream: {
    uk: "За болідом тягнеться зона розрідженого повітря, і той, хто в неї потрапив, витрачає менше потужності на опір — виграш сягає кількох десятих на кілометрі. Але той самий потік забирає притискання з переднього антикрила, тому в кінці прямої, де починається поворот, машина раптом перестає тримати. Звідси класична картина: наздогнав на прямій, а в повороті пішов широко.",
    en: "A pocket of low-pressure air trails behind the car ahead, and whoever sits in it spends less power fighting drag — worth several tenths over a kilometre. But that same wake robs the front wing of downforce, so at the end of the straight, where the corner begins, the car suddenly stops gripping. Hence the classic sight: caught on the straight, then ran wide in the corner.",
  },
  "dirty-air": {
    uk: "Найболючіше це в довгих швидких поворотах, де болід живе з притискання: втратив 20-30 відсотків — машина сковзає, а гума перегрівається за кілька кіл. Тому переслідувач часто змушений відпустити суперника, охолодити шини й атакувати заново. Регламент 2022 року з граунд-ефектом писався саме проти цього: притискання дає днище, а не крила, і слід за болідом менш руйнівний.",
    en: "It hurts most in long fast corners, where the car lives on downforce: lose 20-30 per cent and it slides, overheating the tyres within a few laps. So a chasing driver often has to drop back, cool the tyres and attack again. The 2022 ground-effect rules were written against exactly this: downforce comes from the floor rather than the wings, so the wake is less destructive.",
  },
  box: {
    uk: "Команду дублюють двічі, щоб пілот почув її крізь шум і не сплутав з іншим словом. Рішення ухвалюють за секунди: у стратегів на екрані відриви до тих, хто попереду й позаду, і головне питання одне — чи вистачить вікна, щоб виїхати в чисте повітря, а не в трафік.",
    en: "The call is doubled so the driver hears it over the noise and cannot confuse it with another word. The decision is made in seconds: strategists watch the gaps ahead and behind, and the key question is whether the window is big enough to rejoin in clear air rather than in traffic.",
  },
  "lift-and-coast": {
    uk: "Коштує кілька десятих на колі, зате економить паливо, знімає кілька градусів з гальм і трохи береже гуму. Застосовують у трьох випадках: коли залили менше палива заради ваги, коли температура гальм повзе до межі й коли треба довезти пошкоджену машину до фінішу.",
    en: "It costs a few tenths a lap but saves fuel, takes a few degrees out of the brakes and preserves the tyres a little. It is used in three cases: when the car was fuelled light to save weight, when brake temperatures creep towards the limit, and when a damaged car has to be nursed home.",
  },
  undercut: {
    uk: "Працює, поки нова гума швидша за зношену, а суперник не встиг відповісти: заїжджаєш, проходиш одне-два кола на межі, і коли суперник виїжджає з боксів, ти вже попереду. Ламається андеркат об дві речі — трафік (виїхав за машиною на коло позаду й утратив увесь виграш) і холодну гуму на першому колі, особливо в прохолодну погоду.",
    en: "It works while the new tyre is faster than the worn one and the rival has not answered: you pit, run one or two laps flat out, and when the rival emerges you are already ahead. Two things break it — traffic (rejoining behind a lapped car wipes out the gain) and a cold first lap on new tyres, especially in cool weather.",
  },
  overcut: {
    uk: "Зворотний хід: лишаєшся на трасі, поки суперник втрачає час на холодній гумі й у трафіку. Особливо добре працює там, де довгий виїзд із боксів, і в спеку, коли новий комплект потребує кола-двох, щоб почати триматися. Ризик простий: якщо твоя гума впаде раніше, ніж ти заїдеш, утратиш більше, ніж виграв.",
    en: "The reverse move: you stay out while the rival loses time on cold tyres and in traffic. It works especially well where the pit exit is long, and in heat, when a new set needs a lap or two to switch on. The risk is simple: if your tyres fall away before you stop, you lose more than you gained.",
  },
  stint: {
    uk: "Стратегію завжди описують стінтами, бо саме вони задають темп: «медіум 18 кіл, потім хард до фінішу» означає одну зупинку і ставку на довгий другий відрізок. Довжина стінта — компроміс: їдеш довше — зупиняєшся рідше, але останні кола на мертвій гумі коштують по секунді кожне.",
    en: "Strategies are always described in stints, because they set the pace: 'medium for 18 laps, then hard to the end' means one stop and a bet on a long second run. Stint length is a compromise: run longer and you stop less, but the final laps on dead tyres cost a second each.",
  },
  compounds: {
    uk: "На етап привозять три склади з п'яти можливих, і які саме — залежить від траси: у Монако найм'якші, у Сільверстоуні найжорсткіші. Софт дає найкращий час на одне коло і найшвидше здається; хард довговічний, але в нього важче потрапити робочою температурою. Правило «два різні склади в сухій гонці» існує саме для того, щоб змусити команди хоч раз заїхати в бокси; у дощ воно скасовується.",
    en: "Three of five possible compounds come to each race, and which ones depends on the track: the softest go to Monaco, the hardest to Silverstone. The soft gives the best single lap and dies first; the hard lasts but is harder to bring into its working range. The 'two different compounds in a dry race' rule exists precisely to force at least one stop; in the wet it is waived.",
  },
  degradation: {
    uk: "Деградація буває двох видів: механічна, коли гума фізично стирається, і теплова, коли вона перегрівається й перестає триматися, хоч протектор ще є. Друга підступніша: знос виглядає нормальним, а часи падають. Саме через неї в трансляції показують графік часу кола — по ньому видно, коли стінт пора закривати.",
    en: "Degradation comes in two kinds: mechanical, when the rubber physically wears, and thermal, when it overheats and stops gripping even though tread remains. The second is sneakier: the wear looks fine but the lap times fall away. That is why broadcasts show a lap-time graph — it reveals when a stint has to end.",
  },
  graining: {
    uk: "Виникає, коли шину змушують працювати ще холодною: поверхня сковзає, зривається клаптями й налипає назад кульками, а часи одразу падають на секунду-півтори. Іноді минає само — якщо пілот перетерпить кілька кіл і шина прогріється, кульки зітруться. Тому по радіо можна почути пораду «пропрацювати» гранулювання, а не заїжджати одразу.",
    en: "It appears when a tyre is asked to work while still cold: the surface slides, tears off in flakes and sticks back on as little balls, and lap times drop by a second or more at once. Sometimes it clears itself — if the driver endures a few laps and the tyre warms up, the balls scrub away. Hence the radio advice to work through the graining rather than pit immediately.",
  },
  "pit-window": {
    uk: "Вікно рахують не в колах, а в секундах: скільки коштує зупинка (зазвичай 20-25 секунд разом із проїздом піт-лейну) і чи вистачить відриву, щоб виїхати попереду сусіда по позиції. Сейфті-кар зсуває все миттєво — під ним втрата часу падає майже вдвічі, тому команди тримають напоготові кілька сценаріїв і викликають пілота за пів кола до входу.",
    en: "The window is counted in seconds, not laps: how much a stop costs (usually 20-25 seconds including the pit lane) and whether the gap is enough to rejoin ahead of a rival. A safety car changes everything instantly — the time lost nearly halves, so teams keep several scenarios ready and call the driver in half a lap before the entry.",
  },
  "power-unit": {
    uk: "Шість компонентів рахуються окремо: ДВЗ, турбіна, MGU-K, батарея, електроніка й вихлоп. На сезон дається обмежена кількість кожного, і зайвий двигун — це вже штраф на решітці. Тому команди інколи свідомо беруть штраф там, де легко обганяти (Спа, Монца), і приїжджають туди зі свіжим агрегатом.",
    en: "Six components are counted separately: engine, turbo, MGU-K, battery, control electronics and exhaust. A limited number of each is allowed per season, and an extra engine means a grid penalty. So teams sometimes take the penalty deliberately where overtaking is easy — Spa, Monza — and arrive there with fresh hardware.",
  },
  ers: {
    uk: "Енергія збирається при гальмуванні й віддається назад як додаткові кількасот кінських сил, але не безмежно: на коло є ліміт. Пілот керує тим, де саме її витратити — на довгій прямій для атаки чи на виході з повороту для захисту. Звідси режими «атака» й «заряд»: у другому болід свідомо їде повільніше, щоб накопичити енергію на наступне коло.",
    en: "Energy is harvested under braking and returned as a few hundred extra horsepower, but not without limit: there is a per-lap allowance. The driver controls where to spend it — on a long straight to attack, or out of a corner to defend. Hence overtake and charging modes: in the latter the car deliberately runs slower to bank energy for the next lap.",
  },
  "ground-effect": {
    uk: "У днищі зроблені тунелі: повітря під машиною прискорюється, тиск падає, і болід присмоктує до траси. Перевага перед крилами в тому, що ефект менше залежить від чистоти потоку, тому переслідувати суперника легше. Плата — чутливість до кліренсу: підняв машину на міліметр, і притискання пішло; опустив — ризикуєш дельфінуванням і стиранням дошки під днищем.",
    en: "The floor carries tunnels: air under the car accelerates, pressure drops and the car is sucked to the road. The advantage over wings is that the effect depends less on clean airflow, so following another car is easier. The price is ride-height sensitivity: raise the car a millimetre and downforce goes; lower it and you risk porpoising and wearing through the plank.",
  },
  porpoising: {
    uk: "Цикл простий і неприємний: притискання тягне машину вниз, на певній висоті потік під днищем зривається, притискання зникає, підвіска викидає болід угору — і все повторюється кілька разів на секунду. У 2022-му через ці перевантаження пілоти скаржилися на біль у спині, і FIA ввела межу вертикальних коливань. Лікується або кліренсом, ціною темпу, або переробкою днища.",
    en: "The cycle is simple and unpleasant: downforce pulls the car down, at a certain height the airflow under the floor stalls, downforce vanishes, the suspension throws the car up — and it repeats several times a second. In 2022 those loads left drivers with back pain and the FIA introduced a limit on vertical oscillation. The cure is either ride height, at the cost of pace, or a redesigned floor.",
  },
  "parc-ferme": {
    uk: "З виїзду на кваліфікацію болід заморожений: не можна міняти крила, підвіску, передавальні числа. Дозволений короткий список — гума, паливо, дрібний ремонт під наглядом. Тому конфігурацію обирають заздалегідь: більше притискання дасть кращий старт і темп у гонці, але гірше коло в кваліфікації. Порушення парк-ферме означає старт із піт-лейну.",
    en: "From the moment the car leaves for qualifying it is frozen: wings, suspension and gear ratios may not change. A short list is allowed — tyres, fuel, supervised minor repairs. So the setup is chosen in advance: more downforce means a better start and race pace but a worse qualifying lap. Breaking parc ferme means starting from the pit lane.",
  },
  "cost-cap": {
    uk: "Ліміт стосується розробки й виробництва, але не зарплат пілотів і кількох найвищих керівників — інакше великі команди просто перекупили б усіх. Він зрівняв поле сильніше за будь-який технічний регламент: помилка в напрямку розробки тепер коштує сезону, бо переробити все з нуля вже немає за що. Порушення карають грошима й, що болючіше, годинами в аеродинамічній трубі.",
    en: "The cap covers development and manufacturing but not driver salaries or a few senior staff — otherwise big teams would simply buy everyone. It levelled the field more than any technical rule: a wrong development direction now costs a season, because there is no money left to start again. Breaches are punished with fines and, more painfully, with wind-tunnel time.",
  },
  qualifying: {
    uk: "Q1 — 18 хвилин, вибувають п'ять найповільніших; Q2 — 15 хвилин, ще п'ять; Q3 — 12 хвилин на десятьох за поул. Головна інтрига не в швидкості, а в трафіку: в останні секунди всі виїжджають одночасно, і хтось обов'язково потрапляє в чужий слід або не встигає перетнути лінію до сигналу. Скасоване коло за виїзд за межі траси тут коштує найдорожче.",
    en: "Q1 lasts 18 minutes and drops the five slowest; Q2 is 15 minutes and drops five more; Q3 gives ten drivers 12 minutes to fight for pole. The real drama is traffic rather than speed: in the closing seconds everyone goes out at once, and somebody always ends up in another car's wake or fails to cross the line before the flag. A lap deleted for track limits hurts most here.",
  },
  sprint: {
    uk: "Формат ставить команду в незручне становище: на налаштування є одна практика, а помилка коштує двох стартових решіток одразу. Очки дають лише першій вісімці, тому боротьба вужча, ніж у гонці, зате агресивніша — берегти гуму на сто кілометрів не треба. Решітку неділі спринт не визначає, для неї є окрема кваліфікація.",
    en: "The format puts teams in an awkward spot: there is one practice for setup and a mistake costs two grids at once. Only the top eight score, so the fight is narrower than in the race but more aggressive — there is no need to nurse tyres over a hundred kilometres. The sprint does not set Sunday's grid; a separate qualifying does that.",
  },
  "grid-penalty": {
    uk: "Штрафи за компоненти накопичуються: перше перевищення — десять позицій, наступні — п'ять. Якщо сума більша за решітку, пілот стартує з піт-лейну, і тоді команді нема чого втрачати: можна ставити зовсім свіжий агрегат і мінімальне притискання. Штраф за зіткнення переносять на наступну гонку, якщо ця вже завершилась.",
    en: "Component penalties stack: the first breach costs ten places, further ones five. If the total exceeds the grid the driver starts from the pit lane, and then the team has nothing to lose: it can fit an entirely fresh power unit and minimum downforce. A penalty for causing a collision carries over to the next race if the current one has finished.",
  },
  "penalty-points": {
    uk: "Це окрема від гоночних штрафів система: бали чіпляються до суперліцензії й живуть рік від дати нарахування. Дванадцять за дванадцять місяців — пропуск гонки. Через це наприкінці сезону пілоти з дев'ятьма-десятьма балами помітно обережніші в боротьбі, а команди рахують, коли саме згорить найстаріший бал.",
    en: "This is separate from race penalties: points attach to the superlicence and expire a year after they were given. Twelve within twelve months means a one-race ban. So late in a season drivers sitting on nine or ten points race noticeably more carefully, and teams count the day the oldest point drops off.",
  },
  "safety-car": {
    uk: "Пелотон збирається в колону, відриви зникають — і лідер, який мав двадцять секунд переваги, миттєво втрачає все. Зате піт-стоп під сейфті-каром коштує майже вдвічі менше часу, тому гонка часто перевертається саме тут. Перед рестартом лідер має право розтягнути колону й обирає момент прискорення сам; обгін дозволений лише після відповідної лінії.",
    en: "The field bunches into a queue and the gaps vanish — a leader who was twenty seconds clear loses the lot instantly. On the other hand a stop under the safety car costs roughly half the usual time, which is why races often turn upside down here. Before the restart the leader may stretch the field out and picks the moment to accelerate; overtaking is only allowed after the relevant line.",
  },
  vsc: {
    uk: "Замість фізичної машини кожному дають дельта-час: іти швидше не можна, екран у кокпіті показує відхилення. Пелотон їде повільніше, але відриви зберігаються — саме тому VSC вмикають, коли небезпека локальна й немає потреби збирати всіх докупи. Заїзд у бокси під VSC теж дешевший за звичайний, хоч і менше, ніж під повним сейфті-каром.",
    en: "Instead of a physical car everyone gets a delta time: going faster is forbidden and the dash shows the deviation. The field slows but the gaps are preserved, which is why a VSC is used when the hazard is local and there is no need to bunch everyone up. Pitting under a VSC is also cheaper than normal, though less so than under a full safety car.",
  },
  "yellow-flag": {
    uk: "Одинарний жовтий означає небезпеку поруч із трасою, подвійний — небезпеку на трасі й готовність зупинитись. У кваліфікації коло під жовтим скасовують, навіть якщо пілот скинув швидкість — саме на цьому будувалися гучні розслідування. Обгін заборонений повністю, включно з обгоном машини, що вже зійшла.",
    en: "A single yellow means danger beside the track, a double yellow means danger on the track and be ready to stop. In qualifying a lap set under yellow is deleted even if the driver lifted — several famous investigations turned on exactly that. Overtaking is banned outright, including passing a car that has already retired.",
  },
  "red-flag": {
    uk: "Гонку зупиняють, боліди повертаються на решітку й чекають. Найважливіше правило: під червоним можна безкоштовно поміняти гуму — це рівносильно подарованому піт-стопу, тому вимушена зупинка іноді вирішує результат сильніше за саму аварію. Час під червоним у ліміт гонки не входить, але загальний ліміт вікенду — три години.",
    en: "The race is stopped, cars return to the grid and wait. The key rule: tyres may be changed for free under a red flag — effectively a gifted pit stop, so a stoppage sometimes decides the result more than the crash that caused it. Time under a red flag does not count towards the race duration, though the overall weekend limit is three hours.",
  },
  "blue-flag": {
    uk: "Показують пілоту, якого лідери обходять на коло: після трьох прапорців він зобов'язаний пропустити, інакше отримає штраф. При цьому з'їжджати в небезпечному місці він не мусить — пропускають на прямій або в зоні гальмування. Найбільше синіх прапорців у Монако й Угорщині, де кола короткі.",
    en: "Shown to a driver about to be lapped: after three flags he must let the car by or face a penalty. He is not required to move over somewhere dangerous, though — cars are let through on a straight or in a braking zone. Blue flags come thickest at Monaco and the Hungaroring, where the laps are short.",
  },
  "black-white-flag": {
    uk: "Це попередження, а не покарання: стюарди фіксують, що поведінка вже на межі. Найчастіші причини — систематичний виїзд за межі траси й надто різкий рух у захисті. Після чорно-білого наступний епізод майже гарантовано перетвориться на п'ять або десять секунд штрафу.",
    en: "It is a warning, not a punishment: the stewards are noting that the behaviour is already at the limit. The usual causes are repeated track-limits abuse and defending too sharply. After a black-and-white flag the next incident almost certainly becomes a five- or ten-second penalty.",
  },
  chequered: {
    uk: "Пілот, який побачив картатий прапорець, має завершити коло на зниженій швидкості й повернутись у бокси — гонка для нього закінчена. Перші три їдуть у парк-ферме, де машини зважують і перевіряють. Технічна невідповідність після фінішу означає дискваліфікацію навіть у переможця, і такі випадки трапляються щосезону.",
    en: "A driver who sees the chequered flag must complete the lap at reduced speed and return to the pits — his race is over. The top three go to parc ferme, where the cars are weighed and checked. A technical breach found after the finish means disqualification even for the winner, and it happens every season.",
  },
  "track-limits": {
    uk: "Межею вважається біла лінія, а не поребрик: усі чотири колеса за нею — коло скасовують. У кваліфікації це коштує позиції, у гонці дають попередження, і після третього — п'ять секунд. Судять тепер автоматично, за датчиками й камерами, тому суперечок стало менше, зате скасованих кіл у деяких поворотах десятки за вікенд.",
    en: "The limit is the white line, not the kerb: all four wheels beyond it means the lap is deleted. In qualifying that costs a grid slot; in the race it brings warnings, and the third one turns into a five-second penalty. Judging is now automated through sensors and cameras, so there are fewer arguments — but dozens of deleted laps at certain corners.",
  },
  dnf: {
    uk: "DNF ставлять, якщо пілот не доїхав, але встиг пройти частину дистанції — у класифікації він лишається нижче за всіх, хто фінішував. Якщо пройдено менше 90 відсотків дистанції переможця, пілота не класифікують зовсім. DSQ — окрема історія: результат анулюють повністю, найчастіше через невідповідність боліда після гонки (маса, знос дошки, паливо).",
    en: "DNF is recorded when a driver failed to finish but covered part of the distance — he is still classified, below everyone who finished. Cover less than 90 per cent of the winner's distance and there is no classification at all. DSQ is a different matter: the result is voided entirely, most often because the car failed post-race checks — weight, plank wear, fuel.",
  },
  "fastest-lap": {
    uk: "Найшвидше коло майже завжди ставлять наприкінці гонки, коли бак майже порожній, а траса загумована — саме тому команди інколи посилають пілота на зайвий піт-стоп за свіжою гумою. Раніше за це давали додаткове очко пілоту з першої десятки, і на цьому будувалися окремі стратегії; правило скасували, і тепер це суто статистика.",
    en: "The fastest lap is almost always set late in the race, when the fuel load is nearly gone and the track is fully rubbered in — which is why teams sometimes send a driver in for an extra stop on fresh tyres. It used to score a bonus point for a top-ten finisher, and whole strategies were built on it; the rule was dropped and it is now purely a statistic.",
  },
};

export function glossaryDetail(id: string): Localized | undefined {
  return GLOSSARY_DETAILS[id];
}
