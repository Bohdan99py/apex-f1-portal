export const LANGS = ["uk", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "uk";

export const LANG_LABELS: Record<
  Lang,
  { short: string; full: string; flag: string }
> = {
  uk: { short: "UA", full: "Українська", flag: "🇺🇦" },
  en: { short: "EN", full: "English", flag: "🇬🇧" },
};

type Entry = Record<Lang, string>;

export const DICT = {
  "brand.name": { uk: "Апекс", en: "Apex" },
  "brand.sub": { uk: "Формула 1", en: "Formula 1" },

  "nav.home": { uk: "Головна", en: "Home" },
  "nav.news": { uk: "Новини", en: "News" },
  "nav.standings": { uk: "Залік", en: "Standings" },
  "nav.calendar": { uk: "Календар", en: "Calendar" },
  "nav.teams": { uk: "Команди", en: "Teams" },
  "nav.community": { uk: "Спільнота", en: "Community" },
  "nav.profile": { uk: "Профіль", en: "Profile" },
  "nav.admin": { uk: "Модерація", en: "Moderation" },
  "nav.login": { uk: "Увійти", en: "Sign in" },
  "nav.register": { uk: "Реєстрація", en: "Sign up" },
  "nav.logout": { uk: "Вийти", en: "Sign out" },
  "nav.groupSeason": { uk: "Сезон", en: "Season" },
  "nav.groupGrid": { uk: "Решітка", en: "The grid" },
  "nav.groupRead": { uk: "Читати", en: "Read" },
  "nav.groupTalk": { uk: "Спілкування", en: "Talk" },
  "nav.menu": { uk: "Меню", en: "Menu" },

  "nav.drivers": { uk: "Пілоти", en: "Drivers" },

  "drivers.kicker": {
    uk: "{count} пілотів · {done} етапів позаду",
    en: "{count} drivers · {done} rounds done",
  },
  "drivers.title": { uk: "Пілоти", en: "Drivers" },
  "drivers.lead": {
    uk: "Уся решітка сезону. Клікни по картці — відкриється профіль з результатами по кожному етапу і графіком боротьби в чемпіонаті.",
    en: "The full grid. Click a card for a profile with round-by-round results and a championship progress chart.",
  },
  "drivers.backToList": { uk: "Усі пілоти", en: "All drivers" },
  "driver.wins": { uk: "Перемоги", en: "Wins" },
  "driver.podiums": { uk: "Подіуми", en: "Podiums" },
  "driver.fastestLaps": { uk: "Швидкі кола", en: "Fastest laps" },
  "driver.retirements": { uk: "Сходи", en: "Retirements" },
  "driver.bestFinish": { uk: "Найкращий фініш", en: "Best finish" },
  "driver.season": { uk: "Результати по етапах", en: "Round by round" },
  "driver.seasonHint": {
    uk: "Цифра — місце у гонці, прочерк — схід. Клік веде на сторінку етапу.",
    en: "The number is the race finish, a dash means a retirement. Click through to the race page.",
  },
  "driver.track": { uk: "Позиція в чемпіонаті", en: "Championship position" },
  "driver.reserve": { uk: "Резервіст", en: "Reserve" },
  "driver.fullProfile": { uk: "Повний профіль", en: "Full profile" },

  "nav.history": { uk: "Історія", en: "History" },
  "nav.wiki": { uk: "Словник", en: "Glossary" },

  "history.kicker": {
    uk: "Чемпіонат від {from} до {to} року",
    en: "The championship from {from} to {to}",
  },
  "history.title": { uk: "Історія Формули 1", en: "Formula 1 history" },
  "history.lead": {
    uk: "Чемпіони кожного сезону, епохи, які змінювали спорт, і гонки, про які досі сперечаються. Дані реальні — на відміну від вигаданого сезону {season} на решті сайту.",
    en: "Champions of every season, the eras that changed the sport and the races people still argue about. This data is real, unlike the fictional {season} season elsewhere on the site.",
  },
  "history.tabEras": { uk: "Епохи", en: "Eras" },
  "history.tabChampions": { uk: "Чемпіони", en: "Champions" },
  "history.tabRecords": { uk: "Рекорди", en: "Records" },
  "history.tabRaces": { uk: "Легендарні гонки", en: "Legendary races" },
  "history.year": { uk: "Рік", en: "Year" },
  "history.champion": { uk: "Чемпіон", en: "Champion" },
  "history.withTeam": { uk: "За кермом", en: "Driving for" },
  "history.searchSeason": {
    uk: "Рік, пілот або команда",
    en: "Year, driver or team",
  },
  "history.nothing": {
    uk: "За цим запитом нічого немає.",
    en: "Nothing matches this query.",
  },
  "history.cupNote": {
    uk: "Кубок конструкторів розігрується з 1958 року — для ранніх сезонів колонка порожня.",
    en: "The Constructors' Championship began in 1958, so the column is empty for earlier seasons.",
  },
  "history.byDriver": {
    uk: "Найбільше титулів: пілоти",
    en: "Most titles: drivers",
  },
  "history.byTeam": {
    uk: "Найбільше Кубків: команди",
    en: "Most Constructors' titles",
  },

  "wiki.kicker": {
    uk: "{count} термінів простими словами",
    en: "{count} terms in plain words",
  },
  "wiki.title": { uk: "Словник Формули 1", en: "Formula 1 glossary" },
  "wiki.lead": {
    uk: "Що таке андеркат, навіщо парк-ферме і чому кажуть «box, box». Клікни по терміну — розгорнеться пояснення.",
    en: "What an undercut is, why parc ferme exists and why they say 'box, box'. Click a term to expand the explanation.",
  },
  "wiki.search": { uk: "Пошук терміна", en: "Search a term" },
  "wiki.found": { uk: "знайдено: {count}", en: "found: {count}" },
  "wiki.empty": {
    uk: "Нічого не знайшлось. Спробуй інше слово.",
    en: "Nothing found. Try another word.",
  },

  "nav.live": { uk: "Ефір", en: "Live" },

  "live.kicker": {
    uk: "Таймінг сесії в реальному часі",
    en: "Session timing in real time",
  },
  "live.title": { uk: "Ефір", en: "Live timing" },
  "live.lead": {
    uk: "Порядок на трасі, шини, останнє коло й повідомлення дирекції гонки. Дані оновлюються, поки сесія триває.",
    en: "Track order, tyres, last lap and race control messages. The data refreshes while a session is running.",
  },
  "live.onAir": { uk: "Сесія триває", en: "Session live" },
  "live.offAir": { uk: "Сесії зараз немає", en: "No session running" },
  "live.noSession": {
    uk: "Джерело не віддало сесію",
    en: "The source returned no session",
  },
  "live.updated": { uk: "оновлено", en: "updated" },
  "live.refresh": { uk: "Оновити", en: "Refresh" },
  "live.nextUp": { uk: "Наступний етап:", en: "Next round:" },
  "live.order": { uk: "Порядок на трасі", en: "Track order" },
  "live.laps": { uk: "кіл", en: "laps" },
  "live.control": { uk: "Дирекція гонки", en: "Race control" },
  "live.columns": {
    uk: "Колонки: шина, кіл на поточному комплекті, останнє коло, кількість піт-стопів.",
    en: "Columns: tyre, laps on the current set, last lap, number of pit stops.",
  },
  "live.error": {
    uk: "Джерело таймінгу зараз недоступне",
    en: "The timing source is unavailable right now",
  },
  "live.note": {
    uk: "Джерело: OpenF1 — відкрите API таймінгу, окреме від того, звідки беруться підсумкові результати. Запит кешується на 20 секунд: це і межа частоти джерела, і достатня швидкість для таблиці позицій. Поза сесією опитування зупиняється.",
    en: "Source: OpenF1 — an open timing API, separate from where final results come from. Requests are cached for 20 seconds: that respects the source's rate limit and is fast enough for a position table. Polling stops outside a session.",
  },

  "common.close": { uk: "Закрити", en: "Close" },
  "common.loading": { uk: "Завантажуємо...", en: "Loading..." },
  "common.toTop": { uk: "Нагору", en: "Back to top" },

  "nav.start": { uk: "Новачкам", en: "Start here" },
  "start.kicker": { uk: "Формула 1 з нуля", en: "Formula 1 from scratch" },
  "start.title": { uk: "Новачкам", en: "Start here" },
  "start.lead": {
    uk: "Курс для тих, хто ніколи не дивився перегони: {count} коротких глав від «що це взагалі таке» до «за кого вболівати». Без термінів, які нікому нічого не пояснюють.",
    en: "A course for people who have never watched a race: {count} short chapters from “what is this anyway” to “who to support”. Without jargon that explains nothing.",
  },
  "start.chapters": { uk: "Глави", en: "Chapters" },
  "start.chapterOf": {
    uk: "Глава {index} з {total}",
    en: "Chapter {index} of {total}",
  },
  "start.terms": { uk: "Слова з цієї глави", en: "Words from this chapter" },
  "start.toGlossary": { uk: "Повний словник", en: "Full glossary" },
  "start.next": { uk: "Далі", en: "Next" },
  "start.finish": { uk: "Готово", en: "Done" },
  "start.chapterDone": { uk: "Главу прочитано", en: "Chapter read" },
  "start.toCalendar": { uk: "Обрати першу гонку", en: "Pick your first race" },
  "start.wikiHint": {
    uk: "Уперше на трасі? Почни з короткого курсу для новачків, а словник тримай поруч.",
    en: "First time here? Start with the beginners' course and keep the glossary at hand.",
  },
  "common.points": { uk: "очок", en: "points" },
  "common.round": { uk: "раунд", en: "round" },
  "common.sprint": { uk: "Спринт", en: "Sprint" },
  "common.next": { uk: "Наступний", en: "Next up" },
  "common.source": { uk: "Джерело", en: "Source" },
  "common.save": { uk: "Зберегти", en: "Save" },
  "common.saved": { uk: "Збережено", en: "Saved" },
  "common.send": { uk: "Надіслати", en: "Send" },
  "common.delete": { uk: "Видалити", en: "Delete" },
  "common.search": { uk: "Пошук", en: "Search" },
  "common.all": { uk: "Усі", en: "All" },
  "common.photo": { uk: "Фото", en: "Photo" },

  "supabase.missing": {
    uk: "Supabase не підключено: заповни ключі в .env.local і виконай SQL із папки sql-supabase.",
    en: "Supabase is not connected: fill the keys in .env.local and run the SQL from the sql-supabase folder.",
  },
  "supabase.missingShort": {
    uk: "Supabase не підключено — вхід і коментарі недоступні.",
    en: "Supabase is not connected — sign-in and comments are unavailable.",
  },

  "hero.badge": {
    uk: "Сезон {season} · етап {done} з {total}",
    en: "Season {season} · round {done} of {total}",
  },
  "hero.title1": { uk: "Швидкість,", en: "Speed you" },
  "hero.title2": { uk: "яку чути", en: "can hear" },
  "hero.lead": {
    uk: "Жива стрічка новин Формули 1, положення в чемпіонаті після останнього етапу, календар усіх Гран-прі та спільнота, де обговорюють кожен обгін.",
    en: "A live Formula 1 news feed, championship standings after the latest round, the full Grand Prix calendar and a community that argues about every overtake.",
  },
  "hero.ctaNews": { uk: "Дивитися новини", en: "Browse the news" },
  "hero.ctaCommunity": { uk: "У падок спільноти", en: "Enter the paddock" },
  "hero.leader": { uk: "Лідер", en: "Leader" },
  "hero.gap": { uk: "Відрив", en: "Gap" },
  "hero.nextRound": {
    uk: "Наступний етап · раунд {round}",
    en: "Next race · round {round}",
  },

  "countdown.title": {
    uk: "До старту вікенду",
    en: "Until the weekend starts",
  },
  "countdown.firstSession": {
    uk: "До першої сесії",
    en: "Until the first session",
  },
  "countdown.days": { uk: "днів", en: "days" },
  "countdown.hours": { uk: "годин", en: "hours" },
  "countdown.minutes": { uk: "хвилин", en: "minutes" },
  "countdown.seconds": { uk: "секунд", en: "seconds" },

  "home.newsKicker": { uk: "Жива стрічка", en: "Live feed" },
  "home.newsTitle": {
    uk: "Що відбувається в падоку",
    en: "What is happening in the paddock",
  },
  "home.newsLead": {
    uk: "Новини підтягуються автоматично зі Sky Sports, Formula1.com, Motorsport.com, Autosport і RaceFans та оновлюються кожні 15 хвилин. Клік по картці відкриває поп-ап із реакціями та коментарями.",
    en: "News is pulled automatically from Sky Sports, Formula1.com, Motorsport.com, Autosport and RaceFans, refreshed every 15 minutes. Click a card to open a pop-up with reactions and comments.",
  },
  "home.allNews": { uk: "Усі новини", en: "All news" },
  "home.championship": {
    uk: "Чемпіонат {season}",
    en: "{season} championship",
  },
  "home.standingsTitle": {
    uk: "Особистий залік після {done} етапів",
    en: "Drivers' standings after {done} rounds",
  },
  "home.standingsLead": {
    uk: "Дані станом на {date}, після Гран-прі Нідерландів.",
    en: "Data as of {date}, after the Dutch Grand Prix.",
  },
  "home.fullTable": {
    uk: "Повна таблиця та Кубок конструкторів",
    en: "Full table and the Constructors' Cup",
  },
  "home.upcoming": { uk: "Найближчі етапи", en: "Upcoming rounds" },
  "home.calendarTitle": { uk: "Календар", en: "Calendar" },
  "home.wholeSeason": {
    uk: "Весь сезон із {count} етапів",
    en: "All {count} rounds of the season",
  },
  "home.communityKicker": { uk: "Спільнота", en: "Community" },
  "home.communityTitle": {
    uk: "Обговорюй гонки з тими, хто дивиться їх так само уважно",
    en: "Talk racing with people who watch as closely as you do",
  },
  "home.communityLead": {
    uk: "Реєстрація займає хвилину: обираєш команду, за яку вболіваєш, і отримуєш доступ до коментарів під кожною новиною, реакцій та спільного чату падоку в реальному часі.",
    en: "Signing up takes a minute: pick the team you support and get comments under every story, reactions and the live paddock chat.",
  },
  "home.createAccount": { uk: "Створити акаунт", en: "Create an account" },
  "home.peekChat": { uk: "Зазирнути в чат", en: "Peek into the chat" },

  "news.kicker": {
    uk: "Стрічка оновлюється кожні 15 хвилин",
    en: "The feed refreshes every 15 minutes",
  },
  "news.title": { uk: "Новини", en: "News" },
  "news.lead": {
    uk: "Матеріали надходять напряму зі стрічок Sky Sports, Formula1.com, Motorsport.com, Autosport і RaceFans. Клік по картці відкриває поп-ап: повний анонс, реакції, посилання на джерело та обговорення.",
    en: "Stories come straight from the Sky Sports, Formula1.com, Motorsport.com, Autosport and RaceFans feeds. Click a card for the pop-up: full summary, reactions, source link and discussion.",
  },
  "news.topic": { uk: "Тема", en: "Topic" },
  "news.allTopics": { uk: "Усі теми", en: "All topics" },
  "news.sourceFilter": { uk: "Джерело", en: "Source" },
  "news.allSources": { uk: "Усі джерела", en: "All sources" },
  "news.sort": { uk: "Сортування", en: "Sort" },
  "news.sortFresh": { uk: "Спочатку свіжі", en: "Newest first" },
  "news.sortOld": { uk: "Спочатку старі", en: "Oldest first" },
  "news.sortAz": { uk: "За алфавітом", en: "Alphabetical" },
  "news.searchPlaceholder": {
    uk: "Ферстаппен, Монца, регламент...",
    en: "Verstappen, Monza, regulations...",
  },
  "news.found": { uk: "Знайдено матеріалів:", en: "Stories found:" },
  "news.gone": {
    uk: "Цієї новини вже немає в стрічці — вона випала зі свіжих. Твій коментар нікуди не подівся, а прочитати оригінал можна за посиланням у профілі.",
    en: "This story has dropped out of the live feed. Your comment is still there, and the original is one link away in your profile.",
  },
  "news.empty": {
    uk: "За цим запитом нічого немає. Скинь фільтри й спробуй ще раз.",
    en: "Nothing matches this query. Reset the filters and try again.",
  },
  "news.viewGrid": { uk: "Сіткою", en: "Grid" },
  "news.viewList": { uk: "Списком", en: "List" },
  "news.readSource": { uk: "Читати в джерелі", en: "Read at the source" },
  "news.fresh": { uk: "свіже", en: "fresh" },

  "comments.title": { uk: "Обговорення", en: "Discussion" },
  "comments.placeholder": {
    uk: "Що думаєш про цю новину?",
    en: "What do you make of this story?",
  },
  "comments.empty": {
    uk: "Поки тихо, як у падоку перед кваліфікацією. Будь першим.",
    en: "As quiet as the paddock before qualifying. Be the first.",
  },
  "comments.loading": {
    uk: "Завантажуємо обговорення...",
    en: "Loading the discussion...",
  },
  "comments.needAuth": {
    uk: "Увійди або зареєструйся, щоб коментувати.",
    en: "Sign in or sign up to comment.",
  },
  "comments.loadError": {
    uk: "Не вдалося завантажити коментарі. Перевір SQL із sql-supabase.",
    en: "Could not load comments. Check the SQL from sql-supabase.",
  },
  "comments.sendError": {
    uk: "Коментар не надіслано. Перевір політики RLS.",
    en: "The comment was not sent. Check the RLS policies.",
  },
  "comments.deletedByAdmin": {
    uk: "Видалити як модератор",
    en: "Delete as moderator",
  },
  "comments.likeError": {
    uk: "Лайк не зберігся. Перевір sql-supabase/03-comment-likes.sql.",
    en: "The like was not saved. Check sql-supabase/03-comment-likes.sql.",
  },

  "reactions.needAuth": { uk: "Увійди, щоб реагувати", en: "Sign in to react" },
  "reactions.fire": { uk: "Вогонь", en: "Fire" },
  "reactions.clap": { uk: "Респект", en: "Respect" },
  "reactions.wow": { uk: "Оце так", en: "Wow" },
  "reactions.angry": { uk: "Обурливо", en: "Outrageous" },

  "standings.kicker": {
    uk: "Сезон {season} · {done} з {total} етапів",
    en: "Season {season} · {done} of {total} rounds",
  },
  "standings.title": {
    uk: "Положення в чемпіонаті",
    en: "Championship standings",
  },
  "standings.lead": {
    uk: "Дані після Гран-прі Нідерландів ({date}). В особистому заліку показано топ-10 пілотів, у Кубку конструкторів — усі команди.",
    en: "Data after the Dutch Grand Prix ({date}). The drivers' table shows the top 10; the constructors' table shows every team.",
  },
  "standings.drivers": { uk: "Особистий залік", en: "Drivers" },
  "standings.teams": { uk: "Кубок конструкторів", en: "Constructors" },
  "standings.filterTeam": { uk: "Фільтр за командою", en: "Filter by team" },
  "standings.allTeams": { uk: "Усі команди", en: "All teams" },

  "calendar.kicker": {
    uk: "{count} етапів · {sprints} спринти",
    en: "{count} rounds · {sprints} sprints",
  },
  "calendar.title": { uk: "Календар {season}", en: "{season} calendar" },
  "calendar.lead": {
    uk: "Натисни на етап — відкриється картка з трасою, датами та відліком до першої сесії вікенду.",
    en: "Tap a round to open a card with the circuit, dates and a countdown to the first session.",
  },
  "calendar.show": { uk: "Показати", en: "Show" },
  "calendar.filterAll": { uk: "Весь сезон", en: "Whole season" },
  "calendar.filterUpcoming": { uk: "Лише майбутні", en: "Upcoming only" },
  "calendar.filterPast": { uk: "Вже минули", en: "Already run" },
  "calendar.filterSprint": { uk: "Зі спринтом", en: "With a sprint" },
  "calendar.circuit": { uk: "Траса", en: "Circuit" },
  "calendar.city": { uk: "Місто", en: "City" },
  "calendar.dates": { uk: "Дати", en: "Dates" },
  "calendar.finished": {
    uk: "Етап уже завершено — результати вплинули на поточне положення в чемпіонаті.",
    en: "This round is done — its results are already in the championship table.",
  },

  "calendar.tabInfo": { uk: "Про етап", en: "About the round" },
  "calendar.tabResults": {
    uk: "Результати Гран-прі",
    en: "Grand Prix results",
  },
  "calendar.tabHighlights": { uk: "Цікаві моменти", en: "Highlights" },
  "calendar.podium": { uk: "Подіум", en: "Podium" },
  "calendar.pole": { uk: "Поул", en: "Pole" },
  "calendar.fastestLap": { uk: "Найшвидше коло", en: "Fastest lap" },
  "calendar.laps": { uk: "Кіл", en: "Laps" },
  "calendar.resultsSoon": {
    uk: "Етап ще попереду — результати з'являться одразу після картатого прапора.",
    en: "This round has not run yet — results appear right after the chequered flag.",
  },
  "calendar.highlightRace": { uk: "Огляд гонки", en: "Race highlights" },
  "calendar.highlightExtra": {
    uk: "Ще з вікенду",
    en: "More from the weekend",
  },
  "calendar.backToList": { uk: "До списку роликів", en: "Back to the clips" },
  "calendar.openYoutube": { uk: "Відкрити на YouTube", en: "Open on YouTube" },
  "calendar.watch": { uk: "Дивитися", en: "Watch" },
  "calendar.highlightsNote": {
    uk: "Ролики грають прямо тут і підбираються під мову інтерфейсу — україномовні огляди Гран-прі, а не офіційний канал (там половина відео закрита для вбудовування). Для етапів, що ще попереду, показуємо англомовний матеріал по трасі. Будь-яке посилання змінюється в Лабораторії.",
    en: "Clips play right here and follow the interface language — independent race reviews rather than the official channel, where half the videos are blocked from embedding. Rounds that have not run yet show English material about the circuit. Every link is editable in the Lab.",
  },

  "race.backToCalendar": {
    uk: "Назад до календаря",
    en: "Back to the calendar",
  },
  "race.finished": { uk: "Завершено", en: "Finished" },
  "race.upcoming": { uk: "Попереду", en: "Upcoming" },
  "race.length": { uk: "Довжина кола", en: "Lap length" },
  "race.km": { uk: "км", en: "km" },
  "race.turns": { uk: "Поворотів", en: "Turns" },
  "race.laps": { uk: "Кіл у гонці", en: "Race laps" },
  "race.firstGp": { uk: "Перший Гран-прі", en: "First Grand Prix" },
  "race.direction": { uk: "Напрямок", en: "Direction" },
  "race.cw": { uk: "За стрілкою", en: "Clockwise" },
  "race.ccw": { uk: "Проти стрілки", en: "Anti-clockwise" },
  "race.schedule": { uk: "Розклад вікенду", en: "Weekend schedule" },
  "race.localTime": {
    uk: "Час за UTC — так його віддає джерело даних.",
    en: "Times are UTC, exactly as the data source provides them.",
  },
  "race.winner": { uk: "Переможець", en: "Winner" },
  "race.result": { uk: "Час / відставання", en: "Time / gap" },
  "race.classification": {
    uk: "Підсумкова класифікація",
    en: "Final classification",
  },
  "race.pos": { uk: "Місце", en: "Pos" },
  "race.driver": { uk: "Пілот", en: "Driver" },
  "race.grid": { uk: "Старт", en: "Grid" },
  "race.gained": { uk: "Відіграв", en: "Gained" },
  "race.sprintResult": { uk: "Результати спринту", en: "Sprint result" },
  "race.sourceLive": { uk: "Дані з джерела", en: "Live source" },
  "race.sourceManual": { uk: "Введено вручну", en: "Entered manually" },
  "race.sourceSnapshot": { uk: "Збережений знімок", en: "Saved snapshot" },
  "race.open": { uk: "Сторінка етапу", en: "Race page" },
  "race.navSchedule": { uk: "Розклад", en: "Schedule" },
  "race.navResult": { uk: "Результат", en: "Result" },
  "race.navPrediction": { uk: "Прогноз", en: "Prediction" },
  "race.navChat": { uk: "Чат", en: "Chat" },
  "race.navHighlights": { uk: "Відео", en: "Video" },
  "race.predictionTitle": {
    uk: "Прогноз спільноти",
    en: "Community prediction",
  },
  "race.predictionLead": {
    uk: "Хто виграє цей Гран-прі? Голос один, змінити його можна до самого старту — а після фінішу видно, чи вгадала спільнота.",
    en: "Who wins this Grand Prix? One vote each, changeable until the lights go out — and once the race is done you can see whether the community called it right.",
  },
  "race.pollWon": { uk: "виграв {name}", en: "won by {name}" },
  "race.chatTitle": { uk: "Чат етапу", en: "Race chat" },
  "race.chatLead": {
    uk: "Окрема кімната під цей вікенд: стратегії, погода, судді. Усе про інші етапи — у загальних темах спільноти.",
    en: "A room of its own for this weekend: strategy, weather, stewards. Everything about other rounds lives in the community topics.",
  },
  "race.chatSubtitle": {
    uk: "Кімната живе доти, доки є про що говорити.",
    en: "The room stays as long as there is something to say.",
  },
  "race.chatAllTopics": {
    uk: "Усі теми спільноти",
    en: "All community topics",
  },

  "teams.kicker": {
    uk: "{count} команд на стартовій решітці",
    en: "{count} teams on the grid",
  },
  "teams.title": { uk: "Команди", en: "Teams" },
  "teams.lead": {
    uk: "Клікни по картці — відкриється поп-ап зі складом, базою та очками в Кубку конструкторів.",
    en: "Click a card for a pop-up with the line-up, base and constructors' points.",
  },
  "teams.constructorPoints": {
    uk: "Очки конструкторів",
    en: "Constructors' points",
  },
  "teams.position": {
    uk: "Позиція {pos} в Кубку конструкторів",
    en: "P{pos} in the Constructors' Championship",
  },
  "teams.base": { uk: "База", en: "Base" },
  "teams.principal": { uk: "Керівник", en: "Team principal" },
  "teams.roster": { uk: "Склад команди", en: "Line-up" },
  "teams.noRoster": {
    uk: "Склад команди на цей етап уточнюється.",
    en: "The line-up for this round is still to be confirmed.",
  },

  "driver.position": { uk: "Позиція", en: "Position" },
  "driver.born": { uk: "Рік народження", en: "Born" },
  "driver.debut": { uk: "Дебют у Ф1", en: "F1 debut" },
  "driver.facts": { uk: "Цікаві факти", en: "Fun facts" },
  "driver.teammate": { uk: "Напарник", en: "Team-mate" },
  "driver.openHint": {
    uk: "Клікни по пілоту — відкриється досьє",
    en: "Click a driver for the full profile",
  },

  "teams.founded": { uk: "Заснована", en: "Founded" },
  "teams.firstEntry": { uk: "Перший сезон", en: "First season" },
  "teams.driverTitles": { uk: "Титули пілотів", en: "Drivers' titles" },
  "teams.constructorTitles": {
    uk: "Кубки конструкторів",
    en: "Constructors' titles",
  },
  "teams.powerUnit": { uk: "Силовий агрегат", en: "Power unit" },
  "teams.history": { uk: "Історія", en: "History" },
  "teams.facts": { uk: "Цікаві факти", en: "Fun facts" },
  "teams.store": { uk: "Фірмовий магазин", en: "Official store" },
  "teams.site": { uk: "Офіційний сайт", en: "Official site" },

  "community.kicker": { uk: "Падок відкрито", en: "The paddock is open" },
  "community.title": { uk: "Спільнота", en: "Community" },
  "community.lead": {
    uk: "Спільний чат для тих, хто дивиться кваліфікації вночі. Коментарі до конкретних новин — у поп-ап картках розділу «Новини».",
    en: "A shared chat for people who watch qualifying at night. Comments on individual stories live in the pop-up cards under News.",
  },
  "community.tabChat": { uk: "Чат падока", en: "Paddock chat" },
  "community.tabPoll": { uk: "Прогноз на етап", en: "Race prediction" },
  "community.tabQuiz": { uk: "Вікторина", en: "Quiz" },
  "community.tabPulse": { uk: "Пульс спільноти", en: "Community pulse" },
  "community.tabAchievements": { uk: "Досягнення", en: "Achievements" },
  "community.tabChatDesc": {
    uk: "Теми й живий ефір",
    en: "Topics and live talk",
  },
  "community.tabPollDesc": {
    uk: "Голосування перед етапом",
    en: "Vote before the round",
  },
  "community.tabQuizDesc": {
    uk: "18 питань трьох рівнів",
    en: "18 questions, three levels",
  },
  "community.tabAchievementsDesc": {
    uk: "Твій прогрес і рівень",
    en: "Your progress and level",
  },
  "community.tabPulseDesc": {
    uk: "Хто за кого вболіває",
    en: "Who supports whom",
  },
  "community.groupTalk": { uk: "Спілкування", en: "Talk" },
  "community.groupPlay": { uk: "Активності", en: "Play" },
  "community.groupPeople": { uk: "Люди", en: "People" },
  "community.sectionHint": { uk: "Розділ спільноти", en: "Community section" },
  "community.open": { uk: "Відкрити", en: "Open" },
  "community.rules": { uk: "Правила падока", en: "Paddock rules" },
  "community.chatLead": {
    uk: "Кожна тема — окрема кімната з живим ефіром. Обери готову або створи свою: улюблений пілот, прогнози, техніка чи класика Ф1.",
    en: "Every topic is its own live room. Pick one or start your own: favourite driver, predictions, tech or classic F1.",
  },
  "community.pollLead": {
    uk: "Голосування перед етапом: переможець наступного Гран-прі, чемпіон сезону і найкраща траса календаря. Голос один, але його можна змінити.",
    en: "Vote before the round: next Grand Prix winner, season champion and the best circuit. One vote each, changeable any time.",
  },
  "community.quizLead": {
    uk: "Вісімнадцять питань трьох рівнів — від кількості команд до скасованого очка за найшвидше коло. Цифри беруться з реальних даних сезону.",
    en: "Eighteen questions across three levels, from the number of teams to the scrapped fastest-lap point. The numbers come from real season data.",
  },
  "community.achLead": {
    uk: "Нагороди рахуються з реальної активності: коментарі, чат, лайки, голосування. Окремої таблиці нагород немає — накрутити нічого.",
    en: "Awards are counted from real activity: comments, chat, likes and votes. There is no awards table to game.",
  },
  "community.pulseLead": {
    uk: "Скільки нас, за кого вболіваємо і хто щойно приєднався. Натисни на команду — відкриється її фірмовий магазин.",
    en: "How many of us there are, who we support and who just joined. Tap a team to open its official store.",
  },

  "poll.kicker": {
    uk: "Хто виграє наступний Гран-прі",
    en: "Who wins the next Grand Prix",
  },
  "poll.total": { uk: "голосів: {count}", en: "votes: {count}" },
  "poll.needAuth": {
    uk: "щоб віддати голос і бачити свій вибір.",
    en: "to cast a vote and see your pick.",
  },
  "poll.voteHint": {
    uk: "Обери пілота — голос зарахується одразу.",
    en: "Pick a driver — the vote counts instantly.",
  },
  "poll.changeHint": {
    uk: "Твій голос зараховано. Натисни іншого пілота, щоб змінити вибір.",
    en: "Your vote is in. Tap another driver to change it.",
  },
  "poll.loadError": {
    uk: "Не вдалося завантажити голоси. Виконай sql-supabase/08-poll-votes.sql.",
    en: "Could not load the votes. Run sql-supabase/08-poll-votes.sql.",
  },
  "poll.saveError": {
    uk: "Голос не зарахувався. Перевір політики RLS.",
    en: "The vote was not saved. Check the RLS policies.",
  },

  "poll.championKicker": { uk: "Довгий прогноз", en: "The long call" },
  "poll.championTitle": {
    uk: "Чемпіон сезону {season}",
    en: "{season} champion",
  },
  "poll.championMeta": {
    uk: "Шість перших у заліку після дванадцяти етапів.",
    en: "The top six in the standings after twelve rounds.",
  },
  "poll.circuitKicker": { uk: "Смак сезону", en: "Taste of the season" },
  "poll.circuitTitle": {
    uk: "Найкраща траса календаря",
    en: "Best circuit on the calendar",
  },
  "poll.circuitMeta": {
    uk: "Шість трас, навколо яких найбільше суперечок.",
    en: "The six circuits people argue about most.",
  },

  "quiz.kicker": { uk: "Перевір себе", en: "Test yourself" },
  "quiz.title": { uk: "Вікторина про сезон", en: "Season quiz" },
  "quiz.progress": {
    uk: "Відповідей: {done} з {total}",
    en: "Answered: {done} of {total}",
  },
  "quiz.result": {
    uk: "Готово: {score} правильних із {total}",
    en: "Done: {score} correct out of {total}",
  },
  "quiz.restart": { uk: "Пройти ще раз", en: "Play again" },
  "quiz.levelEasy": { uk: "Легко", en: "Easy" },
  "quiz.levelMedium": { uk: "Складніше", en: "Tricky" },
  "quiz.levelHard": { uk: "Для фанатів", en: "Hardcore" },
  "quiz.hint": {
    uk: "Питання йдуть від легких до найскладніших. Варіантів чотири, підказка з поясненням зʼявиться після відповіді.",
    en: "Questions run from easy to hardcore. Four options each, and the explanation appears once you answer.",
  },
  "quiz.streak": {
    uk: "Поспіль правильних: {value}",
    en: "Best streak: {value}",
  },

  "pulse.members": { uk: "Уболівальників", en: "Fans" },
  "pulse.picked": { uk: "Обрали команду", en: "Picked a team" },
  "pulse.leader": { uk: "Найпопулярніша", en: "Most supported" },
  "pulse.byTeam": { uk: "За кого вболівають", en: "Who supports whom" },
  "pulse.byDriver": { uk: "Улюблені пілоти", en: "Favourite drivers" },
  "pulse.byDriverHint": {
    uk: "Кого обрали в профілі. Пілот без жодного голосу в список не потрапляє.",
    en: "Who people picked in their profile. A driver with no votes stays off the list.",
  },
  "pulse.storeHint": {
    uk: "Натисни на команду — відкриється її фірмовий магазин",
    en: "Tap a team to open its official store",
  },
  "pulse.newest": { uk: "Нещодавно приєднались", en: "Recently joined" },
  "pulse.noTeam": { uk: "команду не обрано", en: "no team picked" },
  "pulse.empty": {
    uk: "Поки що жодного профілю. Зареєструйся першим.",
    en: "No profiles yet. Be the first to sign up.",
  },
  "pulse.loadError": {
    uk: "Не вдалося завантажити профілі. Перевір SQL із sql-supabase.",
    en: "Could not load the profiles. Check the SQL from sql-supabase.",
  },

  "chat.title": { uk: "Падок · спільний чат", en: "Paddock · shared chat" },
  "chat.messages": { uk: "повідомлень", en: "messages" },
  "chat.connecting": {
    uk: "Підключаємось до каналу...",
    en: "Connecting to the channel...",
  },
  "chat.empty": {
    uk: "Поки ніхто не написав. Почни розмову про останній етап.",
    en: "Nobody has written yet. Start a conversation about the last race.",
  },
  "emoji.open": { uk: "Смайлики", en: "Emoji" },
  "emoji.groupRace": { uk: "Перегони", en: "Racing" },
  "emoji.groupFace": { uk: "Емоції", en: "Faces" },
  "emoji.groupHands": { uk: "Жести", en: "Gestures" },
  "emoji.groupOther": { uk: "Решта", en: "Other" },
  "chat.placeholder": {
    uk: "Написати в падок...",
    en: "Write to the paddock...",
  },
  "chat.needAuth": {
    uk: "Увійди в акаунт, щоб писати в чат.",
    en: "Sign in to post in the chat.",
  },

  "topics.title": { uk: "Теми чату", en: "Chat topics" },
  "topics.lead": {
    uk: "Кожна тема — окрема кімната. Обери готову або створи свою.",
    en: "Every topic is its own room. Pick one or start your own.",
  },
  "topics.create": { uk: "Нова тема", en: "New topic" },
  "topics.name": { uk: "Назва теми", en: "Topic name" },
  "topics.namePlaceholder": {
    uk: "Наприклад: Хто виграє Монцу",
    en: "For example: Who wins Monza",
  },
  "topics.desc": { uk: "Про що тема", en: "What it is about" },
  "topics.descPlaceholder": {
    uk: "Один рядок, щоб інші зрозуміли, про що говоримо",
    en: "One line so people know what the talk is about",
  },
  "topics.emoji": { uk: "Значок", en: "Icon" },
  "topics.submit": { uk: "Створити тему", en: "Create topic" },
  "topics.cancel": { uk: "Скасувати", en: "Cancel" },
  "topics.needAuth": {
    uk: "Теми створюють користувачі з акаунтом.",
    en: "Only signed-in fans can create topics.",
  },
  "topics.error": {
    uk: "Не вдалося створити тему",
    en: "Could not create the topic",
  },
  "topics.loadError": {
    uk: "Не вдалося завантажити теми",
    en: "Could not load the topics",
  },
  "topics.setup": {
    uk: "Теми зберігаються в базі. Виконай sql-supabase/12-chat-topics.sql у SQL Editor.",
    en: "Topics live in the database. Run sql-supabase/12-chat-topics.sql in the SQL Editor.",
  },
  "topics.messages": { uk: "{count} повідомл.", en: "{count} msgs" },
  "topics.today": { uk: "{count} сьогодні", en: "{count} today" },
  "topics.activitySetup": {
    uk: "Лічильники активності беруться з вʼюхи. Виконай sql-supabase/15-chat-activity.sql у SQL Editor. Видно лише модераторам.",
    en: "Activity counters come from a view. Run sql-supabase/15-chat-activity.sql in the SQL Editor. Moderators only see this notice.",
  },
  "topics.mine": { uk: "Твоя тема", en: "Yours" },
  "topics.base": { uk: "Базова", en: "Built-in" },
  "topics.author": { uk: "Автор теми", en: "Started by" },
  "topics.deleteConfirm": {
    uk: "Видалити тему разом із повідомленнями?",
    en: "Delete the topic and its messages?",
  },
  "topics.count": { uk: "{count} тем", en: "{count} topics" },

  "notif.title": { uk: "Сповіщення", en: "Notifications" },
  "notif.empty": {
    uk: "Поки тихо. Тут зʼявляться лайки твоїх коментарів, відповіді в обговореннях і нові теми.",
    en: "Quiet for now. Likes on your comments, replies and new topics will show up here.",
  },
  "notif.needAuth": {
    uk: "Увійди, щоб бачити сповіщення.",
    en: "Sign in to see your notifications.",
  },
  "notif.markAll": { uk: "Прочитати всі", en: "Mark all read" },
  "notif.clear": { uk: "Прибрати прочитані", en: "Clear read" },
  "notif.unread": { uk: "{count} нових", en: "{count} new" },
  "notif.commentLike": {
    uk: "{actor} вподобав твій коментар",
    en: "{actor} liked your comment",
  },
  "notif.commentReply": {
    uk: "{actor} написав у обговоренні, де ти коментував",
    en: "{actor} posted in a discussion you commented on",
  },
  "notif.topicMessage": {
    uk: "{actor} написав у твоїй темі",
    en: "{actor} posted in your topic",
  },
  "notif.topicNew": {
    uk: "{actor} створив нову тему",
    en: "{actor} started a new topic",
  },
  "notif.system": {
    uk: "Повідомлення від команди сайту",
    en: "A message from the site team",
  },
  "notif.about": { uk: "«{subject}»", en: "“{subject}”" },
  "notif.someone": { uk: "Хтось", en: "Someone" },
  "notif.setup": {
    uk: "Сповіщення вмикає sql-supabase/13-notifications.sql.",
    en: "Notifications need sql-supabase/13-notifications.sql.",
  },
  "notif.open": { uk: "Усі сповіщення", en: "All notifications" },

  "ach.title": { uk: "Досягнення", en: "Achievements" },
  "ach.lead": {
    uk: "Рахуються з реальної активності: коментарі, чат, лайки й голосування. Окремої таблиці з нагородами немає — накрутити не вийде.",
    en: "Counted from real activity: comments, chat, likes and votes. There is no separate awards table to game.",
  },
  "ach.needAuth": {
    uk: "Увійди в акаунт, щоб бачити свій прогрес.",
    en: "Sign in to see your progress.",
  },
  "ach.score": { uk: "Очки уболівальника", en: "Fan points" },
  "ach.level": { uk: "Рівень", en: "Level" },
  "ach.done": {
    uk: "Отримано {done} з {total}",
    en: "{done} of {total} unlocked",
  },
  "ach.next": {
    uk: "До рівня «{title}» — ще {points} очок",
    en: "{points} points to reach {title}",
  },
  "ach.maxLevel": { uk: "Максимальний рівень узято", en: "Top level reached" },
  "ach.tierBronze": { uk: "Бронза", en: "Bronze" },
  "ach.tierSilver": { uk: "Срібло", en: "Silver" },
  "ach.tierGold": { uk: "Золото", en: "Gold" },
  "ach.tierPlatinum": { uk: "Платина", en: "Platinum" },
  "ach.ofMax": { uk: "з {max}", en: "of {max}" },
  "ach.showPath": { uk: "Весь шлях", en: "Show the path" },
  "ach.hidePath": { uk: "Згорнути шлях", en: "Hide the path" },
  "ach.pathHere": { uk: "Ти тут", en: "You are here" },
  "ach.pathDone": { uk: "Пройдено", en: "Cleared" },
  "ach.pathLeft": { uk: "+{points}", en: "+{points}" },
  "ach.statComments": { uk: "Коментарів", en: "Comments" },
  "ach.statChat": { uk: "Повідомлень", en: "Messages" },
  "ach.statLikesGiven": { uk: "Лайків поставлено", en: "Likes given" },
  "ach.statLikesReceived": { uk: "Лайків отримано", en: "Likes received" },
  "ach.statVotes": { uk: "Голосувань", en: "Votes" },
  "ach.statDays": { uk: "Днів із нами", en: "Days here" },
  "ach.statPredictions": { uk: "Прогнозів", en: "Predictions" },
  "ach.statPredictionsHit": { uk: "Вгадано", en: "Called right" },
  "ach.statRaceRooms": { uk: "Чатів етапів", en: "Race chats" },
  "ach.statVisited": { uk: "Етапів відкрито", en: "Rounds opened" },
  "ach.visitedHint": {
    uk: "Відкриті сторінки етапів рахуються в цьому браузері: писати їх у базу нікуди, окремої таблиці переглядів немає. Інший пристрій — свій лічильник.",
    en: "Opened race pages are counted in this browser: there is nowhere to store them, no views table exists. Another device keeps its own count.",
  },
  "chat.loadError": {
    uk: "Чат не завантажився. Виконай sql-supabase/04-chat-messages.sql.",
    en: "Chat failed to load. Run sql-supabase/04-chat-messages.sql.",
  },
  "chat.sendError": {
    uk: "Повідомлення не надіслано. Перевір політики RLS.",
    en: "Message was not sent. Check the RLS policies.",
  },
  "chat.you": { uk: "Ти", en: "You" },
  "chat.missing": {
    uk: "Чат запрацює після підключення Supabase: ключі в .env.local і SQL із sql-supabase.",
    en: "The chat starts working once Supabase is connected: keys in .env.local and the SQL from sql-supabase.",
  },
  "community.rule1Title": {
    uk: "Повага до суперників",
    en: "Respect your rivals",
  },
  "community.rule1Text": {
    uk: "Сперечатися про стратегії можна, переходити на особистості — ні.",
    en: "Argue about strategy all you like; personal attacks are out.",
  },
  "community.rule2Title": {
    uk: "Свої повідомлення — свої",
    en: "Your posts are yours",
  },
  "community.rule2Text": {
    uk: "Правила RLS дозволяють редагувати й видаляти лише власні записи; чужі прибирає лише модератор.",
    en: "RLS lets you edit and delete only your own records; moderators handle the rest.",
  },
  "community.rule3Title": { uk: "Живий ефір", en: "Live broadcast" },
  "community.rule3Text": {
    uk: "Нові повідомлення прилітають через Realtime без перезавантаження сторінки.",
    en: "New messages arrive over Realtime without a page reload.",
  },
  "community.whoSupports": { uk: "Хто тут уболіває", en: "Who supports whom" },

  "auth.loginTitle": { uk: "Вхід у падок", en: "Sign in to the paddock" },
  "auth.registerTitle": { uk: "Реєстрація", en: "Create an account" },
  "auth.loginLead": {
    uk: "Введи дані акаунта, щоб коментувати новини та писати в чат.",
    en: "Enter your credentials to comment on news and post in the chat.",
  },
  "auth.registerLead": {
    uk: "Створи акаунт: коментарі, реакції та спільний чат уболівальників.",
    en: "Create an account for comments, reactions and the fan chat.",
  },
  "auth.name": { uk: "Ім'я у спільноті", en: "Community name" },
  "auth.namePlaceholder": { uk: "Пілот Іваненко", en: "Racer Smith" },
  "auth.email": { uk: "Пошта", en: "Email" },
  "auth.password": { uk: "Пароль", en: "Password" },
  "auth.passwordHint": {
    uk: "мінімум 6 символів",
    en: "at least 6 characters",
  },
  "auth.team": { uk: "За кого вболіваєш", en: "Who do you support" },
  "auth.submitLogin": { uk: "Увійти", en: "Sign in" },
  "auth.submitRegister": { uk: "Створити акаунт", en: "Create account" },
  "auth.noAccount": { uk: "Немає акаунта?", en: "No account yet?" },
  "auth.hasAccount": { uk: "Вже з нами?", en: "Already with us?" },
  "auth.confirmEmail": {
    uk: "Акаунт створено. Підтверди пошту за посиланням із листа й повертайся на трасу.",
    en: "Account created. Confirm your email via the link we sent and come back to the track.",
  },
  "auth.loginFailed": {
    uk: "Не вдалося увійти: перевір пошту та пароль.",
    en: "Sign-in failed: check your email and password.",
  },
  "auth.notConfigured": {
    uk: "Supabase не підключено: заповни NEXT_PUBLIC_SUPABASE_URL і NEXT_PUBLIC_SUPABASE_ANON_KEY у .env.local.",
    en: "Supabase is not connected: fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
  },
  "auth.signUpFailed": {
    uk: "Не вдалося створити акаунт.",
    en: "The account could not be created.",
  },
  "auth.notConfirmed": {
    uk: "Пошту ще не підтверджено — перевір лист від Supabase (і теку «Спам»).",
    en: "This email is not confirmed yet — check the message from Supabase (and the spam folder).",
  },
  "auth.resend": {
    uk: "Надіслати лист ще раз",
    en: "Send the confirmation email again",
  },
  "auth.resendDone": {
    uk: "Лист надіслано. Перейди за посиланням із нього і повертайся до входу.",
    en: "The email is on its way. Follow the link in it and come back to sign in.",
  },
  "auth.resendFailed": {
    uk: "Лист не надіслано.",
    en: "The email was not sent.",
  },
  "auth.remember": { uk: "Запам'ятати мене", en: "Remember me" },
  "auth.rememberHint": {
    uk: "Вимкни на чужому комп'ютері: тоді вхід зникне разом із закритою вкладкою.",
    en: "Turn this off on a shared computer: the session then ends when you close the tab.",
  },
  "auth.sideKicker": { uk: "Спільнота Апекс", en: "The Apex community" },
  "auth.sideTitle": {
    uk: "Коментуй гонки разом із тими, хто не спить заради кваліфікації",
    en: "Comment on races with people who stay up for qualifying",
  },

  "profile.kicker": { uk: "Особистий бокс", en: "Your garage" },
  "profile.title": { uk: "Профіль", en: "Profile" },
  "profile.favoriteTeam": { uk: "Улюблена команда", en: "Favourite team" },
  "profile.favoriteDriver": { uk: "Улюблений пілот", en: "Favourite driver" },
  "profile.noDriver": { uk: "Не обрано", en: "Not picked" },
  "profile.driverSetup": {
    uk: "Колонки favorite_driver ще немає. Виконай sql-supabase/14-favorite-driver.sql у SQL Editor. Видно лише модераторам.",
    en: "The favorite_driver column is missing. Run sql-supabase/14-favorite-driver.sql in the SQL Editor. Moderators only see this notice.",
  },
  "profile.about": { uk: "Про себе", en: "About you" },
  "profile.aboutPlaceholder": {
    uk: "З якого року дивишся Формулу 1?",
    en: "Since when have you followed Formula 1?",
  },
  "profile.myComments": { uk: "Мої коментарі", en: "My comments" },
  "profile.openNews": { uk: "До новини", en: "Open the story" },
  "profile.openSource": { uk: "Оригінал", en: "Original" },
  "profile.newsGone": { uk: "Новина без назви", en: "Untitled story" },
  "profile.noComments": {
    uk: "Поки жодного коментаря. Відкрий будь-яку новину й напиши першу думку.",
    en: "No comments yet. Open any story and share your first thought.",
  },
  "profile.needAuth": {
    uk: "Профіль доступний після входу.",
    en: "The profile is available after signing in.",
  },
  "profile.saveError": {
    uk: "Профіль не збережено.",
    en: "The profile was not saved.",
  },
  "profile.role": { uk: "Роль", en: "Role" },

  "summary.title": { uk: "Твій сезон", en: "Your season" },
  "summary.predictions": { uk: "Прогнозів", en: "Predictions" },
  "summary.accuracy": { uk: "Влучність", en: "Accuracy" },
  "summary.accuracyHint": {
    uk: "{correct} із {resolved} зіграних",
    en: "{correct} of {resolved} settled",
  },
  "summary.history": { uk: "Ставки по етапах", en: "Round by round" },
  "summary.pending": { uk: "Ще попереду", en: "Not run yet" },
  "summary.hit": { uk: "Влучив", en: "Called it" },
  "summary.miss": { uk: "Мимо", en: "Missed" },
  "summary.empty": {
    uk: "Жодного прогнозу поки немає.",
    en: "No predictions yet.",
  },
  "summary.emptyCta": {
    uk: "Зробити перший",
    en: "Make your first one",
  },

  "role.guest": { uk: "Гість", en: "Guest" },
  "role.user": { uk: "Уболівальник", en: "Fan" },
  "role.admin": { uk: "Модератор", en: "Moderator" },

  "admin.kicker": { uk: "Тільки для модераторів", en: "Moderators only" },
  "admin.title": { uk: "Модерація", en: "Moderation" },
  "admin.lead": {
    uk: "Останні коментарі та повідомлення чату. Видалення доступне завдяки ролі admin у політиках RLS.",
    en: "Latest comments and chat messages. Deletion is allowed by the admin role in the RLS policies.",
  },
  "admin.denied": {
    uk: "Розділ доступний лише акаунтам з роллю admin.",
    en: "This section is available only to accounts with the admin role.",
  },
  "admin.comments": { uk: "Коментарі", en: "Comments" },
  "admin.chat": { uk: "Чат", en: "Chat" },
  "admin.users": { uk: "Користувачі", en: "Users" },
  "admin.makeAdmin": { uk: "Зробити модератором", en: "Make moderator" },
  "admin.makeUser": { uk: "Зняти модератора", en: "Revoke moderator" },
  "results.title": { uk: "Результати етапів", en: "Race results" },
  "results.lead": {
    uk: "Якщо підсумок гонки вже відомий, а джерело його ще не віддало — введи класифікацію руками. Ручна правка головніша за дані з API; коли джерело нарешті оновиться, сайт покаже розбіжність, а не мовчки перезапише твою роботу.",
    en: "If a result is already known but the source has not published it yet, enter the classification by hand. A manual entry outranks the API; when the source catches up the site flags the difference instead of silently overwriting your work.",
  },
  "results.round": { uk: "Етап", en: "Round" },
  "results.status": { uk: "Статус", en: "Status" },
  "results.fillPoints": {
    uk: "Проставити очки за місцями",
    en: "Fill points from positions",
  },
  "results.saved": {
    uk: "Збережено — сайт уже показує ці дані.",
    en: "Saved — the site is already showing this.",
  },
  "results.saveError": { uk: "Не вдалося зберегти.", en: "Could not save." },
  "results.drop": {
    uk: "Прибрати ручну правку",
    en: "Remove the manual entry",
  },
  "results.dropped": {
    uk: "Правку прибрано, повернулись дані джерела.",
    en: "The manual entry is gone; source data is back.",
  },
  "results.dropError": {
    uk: "Не вдалося прибрати правку.",
    en: "Could not remove the entry.",
  },
  "results.conflict": {
    uk: "Джерело віддає інший результат — звір і виріши, що лишити",
    en: "The source reports a different result — compare and decide",
  },
  "admin.empty": { uk: "Порожньо.", en: "Nothing here." },

  "lab.button": { uk: "Лабораторія", en: "Lab" },
  "lab.title": { uk: "Лабораторія", en: "Design lab" },
  "lab.subtitle": {
    uk: "Кольори, шрифт і швидкість анімацій сайту. Зміни видно одразу, «Зберегти» записує їх у локальну SQLite.",
    en: "Site colours, type and animation speed. Changes apply instantly; Save writes them to the local SQLite database.",
  },
  "lab.tabColors": { uk: "Кольори", en: "Colours" },
  "lab.tabUi": { uk: "Інтерфейс", en: "Interface" },
  "lab.tabVideos": { uk: "Відео", en: "Videos" },
  "lab.tabPhotos": { uk: "Фото", en: "Photos" },
  "lab.tabMotion": { uk: "Анімації", en: "Motion" },
  "lab.tabPresets": { uk: "Пресети", en: "Presets" },
  "lab.colorRed": { uk: "Основний акцент", en: "Primary accent" },
  "lab.colorRedDeep": { uk: "Темний акцент", en: "Deep accent" },
  "lab.colorAccent": { uk: "Світлий акцент", en: "Light accent" },
  "lab.colorCarbon": { uk: "Тло сторінки", en: "Page background" },
  "lab.colorSurface": { uk: "Тло поп-апів", en: "Pop-up background" },
  "lab.colorInk": { uk: "Тло елементів", en: "Element background" },
  "lab.fontFamily": { uk: "Гарнітура", en: "Font family" },
  "lab.fontSans": { uk: "Без засічок", en: "Sans" },
  "lab.fontCondensed": { uk: "Вузький", en: "Condensed" },
  "lab.fontSerif": { uk: "З засічками", en: "Serif" },
  "lab.fontMono": { uk: "Моноширинний", en: "Mono" },
  "lab.fontScale": { uk: "Масштаб тексту", en: "Text scale" },
  "lab.typeNote": {
    uk: "Масштаб змінює базовий розмір шрифта на html — разом із ним пропорційно їдуть усі rem-розміри сайту.",
    en: "The scale changes the root font size on html, so every rem-based size on the site follows proportionally.",
  },
  "lab.motionEnabled": { uk: "Анімації увімкнено", en: "Animations on" },
  "lab.motionSpeed": { uk: "Швидкість", en: "Speed" },
  "lab.motionNote": {
    uk: "Швидкість — множник тривалості всіх CSS-кейфреймів. Вимкнення глушить і анімації, і переходи (як prefers-reduced-motion).",
    en: "Speed multiplies the duration of every CSS keyframe. Turning motion off kills animations and transitions, like prefers-reduced-motion.",
  },
  "lab.presetsBase": { uk: "Базові", en: "Base" },
  "lab.presetsTeams": { uk: "Кольори команд", en: "Team colours" },
  "lab.presetClassic": { uk: "Класика Формули 1", en: "Formula 1 classic" },
  "lab.presetScuderia": { uk: "Скудерія", en: "Scuderia" },
  "lab.presetPapaya": { uk: "Папая", en: "Papaya" },
  "lab.presetMidnight": { uk: "Опівночі", en: "Midnight" },
  "lab.presetPetronas": { uk: "Петронас", en: "Petronas" },
  "lab.sectionAccents": { uk: "Акценти", en: "Accents" },
  "lab.sectionSurfaces": { uk: "Поверхні", en: "Surfaces" },
  "lab.sectionSkin": { uk: "Подача", en: "Presentation" },
  "lab.sectionType": { uk: "Типографіка", en: "Typography" },
  "lab.skin": { uk: "Стиль інтерфейсу", en: "Interface style" },
  "lab.skinVivid": { uk: "Яскравий", en: "Vivid" },
  "lab.skinMature": { uk: "Стриманий", en: "Restrained" },
  "lab.skinNote": {
    uk: "Стриманий режим тисне заокруглення, знімає надважкі накреслення й курсив, прибирає світлові ефекти та розгінні анімації — сайт починає читатися як діловий, а не як промо.",
    en: "The restrained mode tightens corners, drops the heaviest weights and italics, kills the glow effects and the racing entrance animations — the site starts reading as a business page rather than a promo.",
  },
  "lab.videosCount": {
    uk: "Роликів: {total} · змінено: {changed}",
    en: "Clips: {total} · overridden: {changed}",
  },
  "lab.videoFilter": {
    uk: "Фільтр: етап, країна, назва",
    en: "Filter: round, country, title",
  },
  "lab.videoReset": {
    uk: "Повернути типове посилання",
    en: "Restore the default link",
  },
  "lab.videoNote": {
    uk: "Список показує ролики ПОТОЧНОЇ мови інтерфейсу — перемкни мову, щоб правити другу добірку. Порожнє поле = типове посилання (сіре під полем). Приймається будь-який YouTube-URL, id витягується сам.",
    en: "The list shows the clips for the CURRENT interface language — switch the language to edit the other set. An empty field means the default link (grey text under the field). Any YouTube URL works; the id is extracted automatically.",
  },
  "lab.statusClean": { uk: "Змін немає", en: "No changes" },
  "lab.statusDirty": { uk: "Є незбережені зміни", en: "Unsaved changes" },
  "lab.statusSaving": { uk: "Зберігаємо...", en: "Saving..." },
  "lab.statusSaved": { uk: "Записано в SQLite", en: "Written to SQLite" },
  "lab.presetBusiness": { uk: "Діловий", en: "Business" },
  "lab.sectionShape": { uk: "Форма", en: "Shape" },
  "lab.sectionMedia": { uk: "Зображення", en: "Imagery" },
  "lab.sectionTeams": { uk: "Команди", en: "Teams" },
  "lab.sectionDrivers": { uk: "Пілоти", en: "Drivers" },
  "lab.radiusScale": { uk: "Заокруглення карток", en: "Card corners" },
  "lab.buttonShape": { uk: "Форма кнопок", en: "Button shape" },
  "lab.btnPill": { uk: "Капсула", en: "Pill" },
  "lab.btnSoft": { uk: "Мʼяка", en: "Soft" },
  "lab.btnSquare": { uk: "Прямокутна", en: "Square" },
  "lab.buttonCaps": { uk: "КАПСОМ на кнопках", en: "Uppercase buttons" },
  "lab.imageSaturation": { uk: "Насиченість фото", en: "Photo saturation" },
  "lab.shapeNote": {
    uk: "Заокруглення множиться на базові значення Tailwind, тому 0 дає повністю прямі кути, а 1,6 — підкреслено круглі картки.",
    en: "The corner value multiplies Tailwind's base radii: 0 gives fully square corners, 1.6 gives deliberately round cards.",
  },
  "lab.photosCount": {
    uk: "Слотів: {total} · змінено: {changed}",
    en: "Slots: {total} · overridden: {changed}",
  },
  "lab.photoFilter": {
    uk: "Фільтр: команда або пілот",
    en: "Filter: team or driver",
  },
  "lab.photoReset": {
    uk: "Повернути типове фото",
    en: "Restore the default photo",
  },
  "lab.photoNone": {
    uk: "фото немає — показується плашка",
    en: "no photo — a plate is shown",
  },
  "lab.photoNote": {
    uk: "Порожнє поле = штатне фото з public/f1. Де фото немає (Cadillac і пілоти без знімка), показується плашка з кольором команди — випадкові чужі знімки більше не підставляються.",
    en: "An empty field means the bundled photo from public/f1. Where there is none (Cadillac and drivers without a shot) a team-coloured plate is shown — random unrelated photos are no longer substituted.",
  },
  "lab.reset": { uk: "Скинути до типових", en: "Reset to defaults" },

  "footer.about": {
    uk: "Незалежний фан-портал про Формулу 1: жива стрічка новин, положення в чемпіонаті {season}, календар етапів і спільнота вболівальників. Проєкт не пов'язаний з Formula One World Championship Limited.",
    en: "An independent Formula 1 fan portal: live news, {season} championship standings, the race calendar and a fan community. Not affiliated with Formula One World Championship Limited.",
  },
  "footer.sections": { uk: "Розділи", en: "Sections" },
  "footer.sources": { uk: "Джерела", en: "Sources" },
  "footer.sourceNews": {
    uk: "Стрічка новин: Sky Sports, Formula1.com, Motorsport.com, Autosport, RaceFans",
    en: "News feed: Sky Sports, Formula1.com, Motorsport.com, Autosport, RaceFans",
  },
  "footer.sourcePhotos": {
    uk: "Фото пілотів і болідів: Wikimedia Commons (CC BY / CC BY-SA)",
    en: "Driver and car photos: Wikimedia Commons (CC BY / CC BY-SA)",
  },
  "footer.sourceAuth": {
    uk: "Акаунти й обговорення: Supabase",
    en: "Accounts and discussions: Supabase",
  },
  "footer.rights": {
    uk: "© {season} Апекс. Фан-проєкт для любителів перегонів.",
    en: "© {season} Apex. A fan project for racing lovers.",
  },
} as const satisfies Record<string, Entry>;

export type DictKey = keyof typeof DICT;

export function t(
  lang: Lang,
  key: DictKey,
  vars?: Record<string, string | number>,
): string {
  const entry = DICT[key] as Entry;
  let value = entry?.[lang] ?? entry?.[DEFAULT_LANG] ?? key;
  if (vars) {
    for (const [name, replacement] of Object.entries(vars)) {
      value = value.replaceAll(`{${name}}`, String(replacement));
    }
  }
  return value;
}

export function normalizeLang(value: string | undefined | null): Lang {
  return LANGS.includes(value as Lang) ? (value as Lang) : DEFAULT_LANG;
}
