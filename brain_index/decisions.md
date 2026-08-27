# Решения и контекст — почему так сделано

Этот файл содержит контекст, которого нет в коде. Читать перед изменением архитектурных решений.

---

## Локализация

### Почему SQLite multi-db, а не JSON/next-international/next-intl

- **Масштабируется на 100+ языков без bundle bloat.** Каждый перевод подгружается из `.db` only по запросу серверного компонента, не сериализуется в client bundle.
- **Drop-in модули.** Нишевые `.db` (`niche-saas-software.db`, `niche-restaurant.db`...) копируются в `src/data/modules/` без правки кода — активируются через `UPDATE modules SET enabled=1` в `settings.db`.
- **Extension slot.** `translations-additional.db` всегда побеждает в merge order — позволяет проекту переопределять любой ключ из библиотеки без форка.
- **Single source of truth.** Рантайм, модули и SQL-пайплайн живут в скилле `epic-sqlite-i18n-vercel`. Этот шаблон — потребитель: держит только готовые `.db` + runtime, всё остальное берёт из скилла.

Полная архитектура — скилл `epic-sqlite-i18n-vercel` (глобально в `~/.claude/skills/`).

### Vercel или VPS — два парных скилла

Локализация одинаковая, но рантайм деплоя разный — поэтому два самодостаточных скилла (выбор по таргету, не флагом):

- **`epic-sqlite-i18n-vercel`** — Vercel / AWS Lambda (read-only FS). `db.ts` копирует `.db` в `/tmp` при первом запросе; нужен `outputFileTracingIncludes`. **Этот шаблон по умолчанию под него.**
- **`epic-sqlite-i18n-vps`** — VPS / Docker / self-hosted (writable FS). `db.ts` читает `.db` напрямую (быстрее cold start), `next.config` без tracing, плюс hot-swap `.db` без редеплоя (`hot-swap-db.sh` + `invalidate()`).

Содержимое (архитектура, SQL-пайплайн, тулинг, нишевые модули, troubleshooting) у обоих идентично. Переезд Vercel→VPS = подменить `db.ts` + `next.config` из vps-скилла. Два скилла, а не флаг — лучше авто-триггерятся у Claude и у каждого свой оптимальный `next.config`.

### Почему RU как default

Этот шаблон ориентирован на RU-проекты. `DEFAULT_LOCALE = "ru"` в middleware + `DEFAULTS.fallback_language = "ru"` в `src/lib/i18n/config.ts` + `default_currency = "RUB"` + позиция символа `"after"` (₽ после числа: `1 000 ₽`).

Если делаешь EN-первый проект — поменять оба места + `sql-local/01-...sql` (активировать `en` в `languages`).

### Почему дефолтный язык скрыт из URL

`/about` отдаёт RU-контент (rewrite на `/ru/about` внутри middleware). `/en/about` отдаёт EN. Это SEO-friendly: канонический URL для основной аудитории без префикса. Альтернативные локали — с префиксом.

### Почему `LanguageSwitcherCommon` возвращает `null` при 1 языке

UX. Дропдаун из одной опции — мусор. Безопасно вызывать в любом layout без условных проверок снаружи — компонент сам решает рендериться или нет.

---

## SQLite

### Почему `journal_mode = DELETE`, а не `WAL`

Vercel = AWS Lambda. `/var/task/` (где код) — read-only. Создание `*.db-wal` / `*.db-shm` файлов рядом с `.db` падает с EROFS.

Schema из скилла уже выставляет `DELETE` при создании. Но **`sqlite3 CLI` при правках всё равно может включить WAL** — отсюда WAL bug (см. `i18n.md` раздел Vercel).

**Правило:** `scripts/cleanup-sqlite-wal.py` перед каждым `git commit` `.db` файлов.

### Почему `serverExternalPackages: ["better-sqlite3"]`

`better-sqlite3` — native C++ addon. Если Next попробует его забандлить в Lambda, упадёт на старте. Этот флаг говорит Next: «не трогай, оставь как есть, deploy с node_modules».

### Почему `outputFileTracingIncludes: ["./src/data/**/*.db"]`

По умолчанию Next трейсит только импорты из кода и не копирует data-файлы в serverless function bundle. `.db` файлы открываются через runtime path (`process.cwd() + src/data/...`), Next их не видит → в Lambda `ENOENT`. Этот флаг включает их в трейсинг явно.

---

## Middleware

### Почему Supabase auth-refresh всегда выполняется

Даже на публичных страницах. `getUser()` обновляет refresh-token при необходимости. Если не делать на каждом запросе — рефреш может протухнуть до того как пользователь зайдёт на защищённую страницу.

Cost: 1 Supabase API call per request. Acceptable.

### Почему `/dashboard` редиректит на `/login` (а не на `/`)

Логин — отдельная страница. Edit здесь если у проекта другая структура (`/auth/sign-in`, etc.).

---

## Структура шаблона

### Почему `(empty_project)` имеет минимум кода

Это **стартер**, не пример. Цель — минимум зависимостей и кода чтобы клонировать и сразу строить новый проект. Никаких demo-страниц, никаких mock-данных.

Что включено: i18n runtime, middleware, switcher, базовый layout, hardcoded hero (для проверки что всё работает). Всё.

### Почему хардкод текста в `hero.client.tsx`

Это стартовая визуализация. Когда начнёшь проект — заменишь на свой контент или переведёшь на i18n через `useT()`.

### Почему `.trash/` вместо `rm`

Правило проекта: ничего физически не удаляем. Все «удалённые» файлы — в `.trash/` (заигнорена в `.gitignore`). Защита от случайной потери при экспериментах.

---

## Деплой и сборка — грабли, найденные в бою (2026-08-27, crema-coffee-demo)

### Почему в next.config НЕТ `outputFileTracingExcludes`

Раньше блок исключал `python_embeded/`, `dist/`, `docs/` и пр. из трейсинга. Оказалось: **сборщик Vercel матчит эти глобы БЕЗ привязки к корню проекта** (и с `./`-префиксом тоже — проверено деплоем). Паттерн `dist/**` цеплял `node_modules/next/dist` → в лямбду ехал неполный пакет next → 500 `FUNCTION_INVOCATION_FAILED` на ВСЕХ маршрутах (`Cannot find module 'next/dist/server/node-environment'`). Локальный Turbopack якорит паттерны от корня, поэтому локально и на VPS всё выглядит здоровым — ловится только живым деплоем на Vercel.

**Правило: excludes не добавлять.** Особенно паттерны, совпадающие с внутренностями пакетов (`dist/**`, `lib/**`, `build/**`). Директивы `turbopackIgnore` в Next 16.2.6 предупреждения о трейсинге не снимают — проверено, не тратить время.

### Почему `electron-prepare.mjs` чистит standalone сам

Excludes были нужны из-за того, что `src/lib/python.ts` (`fs.existsSync` + `process.cwd()` в `findUpwards`) заставляет Turbopack трейсить ВЕСЬ корень проекта — предупреждение «whole project was traced unintentionally» в каждом билде (это норма, не чинить). Теперь мусор из `.next/standalone` (python_embeded, dist, docs, батники и пр. — сотни МБ) вычищает `scripts/electron-prepare.mjs` перед упаковкой exe: standalone худеет до ~30 МБ канонического набора. Для Vercel/VPS лишний трейс-мусор из репо безвреден (пара МБ) — чистить не нужно.

### Почему `electron-prepare.mjs` материализует symlink-алиасы externals

Turbopack экстернализирует пакеты из `serverExternalPackages` под хэшированным именем и создаёт **symlink** `.next/node_modules/better-sqlite3-<hash>` → АБСОЛЮТНЫЙ путь `node_modules` проекта (дубль в `.next/standalone/.next/node_modules`). Внутри проекта резолвится; портативная копия exe падает 500 `Cannot find module 'better-sqlite3-<hash>'` на всех SSR-страницах (симлинк не переживает копирование, абсолютный таргет чужой). Prepare-скрипт заменяет все симлинки в `standalone/node_modules` и `standalone/.next/node_modules` физическими копиями (dereference) — покрывает любые будущие externals.

Диагностика 500 в exe: запустить сервер копии напрямую и читать stderr — `PORT=3777 resources\node\node.exe resources\server\server.js`. Тест переносимости (win-unpacked из нейтральной папки) обязателен после каждого изменения сборки.

---

## Внешние референсы

| Артефакт | Где | Зачем |
|---|---|---|
| Скилл `epic-sqlite-i18n-vercel` | `~/.claude/skills/` (зовётся по имени) | Всё по локализации: архитектура + AWS Lambda /tmp хак + troubleshooting + SQL-пайплайн + тулинг (`apply_sql.py`/`scan_db.py`/`rebrand.py`) + нишевые модули |
| Скилл `epic-sqlite-i18n-vps` | `~/.claude/skills/` (по имени) | Парный скилл для VPS-деплоя: без `/tmp` хака + hot-swap `.db` без редеплоя. Самодостаточен, как vercel-версия. |
