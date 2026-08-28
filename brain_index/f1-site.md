# Сайт «Апекс» — портал про Формулу 1

Двомовний фан-портал на цьому шаблоні. **Основна мова — українська (`uk`, схована з URL),
друга — англійська (`/en/...`)**. Система SQLite-i18n шаблону тут НЕ використовується
(лишається доступною) — переклади живуть у власному словнику.

## Локалізація (власна, не SQLite)

- `src/lib/i18n-site/dict.ts` — словник `DICT` (ключ → `{uk, en}`), `t(lang, key, vars)`,
  `LANGS`, `DEFAULT_LANG = "uk"`, `normalizeLang()`. Підстановка `{name}` у рядках.
- `src/lib/i18n-site/path.ts` — `localePath(lang, path)` (uk без префікса, en з `/en`),
  `stripLocale()`, `langFromPath()`.
- `src/contexts/lang-context.tsx` — `LangProvider` + `useLang()` → `{ lang, t }` для клієнтських
  компонентів. Серверні сторінки викликають `t(lang, key)` напряму.
- Перемикач — `src/components/site/LangSwitcher.tsx` (звичайні `<Link>`, cookie ставить middleware).
- `src/middleware.ts`: `LOCALES = ["uk", "en"]`, rewrite `/` → `/uk`, захищені префікси
  `/profile`, `/admin`, `/dashboard`.
- Дані сезону двомовні: тип `Localized = { uk, en }` + хелпер `loc(value, lang)` у
  `src/lib/f1/types.ts`. Дати — через `Intl` у `src/lib/f1/format.ts` (`uk-UA` / `en-GB`).

## Досьє команд і пілотів

- `src/lib/f1/team-info.ts` — на кожну команду: заснування, перший сезон, титули,
  силовий агрегат, історія та три факти (двома мовами). Показується в поп-апі `TeamsGrid`.
- `src/lib/f1/driver-info.ts` — на кожного пілота: рік народження, дебют, біографія,
  три факти. Показується в `DriverModal`.
- `DriverModal` відкривається з двох місць: зі складу команди (`TeamsGrid`) і з таблиці
  особистого заліку (`StandingsBoard` — рядки стали кнопками).

## Фото — реальні, з Wikimedia Commons

- `src/lib/f1/media.ts` — мапи `TEAM_PHOTOS` і `DRIVER_PHOTOS`: шлях у `public/f1/...`,
  автор, ліцензія (CC BY / CC BY-SA) і посилання на сторінку файлу.
- Файли лежать **локально**: `public/f1/teams/*.jpg` — 11 болідів (додано `cadillac.jpg`,
  модель MAC-26), `public/f1/drivers/*.jpg` — **22 портрети**, по одному на пілота.
- **Портрети беруться з інфобокса статті пілота в англійській Вікіпедії** (`prop=pageimages`),
  бо файли серії «GP — команда — пілот — Qualifying» на Commons — це фото БОЛІДІВ, а не
  облич. Саме через це в першій версії в картках стояли машини.
  Виняток: у Гаслі інфобокс веде на PNG 2,8 МБ, тому для нього взято jpg із Гран-прі
  Великої Британії 2024.
- **Чому локально:** `upload.wikimedia.org` віддає 429 «robot policy» при серверному
  гарячому лінкуванні (перевірено). Качати повторно — скриптом із `.trash/temp/media/`
  (пауза 2.5 с між запитами, UA з контактом).
- Атрибуція показується в поп-апі команди (`TeamsGrid`) і в футері.
- Обкладинки етапів календаря лишились із Pexels (`px(id)` у `data.ts`) — це загальні
  гоночні фото, не прив'язані до конкретних трас.

## Новини — жива стрічка (5 джерел)

`src/lib/f1/news.ts`, `revalidate = 900`:

| Джерело | Особливість |
|---|---|
| Sky Sports F1 (`/rss/12433`) | дати з зоною `BST` — нормалізуються таблицею `TZ_FIX` |
| Formula1.com (`/en/latest/all.xml`) | **немає `pubDate` і картинок** → `approxDate: true`, час = момент завантаження мінус 45 хв × позиція, картинка з Pexels-пулу |
| Motorsport.com | `enclosure` з картинкою |
| Autosport | те саме |
| RaceFans | повнотекстовий WordPress-фід |

Дедуплікація за нормалізованим заголовком, теги — за ключовими словами (`KEYWORD_TAGS`),
фолбек `FALLBACK_NEWS` якщо всі стрічки впали. У картці/поп-апі для `approxDate`
показується мітка «свіже» замість точного часу.

## Supabase: префікс + ролі

Префікс таблиць — **`apxf1_`** (одна БД тримає 10-20+ тестових проєктів). Єдине джерело
правди в коді — `src/lib/supabase/tables.ts` (`TABLES.profiles` тощо); у запитах
`.from(TABLES.comments)` і вбудовування `${TABLES.profiles}(...)`.

Ролі в `apxf1_profiles.role`: `guest` / `user` / `admin`.
- Політики використовують `apxf1_is_admin()`, `apxf1_can_write()`, `apxf1_my_role()`
  (усі `security definer` — інакше RLS рекурсує сам по собі).
- Свій профіль редагується, але **роль собі підняти не можна** (перевірка в `with check`).
- Адмін видаляє будь-які коментарі/повідомлення і роздає ролі на `/admin`.
- Порядок SQL: `01` … `05`, потім реєстрація на сайті, і лише потім `06-make-admin.sql`.
  Помилка `relation "public.apxf1_profiles" does not exist` = 01 ще не виконано.
- **«Увійшов, але не можу нічого написати»** = немає рядка в `apxf1_profiles`
  (акаунт створили до `01`, або тригер впав): `apxf1_can_write()` дає false і падає FK.
  Лікується `sql-supabase/07-fix-write-access.sql` (ідемпотентний) або сам собою —
  `ensureProfile()` у `src/contexts/auth-context.tsx` створює профіль при вході.

UI-стан ролі — `useAuth()` з `src/contexts/auth-context.tsx`: `role`, `isAdmin`, `canWrite`.

## Сторінки (`src/app/[locale]/`)

`/` (герой + бігуча стрічка + новини + залік + календар + CTA), `/news`, `/standings`,
`/calendar`, `/teams`, `/community` (чат), `/login`, `/register`, `/profile`,
`/admin` (лише для ролі admin, `robots: noindex`).

## Анімації

CSS-кейфрейми в `src/app/globals.css` (framer-motion не використовується — на Android
Chrome CSS плавніше): `car-drive-in`, `wheel-spin`, `tyre-smoke`, `speed-line`,
`track-scroll`, `marquee-x`, `light-sweep`, `rise-in`, `slide-in-left`, `modal-pop`,
`dropdown-in`, `pulse-red`. `prefers-reduced-motion` глушить усе.

Болід — inline-SVG `src/components/f1/RaceCar.tsx`: реалістичні пропорції (носовий конус,
переднє й заднє антикрило з ендплейтами, halo, бічний понтон, підвіска, спиці дисків,
градієнтний лак). **Проп `idSuffix` обов'язковий, якщо на сторінці кілька болідів** —
інакше збігаються id градієнтів у `<defs>` і фарбування ламається.


## Дані сезону 2026

- **11 команд і 22 пілоти** (у 2026 додалась Cadillac — Боттас і Перес). Джерело —
  `src/lib/f1/data.ts`: `TEAMS` (очки команди = сума очок двох її пілотів) і `DRIVERS`.
  Поле `Team.drivers` — повний склад, не «топ-10».
- **Результати й хайлайти — `src/lib/f1/results.ts`.** `RACE_RESULTS[round]`: подіум
  (з відставаннями), поул, найшвидше коло, кількість кіл, текстовий підсумок. Заповнено
  для 12 проведених етапів; для решти вкладка показує «етап ще попереду».
  `raceHighlights(round)`: по два ролики на кожен з 23 етапів, `kind: "race" | "extra"`.
- **Відео — НЕ офіційний канал і окремо на кожну мову.** В офіційного каналу Formula 1
  половина роликів закрита для вбудовування, тому джерела — незалежні оглядові канали:
  англомовні race review / analysis, україномовні «Проста Формула», «#ЕФОДИН» тощо.
  `VIDEO_IDS` у `results.ts` — `{ en: [id, id]; uk: [id, id] }` на етап,
  `raceHighlights(round, lang)` віддає добірку під мову. Етапи 1-12 мають свої ролики
  кожною мовою; для 13-23 (ще не відбулись) українських оглядів існувати не може, тому
  там англомовний матеріал по трасі. Ролик грає **всередині поп-апа** (iframe nocookie);
  `youtubeIdFrom()` витягує id з будь-якого YouTube-URL. Ключі перевизначень містять
  мову (`r5-race-uk`), тож дві добірки правляться незалежно.
- У поп-апі етапу (`CalendarBoard`) три вкладки: **Про етап / Результати Гран-прі /
  Цікаві моменти**.

## Лабораторія (панель вигляду)

Аналог лабораторії з проєкту `cafe`, адаптований під Апекс.

- Кнопка `LabLauncher` (внизу праворуч) + панель `LabPanel` з вкладками
  Кольори / Шрифт / Анімації / Пресети.
- Конфіг: `src/lib/lab/config.ts` (нормалізація + пресети + `labCssVars`),
  сховище `src/lib/lab/store.ts` → локальна SQLite (`app_kv`, ключ `f1_lab_config`),
  API `/api/lab` (GET/POST/DELETE).
- Провайдер `src/lib/lab/client.tsx` пише CSS-змінні на `documentElement` і ставить
  `data-motion="on|off"`. Підключений у `src/app/[locale]/layout.tsx`.
- **Сторінки SSG**, тому серверне читання конфігу застигає на момент білда — провайдер
  після монтування дочитує `/api/lab` і виправляє значення.
- Керуються змінні `--f1-red / --f1-red-deep / --f1-accent / --f1-carbon / --f1-surface /
  --f1-ink / --f1-font / --f1-font-scale / --f1-anim` (усі оголошені в `globals.css`).
  Хардкод кольорів по компонентах замінено на ці змінні — окрім `metadata.themeColor`
  (не приймає `var()`) і SVG-боліда `RaceCar.tsx`.
- Вкладок «Тексти»/«Зображення» немає: сторінки серверні й кличуть `t(lang, key)`
  напряму, клієнтські перевизначення туди не дійдуть.
- **Фото карток.** `teamImage()` / `driverImage()` повертають `string | null`; де свого
  знімка немає (Cadillac, нові пілоти) `PhotoSlot` малює плашку в кольорі команди з
  моно-написом. Випадкові чужі фото з Pexels більше НЕ підставляються — саме через них
  у картці Cadillac показувався сторонній пілот. Перевизначення — вкладка «Фото»
  (ключі `team:<id>` / `driver:<id>` у `config.images`).
- **Форма і медіа.** `--f1-radius-scale` (множник до базових радіусів Tailwind),
  `--f1-btn-radius` (форма кнопок), `--f1-img-saturation` — усі три застосовуються
  правилами поза `@layer` в кінці `globals.css`. Заокругленням володіє повзунок, а не
  режим `mature`.
- **Вкладка «Відео»** редагує посилання на хайлайти: `config.videos[highlightId] = url`.
  У `results.ts` лишається типове значення, у конфіг пишеться лише різниця; читає
  `CalendarBoard` через `lab.videoUrl(id, highlightUrl(item))`. Приймається будь-який
  http(s)-URL (ролик, плейлист, канал) — фільтр у `videoMap()` (`config.ts`).
- **`theme.skin: "vivid" | "mature"`** — «стриманий» режим. Провайдер ставить
  `html[data-ui="..."]`, решту робить CSS у **кінці `globals.css` поза `@layer`**
  (саме тому перекриває утиліти Tailwind без `!important`): тисне заокруглення,
  `font-black` → 700, знімає курсив і широкий трекінг, плющить тіні, зводить розгінні
  анімації до `fade-in` і глушить декоративні ефекти. Пресет «Діловий» вмикає його разом
  із графітовою палітрою.

## Спільнота (`/community`)

`CommunityBoard` — три вкладки:
- **Чат падока** — `ChatRoom` (Realtime, `apxf1_chat_messages`).
- **Прогноз на етап** — `PollBoard` із трьох `PollCard`: переможець наступного Гран-прі
  (`winner-r{round}`), чемпіон сезону (`champion-2026`), найкраща траса (`circuit-2026`).
  Усе в одній таблиці `apxf1_poll_votes` (`sql-supabase/08-poll-votes.sql`),
  `unique (poll_key, user_id)` — голос один, але змінюваний (`upsert` з
  `onConflict: "poll_key,user_id"`). Нове опитування = ще один `PollCard` із новим
  `pollKey`, SQL міняти не треба.
- **Вікторина** — `F1Quiz`: вісім питань, зібраних із `TEAMS` / `DRIVERS` /
  `RACE_RESULTS`, тому цифри в питаннях не розходяться з даними сайту. Без бази.
- **Пульс спільноти** — `CommunityPulse`: скільки уболівальників, розподіл за
  улюбленими командами і хто нещодавно приєднався. Читає лише `apxf1_profiles`.

## Граблі

- **`favorite_team` — це id команди, не назва.** Раніше писалась назва («Red Bull»), і
  все, що шукало по id, нічого не знаходило. `normalizeTeamId()` приймає обидва
  варіанти, `teamLabel()` показує людську назву, `sql-supabase/09-...` переписує старі
  значення.
- **PostgREST і два FK.** Якщо на таблиці більше одного зовнішнього ключа на
  `apxf1_profiles`, вкладений select падає з «more than one relationship was found».
  Лікується підказкою в запиті: `apxf1_profiles!user_id(...)`, а зайвий ключ прибирає
  `sql-supabase/09-fix-comments-and-teams.sql`.
- **Realtime не має `if not exists`.** Повторний запуск `04-chat-messages.sql` падав з
  42710, тому `alter publication` загорнутий у перевірку `pg_publication_tables`.

- Картинки з CDN стрічок працюють завдяки `remotePatterns: hostname "**"` у `next.config.ts`.
- Правки регулярок у `news.ts` через python-однорядковики в Git Bash ламають `\b`
  (стає 0x08) — писати через `chr(92)` або Edit.
- Heredoc у Git Bash із бектіками/лапками рветься — великі TSX-файли писати Write-інструментом.
