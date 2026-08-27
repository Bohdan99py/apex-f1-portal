# Встроенные локальные инструменты (sqlite3 CLI · Python · Electron)

> Шаблон автономный: SQLite CLI, Python и (опционально) Electron лежат ВНУТРИ проекта.
> Системные установки и переменные среды НЕ нужны — у новичка всё работает из коробки.

## SQLite CLI

**Путь:** `tools\sqlite\sqlite3.exe` (от корня проекта). Версия 3.51.3, статически слинкован —
один файл покрывает всё: CRUD, `.read`, `.dump`, `.backup`, CSV, FTS5, JSON1, оконные
функции, WAL, ATTACH. Если команды `sqlite3` нет в PATH — использовать этот бинарник.

```
tools\sqlite\sqlite3.exe src\data\settings.db "SELECT * FROM languages;"
tools\sqlite\sqlite3.exe база.db ".read sql-local/01-schema.sql"
```

### Траблшутинг / ловушки (проверено вживую 2026-07-12)

1. **`.import` и `--skip 1` — главная ловушка.** Если целевой таблицы НЕ существует,
   sqlite3 сам берёт первую строку CSV как имена колонок. `--skip 1` в этом случае —
   ошибка: заголовок будет пропущен, и именами колонок станет первая строка ДАННЫХ.
   Правило: **таблицы нет → импортировать без `--skip`; таблица уже создана → тогда
   `--skip 1`.** Это поведение CLI, а не дефект сборки.
   ```
   .mode csv
   .import file.csv new_table          -- таблицы нет: заголовок CSV → колонки
   .import --skip 1 file.csv old_table -- таблица есть: заголовок пропустить
   ```
2. **WAL sidecars.** После правок через CLI могут остаться `*.db-wal` / `*.db-shm` —
   перед коммитом `.db` запускать `scripts/cleanup-sqlite-wal.py` (см. `_meta.md`).
3. Кириллица в данных, именах таблиц/колонок и именах `.db`-файлов работает корректно
   (Git Bash / spawn из Node). Через `cmd /c` с кириллическими путями — не запускать.
4. `sqldiff`, `sqlite3_analyzer`, `sqlite3_rsync`, `sqlite3.dll` из полного дистрибутива
   для работы НЕ нужны — сознательно не включены в шаблон.

## Локальный Python

**Путь:** `python_embeded\python.exe` (3.14.6 + pip + colorama, keyboard, websockets,
setuptools, wheel, pygetwindow, pyautogui, pyperclip).

- Запуск всегда: `python_embeded\python.exe -s -u скрипт.py` + `PYTHONIOENCODING=utf-8`.
  `-s` обязателен: embedded игнорирует PYTHONPATH, но user site НЕ отключён — без флага
  подмешаются пакеты системного Python пользователя.
- pip: `python_embeded\python.exe -s -m pip install --no-build-isolation <пакет>`.
  Без `--no-build-isolation` sdist-пакеты падают с `BackendUnavailable:
  Cannot import 'setuptools.build_meta'`. Постоянные зависимости — дописывать в
  `python_embeded\(requirements).txt`.
- Из кода — только через `runPythonScript()` (`src/lib/python.ts`); скрипты лежат в
  `python_scripts/` (один скрипт = одна функция, вывод — JSON с `ensure_ascii=False`).
- API: `POST /api/python { script, args }`. Демо-страницы: `/python-demo`, `/python-tools`.

## Записываемая SQLite (данные приложения)

- Читаемые БД i18n (`src/data/*.db`, readonly) — отдельная система, см. `i18n.md`.
- Для ЗАПИСЫВАЕМЫХ данных — паттерн `src/lib/app-db.ts` (kvGet/kvSet, таблица
  `app_kv`, схема в `sql-local/02-app-kv.sql`): файл `app.db` живёт в
  `process.env.USER_DATA_DIR ?? <корень>/.data-local/`. В exe `USER_DATA_DIR`
  вычисляет electron/main.js **portable-first**: сначала папка `data/` рядом с
  exe (портативная копия — база переезжает вместе с папкой), при запрете записи
  (Program Files) — фолбэк AppData\Roaming\<продукт>. Живой пример: страница
  `/db-demo` + `/api/notes`. Проверено: значение переживает перезапуск, в
  portable-копии файл — `win-unpacked\data\app.db`.

## Electron

- Не мешает сайту: `npm run dev` — чистый Next. Окно: `npm run electron:dev`.
  Сборка exe: `npm run electron:dist` (батники 06/07).
- **`dist-node/` — генерируемая папка** (копия node.exe): её создаёт
  `scripts/electron-prepare.mjs` при каждой сборке. Удалять безопасно. То же про
  `dist/` (результат electron-builder) и `.next/`.
- **`node.exe` в ресурсах exe НЕОБХОДИМ** — на нём работает Next-сервер (API,
  middleware, better-sqlite3). Убрать можно только в облегчённом static-варианте
  с потерей всего серверного (туториал и чек-лист потерь — в `docs/electron-python.md`).
- **`npmRebuild: false` в секции `build` package.json — НЕ УДАЛЯТЬ.** Без него
  electron-builder пересобирает better-sqlite3 под ABI Electron и ломает сайт/сервер
  (`ERR_DLOPEN_FAILED ... NODE_MODULE_VERSION`). Если уже сломано:
  `npm rebuild better-sqlite3`.
- **Переносимость exe: `node_modules` сервера и next-server рантаймы** (проверено
  вживую 2026-07-12 в epic-youtube-downloader). Сборка может «работать» на машине
  разработчика и падать при копировании в ЛЮБУЮ другую папку/на другой ПК с
  `Cannot find module 'next'` или 500 на всех API (`Cannot find module
  '...app-route-turbo.runtime.prod.js'`). Причина двойная: (1) electron-builder
  МОЛЧА не копирует `node_modules` внутри `extraResources` — нужна отдельная запись
  `{from: ".next/standalone/node_modules", to: "server/node_modules"}` в
  package.json; (2) Turbopack не дотрейсивает в standalone часть
  `next/dist/compiled/next-server/*.runtime.prod.js` (в т.ч. app-route) — их
  дополняет `scripts/electron-prepare.mjs`. Коварство: из `dist/win-unpacked`
  внутри проекта всё работает, потому что Node поднимается по папкам вверх и
  находит `node_modules` самого проекта. Тест переносимости обязателен:
  скопировать `win-unpacked` в нейтральную папку (например, на рабочий стол) и
  проверить оттуда.
- **`electronLanguages` — коды строго по именам `.pak`-файлов** (`en-US`, `ru`), НЕ `en`.
  Значение `["en"]` не совпадает ни с одним файлом → electron-builder вырезает ВСЕ
  локали, папка `locales/` в сборке пустая. Симптом (проверено вживую 2026-07-12 в
  epic-youtube-downloader): сайт в exe открывается и работает, но при рендере нативных
  контролов, которым нужны локализованные строки Chromium (`input type="number"`,
  спин-кнопки и т.п.), рендерер падает с access violation: `render-process-gone
  {"reason":"crashed","exitCode":-1073741819}` (0xC0000005), окно серое. GPU-флаги не
  помогают, в браузере/dev всё работает. Диагностика: `debug.log` рядом с exe содержит
  `locale_file_path.empty() for locale`, а `win-unpacked\locales\` пуста. Быстрый фикс
  уже собранного exe без пересборки — скопировать `en-US.pak` + `ru.pak` из
  `node_modules\electron\dist\locales\` в `<сборка>\locales\`.
- Supabase в middleware опционален (заглушки/пустой env → обычный сайт без auth,
  без 500) — детали в `routing.md`.
- Режимы окна — константа `WINDOW_MODE` в electron/main.js: `default` / `no-menu` /
  `frameless` / `frameless-controls` (VS Code-style кнопки). Кастомные кнопки —
  `window.desktop.window.minimize()/.toggleMaximize()/.close()` из preload.
  Детали и нюансы drag-полосы: `docs/electron-python.md`.
- Настройки СБИЛЖЕННОГО exe без пересборки — `settings.json` (portable:
  `data/settings.json` рядом с exe; dev: `.data-local/settings.json`): trayIcon,
  minimizeToTray, closeToTray. Создаётся при первом запуске. Конфиг запуска —
  ВСЕГДА JSON (main-процесс читает до сервера, better-sqlite3 туда нельзя — ABI);
  данные приложения — SQLite app.db. ЛКМ/ПКМ трея — createTray() в main.js.
- Кнопка «Назад» на всех страницах — `src/components/desktop/DesktopBackButton.tsx`
  (подключена в src/app/layout.tsx), видна только внутри Electron.
- Полный туториал + траблшутинг: `docs/electron-python.md`.
