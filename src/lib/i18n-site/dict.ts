export const LANGS = ["uk", "en"] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = "uk";

export const LANG_LABELS: Record<Lang, { short: string; full: string; flag: string }> = {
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
  "nav.menu": { uk: "Меню", en: "Menu" },

  "common.close": { uk: "Закрити", en: "Close" },
  "common.loading": { uk: "Завантажуємо...", en: "Loading..." },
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

  "hero.badge": { uk: "Сезон {season} · етап {done} з {total}", en: "Season {season} · round {done} of {total}" },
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
  "hero.nextRound": { uk: "Наступний етап · раунд {round}", en: "Next race · round {round}" },

  "countdown.title": { uk: "До старту вікенду", en: "Until the weekend starts" },
  "countdown.firstSession": { uk: "До першої сесії", en: "Until the first session" },
  "countdown.days": { uk: "днів", en: "days" },
  "countdown.hours": { uk: "годин", en: "hours" },
  "countdown.minutes": { uk: "хвилин", en: "minutes" },
  "countdown.seconds": { uk: "секунд", en: "seconds" },

  "home.newsKicker": { uk: "Жива стрічка", en: "Live feed" },
  "home.newsTitle": { uk: "Що відбувається в падоку", en: "What is happening in the paddock" },
  "home.newsLead": {
    uk: "Новини підтягуються автоматично зі Sky Sports, Formula1.com, Motorsport.com, Autosport і RaceFans та оновлюються кожні 15 хвилин. Клік по картці відкриває поп-ап із реакціями та коментарями.",
    en: "News is pulled automatically from Sky Sports, Formula1.com, Motorsport.com, Autosport and RaceFans, refreshed every 15 minutes. Click a card to open a pop-up with reactions and comments.",
  },
  "home.allNews": { uk: "Усі новини", en: "All news" },
  "home.championship": { uk: "Чемпіонат {season}", en: "{season} championship" },
  "home.standingsTitle": { uk: "Особистий залік після {done} етапів", en: "Drivers' standings after {done} rounds" },
  "home.standingsLead": { uk: "Дані станом на {date}, після Гран-прі Нідерландів.", en: "Data as of {date}, after the Dutch Grand Prix." },
  "home.fullTable": { uk: "Повна таблиця та Кубок конструкторів", en: "Full table and the Constructors' Cup" },
  "home.upcoming": { uk: "Найближчі етапи", en: "Upcoming rounds" },
  "home.calendarTitle": { uk: "Календар", en: "Calendar" },
  "home.wholeSeason": { uk: "Весь сезон із {count} етапів", en: "All {count} rounds of the season" },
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

  "news.kicker": { uk: "Стрічка оновлюється кожні 15 хвилин", en: "The feed refreshes every 15 minutes" },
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
  "news.searchPlaceholder": { uk: "Ферстаппен, Монца, регламент...", en: "Verstappen, Monza, regulations..." },
  "news.found": { uk: "Знайдено матеріалів:", en: "Stories found:" },
  "news.empty": { uk: "За цим запитом нічого немає. Скинь фільтри й спробуй ще раз.", en: "Nothing matches this query. Reset the filters and try again." },
  "news.viewGrid": { uk: "Сіткою", en: "Grid" },
  "news.viewList": { uk: "Списком", en: "List" },
  "news.readSource": { uk: "Читати в джерелі", en: "Read at the source" },
  "news.fresh": { uk: "свіже", en: "fresh" },

  "comments.title": { uk: "Обговорення", en: "Discussion" },
  "comments.placeholder": { uk: "Що думаєш про цю новину?", en: "What do you make of this story?" },
  "comments.empty": { uk: "Поки тихо, як у падоку перед кваліфікацією. Будь першим.", en: "As quiet as the paddock before qualifying. Be the first." },
  "comments.loading": { uk: "Завантажуємо обговорення...", en: "Loading the discussion..." },
  "comments.needAuth": { uk: "Увійди або зареєструйся, щоб коментувати.", en: "Sign in or sign up to comment." },
  "comments.loadError": { uk: "Не вдалося завантажити коментарі. Перевір SQL із sql-supabase.", en: "Could not load comments. Check the SQL from sql-supabase." },
  "comments.sendError": { uk: "Коментар не надіслано. Перевір політики RLS.", en: "The comment was not sent. Check the RLS policies." },
  "comments.deletedByAdmin": { uk: "Видалити як модератор", en: "Delete as moderator" },

  "reactions.needAuth": { uk: "Увійди, щоб реагувати", en: "Sign in to react" },
  "reactions.fire": { uk: "Вогонь", en: "Fire" },
  "reactions.clap": { uk: "Респект", en: "Respect" },
  "reactions.wow": { uk: "Оце так", en: "Wow" },
  "reactions.angry": { uk: "Обурливо", en: "Outrageous" },

  "standings.kicker": { uk: "Сезон {season} · {done} з {total} етапів", en: "Season {season} · {done} of {total} rounds" },
  "standings.title": { uk: "Положення в чемпіонаті", en: "Championship standings" },
  "standings.lead": {
    uk: "Дані після Гран-прі Нідерландів ({date}). В особистому заліку показано топ-10 пілотів, у Кубку конструкторів — усі команди.",
    en: "Data after the Dutch Grand Prix ({date}). The drivers' table shows the top 10; the constructors' table shows every team.",
  },
  "standings.drivers": { uk: "Особистий залік", en: "Drivers" },
  "standings.teams": { uk: "Кубок конструкторів", en: "Constructors" },
  "standings.filterTeam": { uk: "Фільтр за командою", en: "Filter by team" },
  "standings.allTeams": { uk: "Усі команди", en: "All teams" },

  "calendar.kicker": { uk: "{count} етапів · {sprints} спринти", en: "{count} rounds · {sprints} sprints" },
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
  "calendar.tabResults": { uk: "Результати Гран-прі", en: "Grand Prix results" },
  "calendar.tabHighlights": { uk: "Цікаві моменти", en: "Highlights" },
  "calendar.podium": { uk: "Подіум", en: "Podium" },
  "calendar.pole": { uk: "Поул", en: "Pole" },
  "calendar.fastestLap": { uk: "Найшвидше коло", en: "Fastest lap" },
  "calendar.laps": { uk: "Кіл", en: "Laps" },
  "calendar.resultsSoon": {
    uk: "Етап ще попереду — результати з'являться одразу після картатого прапора.",
    en: "This round has not run yet — results appear right after the chequered flag.",
  },
  "calendar.highlightSeason": { uk: "Сезон {season}", en: "{season} season" },
  "calendar.highlightClassic": { uk: "Класика траси", en: "Circuit classics" },
  "calendar.watch": { uk: "Дивитися", en: "Watch" },
  "calendar.highlightsNote": {
    uk: "Відео відкриваються пошуком на офіційному YouTube-каналі Formula 1.",
    en: "Videos open as a search on the official Formula 1 YouTube channel.",
  },

  "teams.kicker": { uk: "{count} команд на стартовій решітці", en: "{count} teams on the grid" },
  "teams.title": { uk: "Команди", en: "Teams" },
  "teams.lead": {
    uk: "Клікни по картці — відкриється поп-ап зі складом, базою та очками в Кубку конструкторів.",
    en: "Click a card for a pop-up with the line-up, base and constructors' points.",
  },
  "teams.constructorPoints": { uk: "Очки конструкторів", en: "Constructors' points" },
  "teams.position": { uk: "Позиція {pos} в Кубку конструкторів", en: "P{pos} in the Constructors' Championship" },
  "teams.base": { uk: "База", en: "Base" },
  "teams.principal": { uk: "Керівник", en: "Team principal" },
  "teams.roster": { uk: "Склад команди", en: "Line-up" },
  "teams.noRoster": { uk: "Склад команди на цей етап уточнюється.", en: "The line-up for this round is still to be confirmed." },

  "community.kicker": { uk: "Падок відкрито", en: "The paddock is open" },
  "community.title": { uk: "Спільнота", en: "Community" },
  "community.lead": {
    uk: "Спільний чат для тих, хто дивиться кваліфікації вночі. Коментарі до конкретних новин — у поп-ап картках розділу «Новини».",
    en: "A shared chat for people who watch qualifying at night. Comments on individual stories live in the pop-up cards under News.",
  },
  "chat.title": { uk: "Падок · спільний чат", en: "Paddock · shared chat" },
  "chat.messages": { uk: "повідомлень", en: "messages" },
  "chat.connecting": { uk: "Підключаємось до каналу...", en: "Connecting to the channel..." },
  "chat.empty": { uk: "Поки ніхто не написав. Почни розмову про останній етап.", en: "Nobody has written yet. Start a conversation about the last race." },
  "chat.placeholder": { uk: "Написати в падок...", en: "Write to the paddock..." },
  "chat.needAuth": { uk: "Увійди в акаунт, щоб писати в чат.", en: "Sign in to post in the chat." },
  "chat.loadError": { uk: "Чат не завантажився. Виконай sql-supabase/04-chat-messages.sql.", en: "Chat failed to load. Run sql-supabase/04-chat-messages.sql." },
  "chat.sendError": { uk: "Повідомлення не надіслано. Перевір політики RLS.", en: "Message was not sent. Check the RLS policies." },
  "chat.you": { uk: "Ти", en: "You" },
  "chat.missing": {
    uk: "Чат запрацює після підключення Supabase: ключі в .env.local і SQL із sql-supabase.",
    en: "The chat starts working once Supabase is connected: keys in .env.local and the SQL from sql-supabase.",
  },
  "community.rule1Title": { uk: "Повага до суперників", en: "Respect your rivals" },
  "community.rule1Text": { uk: "Сперечатися про стратегії можна, переходити на особистості — ні.", en: "Argue about strategy all you like; personal attacks are out." },
  "community.rule2Title": { uk: "Свої повідомлення — свої", en: "Your posts are yours" },
  "community.rule2Text": { uk: "Правила RLS дозволяють редагувати й видаляти лише власні записи; чужі прибирає лише модератор.", en: "RLS lets you edit and delete only your own records; moderators handle the rest." },
  "community.rule3Title": { uk: "Живий ефір", en: "Live broadcast" },
  "community.rule3Text": { uk: "Нові повідомлення прилітають через Realtime без перезавантаження сторінки.", en: "New messages arrive over Realtime without a page reload." },
  "community.whoSupports": { uk: "Хто тут уболіває", en: "Who supports whom" },

  "auth.loginTitle": { uk: "Вхід у падок", en: "Sign in to the paddock" },
  "auth.registerTitle": { uk: "Реєстрація", en: "Create an account" },
  "auth.loginLead": { uk: "Введи дані акаунта, щоб коментувати новини та писати в чат.", en: "Enter your credentials to comment on news and post in the chat." },
  "auth.registerLead": { uk: "Створи акаунт: коментарі, реакції та спільний чат уболівальників.", en: "Create an account for comments, reactions and the fan chat." },
  "auth.name": { uk: "Ім'я у спільноті", en: "Community name" },
  "auth.namePlaceholder": { uk: "Пілот Іваненко", en: "Racer Smith" },
  "auth.email": { uk: "Пошта", en: "Email" },
  "auth.password": { uk: "Пароль", en: "Password" },
  "auth.passwordHint": { uk: "мінімум 6 символів", en: "at least 6 characters" },
  "auth.team": { uk: "За кого вболіваєш", en: "Who do you support" },
  "auth.submitLogin": { uk: "Увійти", en: "Sign in" },
  "auth.submitRegister": { uk: "Створити акаунт", en: "Create account" },
  "auth.noAccount": { uk: "Немає акаунта?", en: "No account yet?" },
  "auth.hasAccount": { uk: "Вже з нами?", en: "Already with us?" },
  "auth.confirmEmail": { uk: "Акаунт створено. Підтверди пошту за посиланням із листа й повертайся на трасу.", en: "Account created. Confirm your email via the link we sent and come back to the track." },
  "auth.loginFailed": { uk: "Не вдалося увійти: перевір пошту та пароль.", en: "Sign-in failed: check your email and password." },
  "auth.notConfigured": {
    uk: "Supabase не підключено: заповни NEXT_PUBLIC_SUPABASE_URL і NEXT_PUBLIC_SUPABASE_ANON_KEY у .env.local.",
    en: "Supabase is not connected: fill NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env.local.",
  },
  "auth.sideKicker": { uk: "Спільнота Апекс", en: "The Apex community" },
  "auth.sideTitle": {
    uk: "Коментуй гонки разом із тими, хто не спить заради кваліфікації",
    en: "Comment on races with people who stay up for qualifying",
  },

  "profile.kicker": { uk: "Особистий бокс", en: "Your garage" },
  "profile.title": { uk: "Профіль", en: "Profile" },
  "profile.favoriteTeam": { uk: "Улюблена команда", en: "Favourite team" },
  "profile.about": { uk: "Про себе", en: "About you" },
  "profile.aboutPlaceholder": { uk: "З якого року дивишся Формулу 1?", en: "Since when have you followed Formula 1?" },
  "profile.myComments": { uk: "Мої коментарі", en: "My comments" },
  "profile.noComments": { uk: "Поки жодного коментаря. Відкрий будь-яку новину й напиши першу думку.", en: "No comments yet. Open any story and share your first thought." },
  "profile.needAuth": { uk: "Профіль доступний після входу.", en: "The profile is available after signing in." },
  "profile.role": { uk: "Роль", en: "Role" },

  "role.guest": { uk: "Гість", en: "Guest" },
  "role.user": { uk: "Уболівальник", en: "Fan" },
  "role.admin": { uk: "Модератор", en: "Moderator" },

  "admin.kicker": { uk: "Тільки для модераторів", en: "Moderators only" },
  "admin.title": { uk: "Модерація", en: "Moderation" },
  "admin.lead": {
    uk: "Останні коментарі та повідомлення чату. Видалення доступне завдяки ролі admin у політиках RLS.",
    en: "Latest comments and chat messages. Deletion is allowed by the admin role in the RLS policies.",
  },
  "admin.denied": { uk: "Розділ доступний лише акаунтам з роллю admin.", en: "This section is available only to accounts with the admin role." },
  "admin.comments": { uk: "Коментарі", en: "Comments" },
  "admin.chat": { uk: "Чат", en: "Chat" },
  "admin.users": { uk: "Користувачі", en: "Users" },
  "admin.makeAdmin": { uk: "Зробити модератором", en: "Make moderator" },
  "admin.makeUser": { uk: "Зняти модератора", en: "Revoke moderator" },
  "admin.empty": { uk: "Порожньо.", en: "Nothing here." },

  "lab.button": { uk: "Лабораторія", en: "Lab" },
  "lab.title": { uk: "Лабораторія", en: "Design lab" },
  "lab.subtitle": {
    uk: "Кольори, шрифт і швидкість анімацій сайту. Зміни видно одразу, «Зберегти» записує їх у локальну SQLite.",
    en: "Site colours, type and animation speed. Changes apply instantly; Save writes them to the local SQLite database.",
  },
  "lab.tabColors": { uk: "Кольори", en: "Colours" },
  "lab.tabType": { uk: "Шрифт", en: "Type" },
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
  "lab.presetClassic": { uk: "Класика Формули 1", en: "Formula 1 classic" },
  "lab.presetScuderia": { uk: "Скудерія", en: "Scuderia" },
  "lab.presetPapaya": { uk: "Папая", en: "Papaya" },
  "lab.presetMidnight": { uk: "Опівночі", en: "Midnight" },
  "lab.presetPetronas": { uk: "Петронас", en: "Petronas" },
  "lab.reset": { uk: "Скинути до типових", en: "Reset to defaults" },

  "footer.about": {
    uk: "Незалежний фан-портал про Формулу 1: жива стрічка новин, положення в чемпіонаті {season}, календар етапів і спільнота вболівальників. Проєкт не пов'язаний з Formula One World Championship Limited.",
    en: "An independent Formula 1 fan portal: live news, {season} championship standings, the race calendar and a fan community. Not affiliated with Formula One World Championship Limited.",
  },
  "footer.sections": { uk: "Розділи", en: "Sections" },
  "footer.sources": { uk: "Джерела", en: "Sources" },
  "footer.sourceNews": { uk: "Стрічка новин: Sky Sports, Formula1.com, Motorsport.com, Autosport, RaceFans", en: "News feed: Sky Sports, Formula1.com, Motorsport.com, Autosport, RaceFans" },
  "footer.sourcePhotos": { uk: "Фото пілотів і болідів: Wikimedia Commons (CC BY / CC BY-SA)", en: "Driver and car photos: Wikimedia Commons (CC BY / CC BY-SA)" },
  "footer.sourceAuth": { uk: "Акаунти й обговорення: Supabase", en: "Accounts and discussions: Supabase" },
  "footer.rights": { uk: "© {season} Апекс. Фан-проєкт для любителів перегонів.", en: "© {season} Apex. A fan project for racing lovers." },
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
