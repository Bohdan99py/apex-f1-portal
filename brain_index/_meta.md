# Template — Мастер-индекс

> 🚀 **ПЕРЕД ДЕПЛОЕМ — ОБЯЗАТЕЛЬНО** пройти `brain_index/deploy-checklist.md`:
> в шаблоне заглушки («My Site», og-image.jpg, favicon, домен в sitemap),
> которые НЕЛЬЗЯ выпускать в прод. Что именно править — по пунктам там.


> **Project:** пустой Next.js шаблон для быстрой раскатки новых проектов.
> **Repo status:** инициализировать `git init` при первом использовании. `trigger.txt` — Vercel redeploy trigger (не удалять).

## Проект

Базовый стартер: Next.js 16 + React 19 + TailwindCSS 4 + SQLite multi-db i18n + Supabase auth.
По умолчанию — **один язык: русский (`ru`)**. Скрытый из URL (`/` отдаёт `ru` контент). Дропдаун языков **автоматически скрывается** когда активен только один язык.

**Стек:** Next.js 16 (App Router + React Compiler + Turbopack) · React 19 · TailwindCSS 4 · Framer Motion 12 · `better-sqlite3` ^12 (SQLite i18n) · Supabase SSR · Resend · Zod · React Hook Form · Biome 2.4 · @vercel/analytics

---

## Структура индекса (brain_index/)

| Файл | Что внутри | Читать когда |
|---|---|---|
| `_meta.md` | ← этот файл. Стек, структура, query routing | Всегда первым |
| `i18n.md` | Архитектура SQLite-локализации, drop-in модули, как добавить язык | Перед любыми правками переводов / middleware / langs |
| `routing.md` | middleware (RU default hidden) + Supabase auth + matcher | Вопросы про URL, locale, защиту роутов |
| `lan-access.md` | **Доступ по LAN: телефон/другой ПК — 3 условия + диагностика** | «Не открывается с телефона», таймаут, пустая страница по сети, phone access |
| `decisions.md` | Почему так сделано (контекст которого нет в коде) | Перед изменением архитектурных решений |
| `push-log.md` | Лог предложений пуша (пуш — только с согласия, см. «Git workflow») | Когда предлагаешь пуш — записать дату+время |
| `local-tools.md` | **Встроенные инструменты: sqlite3 CLI (tools/sqlite), python_embeded, Electron — пути и ловушки** | Любая работа с БД через CLI, запуск Python, сборка exe |
| `f1-site.md` | **Сайт «Апекс»: страницы, живая RSS-лента, Supabase-таблицы, анимации** | Любая работа по контенту/фичам портала F1 |

---

## Query Routing

```
Новости, лента, болид, комментарии, чат, зачёт F1        → f1-site.md
Календарь, результаты Гран-при, хайлайты, видео          → f1-site.md
Очки, позиции, залик, откуда берутся цифры              → f1-site.md (Данные сезона)
Страница гонки, /races, расписание, трассы              → f1-site.md
Пилоты, /drivers, график позиций                        → f1-site.md
Лаборатория, кнопка вида, --f1-* переменные, /api/lab    → f1-site.md
«Не могу ничего написать», роли, admin, RLS              → f1-site.md
Локализация, языки, переводы, t(), useT, useScopedT     → i18n.md
Добавить новый язык                                      → i18n.md (раздел «Активация нового языка»)
Откуда берутся переводы, где их править                  → i18n.md (раздел «Где живёт что»)
SQLite, .db, better-sqlite3, Vercel /tmp хак, WAL        → i18n.md (раздел «Vercel»)

middleware.ts, скрытие /ru/ префикса, default locale     → routing.md
Supabase auth, /dashboard защита                         → routing.md
NEXT_LOCALE cookie                                       → routing.md

LanguageSwitcherCommon, дропдаун языков, accent color    → i18n.md (раздел «UI»)
Скрыть дропдаун если 1 язык                              → i18n.md (раздел «UI»)

Почему RU как default, почему SQLite i18n                → decisions.md
Vercel или VPS, таргет деплоя, /tmp хак vs hot-swap       → i18n.md (вверху) + decisions.md

Не открывается с телефона / по сети, таймаут, пустая стр. → lan-access.md
Phone access, allowedDevOrigins, антивирус режет вход     → lan-access.md

sqlite3 CLI, .import CSV, дампы, где sqlite3.exe          → local-tools.md
Локальный Python, python_scripts, /api/python, pip        → local-tools.md
Electron, сборка exe, dist-node, dist                     → local-tools.md
```

---

## Где жить в коде

```
/
├── scripts/
│   └── cleanup-sqlite-wal.py  🔥 запускать ПЕРЕД commit'ом любых .db
├── sql-local/
│   └── 01-active-ru-only.sql   единственный включённый язык — RU
├── src/
│   ├── middleware.ts            ⚠️ i18n locale routing + Supabase auth (см. routing.md)
│   ├── app/
│   │   ├── layout.tsx           корневой: <html lang="en"> override-ится через SetLocaleAttributes
│   │   ├── globals.css          Tailwind 4
│   │   ├── providers.tsx        client providers (React Query и т.п.)
│   │   ├── sitemap.ts
│   │   └── [locale]/
│   │       ├── layout.tsx       SetLocaleAttributes + I18nProvider
│   │       ├── page.tsx         server component → LanguageSwitcherCommon + HeroClient
│   │       └── hero.client.tsx  визуальный hero (хардкод текст — пока не локализован)
│   ├── components/
│   │   └── locale/
│   │       ├── LanguageSwitcherCommon.tsx   общий switcher с CSS-variables presets
│   │       └── set-locale-attributes.tsx    выставляет <html lang dir>
│   ├── data/                    🔥 готовые .db (см. i18n.md)
│   │   ├── settings.db          languages + modules registry
│   │   └── modules/
│   │       ├── base-translations.db        ~380 ключей × N langs (всегда загружается)
│   │       └── translations-additional.db  consumer-extension slot (всегда побеждает)
│   ├── lib/
│   │   └── i18n/                drop-in runtime из Skill epic-sqlite-i18n-vercel
│   │       ├── config.ts        DEFAULTS = {fallback_language: "ru", ...}
│   │       ├── db.ts            connection manager + /tmp хак для Vercel
│   │       ├── cache.ts
│   │       ├── server.ts        getTranslations / t / getProducts / getSeo / getMedia
│   │       └── client.ts        I18nProvider + useT / useScopedT / useLocale
│   ├── contexts/
│   ├── hooks/
│   └── types/
└── .trash/                      ВСЁ на удаление сюда (правило проекта — не удалять физически)
    └── legacy-data/             старые .db и WAL sidecars
```

---

## Внешние референсы (важно)

По локализации — **два парных скилла** (глобально в `~/.claude/skills/`), выбор по таргету деплоя:

- **`epic-sqlite-i18n-vercel`** — Vercel / AWS Lambda (read-only FS): `/tmp` хак + `outputFileTracingIncludes`. **Этот шаблон по умолчанию настроен под него** (`db.ts` с `/tmp` хаком).
- **`epic-sqlite-i18n-vps`** — VPS / Docker / self-hosted (writable FS): без `/tmp` хака (быстрее cold start) + hot-swap `.db` без редеплоя. На VPS — переключись на него (подменяет `db.ts` + `next.config`, добавляет hot-swap).

Оба самодостаточны и идентичны по содержимому (архитектура, весь SQL-пайплайн + тулинг `apply_sql.py` / `scan_db.py` / `rebrand.py`, нишевые модули, troubleshooting) — различаются только рантаймом деплоя.

Принцип: проект держит **только готовые `.db` + runtime** — ничего лишнего. Всё, что нужно собрать / добавить / расширить, делает нужный скилл: он самодостаточен и сам доустановит и вставит недостающее.

---

## Правила работы с .db (must read)

1. **WAL bug:** sqlite3 CLI после правок оставляет `*.db-shm` и `*.db-wal` файлы. Они в `.gitignore`, но `.db` без чекпойнта не меняет байтов → git коммитит stale snapshot → на Vercel читается старая версия.
   **Лечение:** перед `git commit src/data/**/*.db` — `PYTHONIOENCODING=utf-8 python scripts/cleanup-sqlite-wal.py`.
2. **Vercel:** `serverExternalPackages: ["better-sqlite3"]` + `outputFileTracingIncludes: { "/**/*": ["./src/data/**/*.db"] }` — оба в `next.config.ts`. Без этого `ENOENT` в Lambda.
3. **Запрещено** — `journal_mode = WAL` на проде. Schema из library уже использует `DELETE`.

Подробнее: `i18n.md` (раздел «Vercel»).

---

## Git workflow (must follow)

- **Коммить — ЧАСТО и свободно** (без спроса). Мелкими логическими шагами, не копить
  большие пачки. После каждой завершённой осмысленной правки (фича / фикс / кусок
  рефактора): `git add` → `git commit`. Так проще откат и читается история.
- **Пуш — ТОЛЬКО с согласия пользователя.** Никогда не пушить автоматически.
  Предлагать пуш ограниченно — **несколько раз в день, не чаще** (не дёргать после
  каждого коммита). `git push` — только после явного «да» пользователя. Каждое
  **предложение** пуша фиксировать в `brain_index/push-log.md` (дата + время) — чтобы
  видеть частоту за день и не частить.
- **Подробное описание коммита (обязательно).** Не однострочник «fix». Структура:
  заголовок (≤ ~72 симв.: что сделано) + пустая строка + тело (**ЧТО** изменено и
  **ПОЧЕМУ**, какие файлы/решения затронуты, влияние, нюансы/откат; списком ок, русский
  ок).
- **Перед коммитом `.db`** — обязательно `PYTHONIOENCODING=utf-8 python scripts/cleanup-sqlite-wal.py`
  (см. «Правила работы с .db» выше).
- **Biome — ТОЛЬКО на проверку ошибок, без авто-правки.** НЕ запускать `npm run check`
  (`biome check --write ./src`): он переформатирует ВЕСЬ `src` (мусорный collateral —
  может задеть выверенные стили/анимации, которые менять не хотели). Для проверки —
  `npm run biome-check` (линт без форматтера → `biome-errors.txt`) или `npx biome check <файл>`
  **без** `--write`. Сборку/типы проверять через `npm run build`.

---

## Горячие файлы

| Маркер | Файл | Почему |
|---|---|---|
| 🔥 | `src/middleware.ts` | Ядро роутинга: locale resolution + Supabase auth |
| 🔥 | `src/lib/i18n/*` | Runtime локализации (drop-in из Skill) |
| 🔥 | `src/data/settings.db` | Список активных языков + включённых модулей |
| 🔥 | `scripts/cleanup-sqlite-wal.py` | ВСЕГДА перед `git add src/data/` |
| ⚠️ | `src/app/[locale]/layout.tsx` | I18nProvider + SetLocaleAttributes |
