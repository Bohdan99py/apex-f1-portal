# Electron + локальный Python в этом шаблоне

> См. также: [playwright-chromium.md](playwright-chromium.md) — проработка идеи
> «Artifacts-панель + автопрокликивание Playwright» (не реализовано, лонгрид).

Шаблон устроен как «Gradio на Next.js»: интерфейс — React/Next.js, вычисления —
локальный Python, а Electron — опциональная десктоп-обёртка. Один и тот же код
работает в трёх режимах:

1. **Обычный сайт** (dev / production / VPS) — Electron не участвует вообще.
2. **Десктоп-окно в разработке** — то же самое, но в окне Electron.
3. **Standalone .exe** — установщик для любого Windows-ПК: внутри упакованы
   Next-сервер, node.exe и python_embeded. Пользователю НЕ нужны ни Node, ни Python.

---

## Структура

```
python_embeded/          автономный Python 3.14.6 + pip + базовые пакеты (53 МБ)
python_scripts/          сюда класть все python-скрипты проекта (demo.py — пример)
src/lib/python.ts        серверный хелпер runPythonScript()
src/app/api/python/      API: GET — demo.py, POST { script, args } — любой скрипт
src/app/[locale]/python-demo/  демо-страница с кнопкой (/python-demo)
electron/main.js         главный процесс Electron
electron/preload.js      мост: window.desktop.isDesktop в браузерном коде
scripts/electron-prepare.mjs   подготовка standalone-сервера к упаковке
dist-node/               (генерируется) копия node.exe для упаковки
dist/                    (генерируется) результат electron-builder
```

---

## Python

### Что уже установлено

colorama, keyboard, websockets, setuptools, wheel, pygetwindow, pyautogui,
pyperclip. Список — в `python_embeded/(requirements).txt`.

### Как вызывать из кода

Только через `runPythonScript()` из `src/lib/python.ts` (API-роуты, server
actions — любой серверный код):

```ts
import { runPythonScript } from "@/lib/python";

const result = await runPythonScript("my_script.py", ["арг1", "арг2"]);
```

Скрипт должен лежать в `python_scripts/` и печатать результат в stdout
(удобнее всего JSON c `ensure_ascii=False`). Хелпер сам:

- находит `python_embeded/python.exe` (или берёт из env `PYTHON_BIN` — так
  делает упакованный exe);
- запускает с флагами `-s -u` и `PYTHONIOENCODING=utf-8`;
- собирает stdout/stderr, режет по таймауту (по умолчанию 60 сек).

С клиента (браузера) — через API:

```ts
await fetch("/api/python", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ script: "my_script.py", args: ["арг1"] }),
});
```

Живой пример — страница `/python-demo`.

### Как вызывать из терминала

```
python_embeded\python.exe -s -u python_scripts\demo.py
```

### Установка пакетов

```
python_embeded\python.exe -s -m pip install --no-build-isolation <пакет>
```

Или пересобрать весь набор: запустить `python_embeded\(Установка).bat`
(ставит из `(requirements).txt`). Новые постоянные зависимости дописывай
в `(requirements).txt`.

### Почему такие флаги (важно, не удалять)

- **`-s`** — embedded Python при наличии `python314._pth` работает в isolated
  mode, но user site-packages НЕ отключён. Если у пользователя стоит системный
  Python 3.14 с пакетами в `%APPDATA%\Python`, они подмешаются и могут
  конфликтовать. `-s` это отключает. Использовать ВЕЗДЕ: и при запуске
  скриптов, и при `pip install`.
- **`-u`** — небуферизованный stdout, иначе вывод приходит рывками/в конце.
- **`--no-build-isolation`** — pip при сборке sdist-пакетов создаёт временное
  окружение и передаёт его через `PYTHONPATH`, а embedded Python игнорирует
  `PYTHONPATH` (это свойство `._pth`-файла). Без флага будет ошибка
  `BackendUnavailable: Cannot import 'setuptools.build_meta'`.
- **`PYTHONIOENCODING=utf-8`** — иначе кириллица в stdout превращается в
  кракозябры или роняет скрипт.

### Пересобрать дистрибутив с нуля

1. Скачать embeddable zip с python.org, распаковать в `python_embeded/`.
2. Положить рядом [get-pip.py](https://bootstrap.pypa.io/get-pip.py).
3. В `python3XX._pth` раскомментировать `import site`.
4. `python.exe get-pip.py`
5. Запустить `(Установка).bat`.

---

## Сценарий 1: обычный сайт (Electron не нужен)

Ничего не делать. `npm run dev`, `npm run build`, деплой на VPS — всё работает
как в любом Next.js-проекте, Electron ни на что не влияет (он только в
devDependencies и в отдельных скриптах). Python-вызовы работают через
`/api/python` — на сервере тоже, если рядом с проектом лежит `python_embeded/`
(на Linux-VPS вместо него положить сборку из python-build-standalone и указать
путь через env `PYTHON_BIN`).

Если Electron точно не нужен и хочется чистоты:

1. Удалить `electron/`, `scripts/electron-prepare.mjs`, батники 06 и 07.
2. В package.json удалить: поле `"main"`, скрипты `electron:*`, секцию
   `"build"`, devDependencies `electron`, `electron-builder`, `concurrently`,
   `wait-on`.

## Сценарий 2: десктоп-приложение

### Разработка

```
npm run electron:dev        (или батник [06 - Electron окно (dev)].bat)
```

Поднимает обычный `next dev -p 3052` и открывает его в окне Electron. Весь
хот-релоад работает. Определить в коде, что сайт открыт в десктопе:
`window.desktop?.isDesktop === true` (см. electron/preload.js).

### Сборка .exe

Перед первой сборкой поменяй в package.json `productName` и `appId`.

```
npm run electron:dist       (или батник [07 - Electron собрать exe].bat)
```

Результат: `dist/<productName> Setup <version>.exe` (NSIS-установщик).
Для быстрой проверки без установщика: `npm run electron:dist:dir` →
`dist/win-unpacked/<productName>.exe`.

### SQLite-базы внутри exe

Копировать руками ничего НЕ нужно — уже решено и проверено:

- **Читаемые БД (i18n: `src/data/*.db`)** попадают в exe автоматически:
  `outputFileTracingIncludes` в next.config.ts кладёт их в `.next/standalone/src/data`,
  а standalone целиком уезжает в `resources/server`. Код i18n ищет БД от
  `process.cwd()` (= `resources/server` в exe) — пути сходятся сами. Проверено:
  главная страница в exe читает settings.db и отдаёт 200.
- **Записываемые БД (данные пользователя)** — режим **portable-first**
  (`resolveUserDataDir()` в electron/main.js): приложение сначала пробует папку
  **`data/` рядом с exe** — если запись туда возможна (портативная копия,
  win-unpacked, флешка), база живёт там и переезжает вместе с папкой приложения.
  Если запись запрещена (установка в Program Files через инсталлятор) — фолбэк в
  `app.getPath('userData')` (`AppData\Roaming\<productName>`). Выбранный путь
  сервер получает через env **`USER_DATA_DIR`**. Маркер портативного режима —
  пустой файл `data/.portable`.
  Паттерн для кода: `const dbDir = process.env.USER_DATA_DIR ?? path.join(process.cwd(), ".data-local")`
  → `new Database(path.join(dbDir, "app.db"))` (без `readonly`). В обычном
  сайте/dev переменной нет → БД живёт в `.data-local/` проекта.
  Проверено вживую: portable-копия пишет в `win-unpacked\data\app.db`.

### Python и деплой: Vercel / VPS

`python_embeded` — это **Windows-бинарники**, на серверах он не работает:

- **Vercel:** spawn python.exe невозможен (Linux-lambda, папка и не деплоится —
  она в .gitignore). Варианты: 1) чистые вычислительные скрипты перенести в
  Python-функции Vercel (файлы в корневой `api/*.py` + `requirements.txt` —
  у Vercel есть родной Python-рантайм, живёт рядом с Next.js); 2) вынести Python
  на свой сервер (FastAPI) и дергать по HTTP. Десктопные скрипты (буфер, окна,
  клавиатура) на сервере бессмысленны в принципе — им нужен рабочий стол.
- **VPS/Docker (Linux):** текущая архитектура работает как есть — положить рядом
  Linux-сборку Python (python-build-standalone от Astral), путь указать через env
  `PYTHON_BIN` (+ `PYTHON_SCRIPTS_DIR` при необходимости) — `runPythonScript()`
  подхватит их автоматически, код не меняется.
- **Правило большого пальца:** сайт на Vercel → Python только «чистый» (вычисления,
  без десктопа) через Vercel-функции или внешний API; десктопные возможности —
  только в Electron-exe и локальном запуске.

### Настройки пользователя ПОСЛЕ сборки (settings.json + трей)

Готовый exe настраивается **без пересборки** — файлом `settings.json`, который
приложение создаёт при первом запуске:

- портативная копия → `data\settings.json` рядом с exe;
- установка в Program Files → `%APPDATA%\Roaming\<productName>\settings.json`;
- dev-режим → `.data-local\settings.json` в корне проекта.

Открыть Блокнотом, поменять `false`/`true`, перезапустить приложение:

| Ключ | Что делает |
|---|---|
| `trayIcon` | Показывать иконку в трее (иконка берётся у самого exe автоматически) |
| `minimizeToTray` | Кнопка «Свернуть» прячет окно в трей (вместо панели задач) |
| `closeToTray` | Крестик прячет в трей вместо выхода; настоящий выход — ПКМ по трею → «Выход» |

Все ключи по умолчанию `false` (обычное поведение окна). Если включён
`minimizeToTray` или `closeToTray`, иконка трея показывается принудительно —
иначе окно было бы не достать.

**Почему JSON, а не SQLite (app.db):** эти флаги читает main-процесс Electron
ДО старта Node-сервера, а better-sqlite3 в Electron-процессе нет и нельзя
(другой ABI — см. `npmRebuild: false` выше); плюс JSON пользователь правит
Блокнотом. Правило: данные приложения → SQLite, конфиг запуска → settings.json.

**Настройка кликов по иконке трея** — в `electron/main.js`, функция `createTray()`:

- **ЛКМ** — обработчик `tray.on("click", ...)`: сейчас показывает/фокусирует окно
  (`showWindow()`). Хочешь другое действие — меняй тело этого обработчика.
- **ПКМ** — меню из `tray.setContextMenu(Menu.buildFromTemplate([...]))`: сейчас
  «Показать» и «Выход». Новый пункт = новый объект `{ label: "...", click: () => ... }`
  в массиве; разделитель — `{ type: "separator" }`.
- **Двойной клик** — при желании добавить `tray.on("double-click", ...)` рядом
  с обработчиком ЛКМ.
- Подсказка при наведении — `tray.setToolTip("...")`.

### Кнопка «Назад» в приложении

В Electron нет адресной строки, поэтому во ВСЕ страницы автоматически добавлена
плавающая кнопка «←» (левый верхний угол): компонент
`src/components/desktop/DesktopBackButton.tsx`, подключён один раз в
`src/app/layout.tsx`. Показывается ТОЛЬКО внутри Electron
(`window.desktop?.isDesktop` из preload) — в браузере её нет. В frameless-режимах
кнопка кликабельна поверх драг-полосы (`-webkit-app-region: no-drag` +
z-index выше полосы). Типы `window.desktop` — в `src/types/desktop.d.ts`.

### Режимы окна (рамка, меню, кастомные кнопки)

Переключаются **одной константой** в начале `electron/main.js`:

```js
const WINDOW_MODE = "default";
```

| Значение | Что получается | Когда выбирать |
|---|---|---|
| `default` | Обычная рамка Windows + строка меню (File/Edit/View/Window) | Стандартное приложение, ничего не настраивать |
| `no-menu` | Обычная рамка, строка меню убрана | Меню бесполезно, но родная рамка устраивает |
| `frameless` | Совсем без рамки и без кнопок | Приложение рисует ВЕСЬ интерфейс само |
| `frameless-controls` | Без рамки, но с нативными кнопками − □ × в правом верхнем углу (как VS Code, это Window Controls Overlay) | Свой визуал + привычные кнопки без кода |

Работает одинаково в `electron:dev` (менять и перезапускать — пересборка не нужна)
и в exe (константа зашивается при `electron:dist`).

Нюансы frameless-режимов:

- Окно таскается за **верхнюю полосу 36px** — она добавляется автоматически
  (инъекция CSS `-webkit-app-region: drag` в `attachDragStrip()`, высота —
  константа `TITLEBAR_HEIGHT`). Кликабельные элементы, попавшие в эту полосу,
  перестанут нажиматься — либо опусти их ниже 36px, либо повесь на них CSS
  `-webkit-app-region: no-drag`.
- Цвет кнопок в `frameless-controls` — `titleBarOverlay: { color, symbolColor }`
  в `windowOptions()`; подогнать под палитру приложения.
- В `frameless` окно закрывается только Alt+F4 или своими кнопками. Для СВОИХ
  кнопок preload уже экспортирует API: `window.desktop.window.minimize()`,
  `.toggleMaximize()`, `.close()` — рисуй любые кнопки и вызывай эти методы.
- Двойной клик по драг-полосе разворачивает окно (стандартное поведение Windows).
- Во всех режимах кроме `default` строка меню убирается через
  `Menu.setApplicationMenu(null)` — вместе с ней пропадают и её хоткеи
  (Ctrl+R, F11 и т.п.); для прод-приложения это обычно плюс.

### Иконка приложения

Сейчас используется дефолтная иконка Electron (в логе сборки — предупреждение
`default Electron icon is used`). Чтобы поставить свою:

1. Подготовить `icon.ico` (обязательно .ico, внутри слои 16/32/48/256 px; из PNG
   конвертировать любым png→ico конвертером, минимум — один слой 256×256).
2. Положить файл в корень проекта: `icon.ico`.
3. В package.json в секцию `build` добавить `"icon": "icon.ico"` — electron-builder
   подхватит её и для exe, и для NSIS-установщика.
4. Пересобрать: `npm run electron:dist`.

Иконка **сайта** (вкладка браузера) — отдельная и уже есть: `src/app/favicon.ico`,
к Electron отношения не имеет. Окно в dev-режиме останется с иконкой Electron —
это нормально; при желании: `icon: path.join(__dirname, "..", "icon.ico")` в
опциях `new BrowserWindow()` в `electron/main.js`.

### Как устроена упаковка

`next build` собирает standalone-сервер (`output: 'standalone'`), затем
`scripts/electron-prepare.mjs` докладывает в него `.next/static`, `public`,
`.env.local` и копирует текущий `node.exe` в `dist-node/`. electron-builder
кладёт это в ресурсы приложения (секция `build.extraResources` в package.json):

```
resources/server/          standalone Next-сервер (со своими node_modules)
resources/node/node.exe    тот же Node, которым собирали
resources/python_embeded/  локальный Python целиком
resources/python_scripts/  скрипты
```

При запуске exe `electron/main.js` находит свободный порт, стартует
`node.exe server.js` с env `PORT`, `PYTHON_BIN`, `PYTHON_SCRIPTS_DIR`
(+ переменные из `.env.local`), ждёт ответа и открывает окно на
`http://127.0.0.1:<порт>`. Сайт в exe = сайт в браузере, один код.

Почему отдельный `node.exe`, а не Node внутри Electron: better-sqlite3 —
нативный модуль, собранный под ABI обычного Node. У Electron ABI другой,
пришлось бы делать electron-rebuild и держать две сборки модулей. Отдельный
node.exe (+80 МБ) снимает проблему полностью.

В app.asar попадают только `electron/**` и package.json — `files` в секции
`build` исключает node_modules, поэтому `electron/main.js` и `preload.js`
должны обходиться встроенными модулями Node/Electron (сейчас так и есть).

### Почему node.exe в ресурсах НЕОБХОДИМ (не удалять)

В ресурсах exe лежит `resources/node/node.exe` (~82 МБ). Это не случайность и не мусор:

1. Шаблон — **серверный**: API-роуты (`/api/python`), middleware (Supabase + locale),
   i18n на better-sqlite3. Всё это исполняет настоящий Next-сервер внутри exe,
   а серверу нужен рантайм Node.
2. «У Electron же есть свой Node» — есть, но у него **другой ABI**. better-sqlite3 —
   нативный модуль, скомпилированный под ABI обычного Node (сейчас ABI 127 / Node 22).
   Запуск сервера на встроенном Node Electron потребовал бы `electron-rebuild` всех
   нативных модулей — после чего сломался бы обычный `npm run dev` на системном Node.
   Вечная пересборка туда-обратно. Отдельный node.exe снимает проблему одним файлом.
3. `scripts/electron-prepare.mjs` копирует **тот же самый** node.exe, которым собирали —
   гарантия совпадения ABI с нативными модулями из standalone.

**Связанная ловушка — `npmRebuild: false`** (секция `build` в package.json, не удалять):
по умолчанию electron-builder «услужливо» пересобирает нативные зависимости под ABI
Electron прямо в node_modules проекта. После этого better-sqlite3 перестаёт грузиться
и в dev, и в standalone-сервере: `ERR_DLOPEN_FAILED ... NODE_MODULE_VERSION 148 ...
requires 127`, а приложение показывает «This page couldn't load. A server error
occurred». Флаг `npmRebuild: false` это отключает (нам пересборка не нужна — в
app.asar нет node_modules вообще). Если модуль уже испорчен — лечение:
`npm rebuild better-sqlite3` (скачает правильный prebuilt заново).

### Порты

- Сервер внутри exe слушает **только 127.0.0.1** (снаружи не виден) на **случайном
  свободном порту**: `electron/main.js` перед запуском спрашивает у ОС свободный порт
  (`findFreePort`). Конфликтов не бывает по построению — даже если запущены десятки
  приложений из этого шаблона одновременно, каждое получит свой порт.
- Порт занят только пока приложение открыто; при закрытии окна сервер убивается
  (`stopServer`) и порт освобождается. Диапазон эфемерных портов Windows — десятки
  тысяч, сотня одновременных приложений — капля.
- Фиксированный порт 3052 использует только dev-режим (`npm run dev` / `electron:dev`).

### Облегчённая сборка БЕЗ node.exe (туториал на будущее, НЕ реализовано)

Старые сборки (image-styler) весили меньше, потому что были **статическими**: Next
компилировался в HTML/JS (`output: 'export'`), Electron показывал файлы напрямую через
electron-serve, Python звался через IPC. Сервера не было → node.exe не был нужен.

**ЧТО СТАНЕТ НЕДОСТУПНО в облегчённом варианте — проверить перед выбором:**

- ❌ API-роуты (`/api/*`), включая `/api/python` — весь Python только через IPC.
- ❌ middleware целиком: Supabase auth-refresh, защита `/dashboard`, скрытие locale
  из URL (сборка с middleware просто не соберётся в export-режиме).
- ❌ i18n на better-sqlite3 (server components читают БД) — только клиентские переводы.
- ❌ Server Components с данными, server actions, `revalidate`, динамические роуты
  без `generateStaticParams`.
- ✅ Остаётся: статические страницы, клиентский React, Python через IPC.

Экономия: −82 МБ (node.exe) и −~25 МБ (standalone-сервер) в распакованном виде.
Electron (~250 МБ) и python_embeded (~53 МБ) остаются — итог всё равно сотни МБ.

Рецепт (для будущего ИИ, по образцу старого проекта image-styler-test-interactive):

1. В `next.config.ts`: `output: 'export'` + `trailingSlash: true` (условно через env,
   например `NEXT_OUTPUT=export`, чтобы не ломать обычный сайт), убрать/обусловить
   middleware и всё серверное.
2. `npm i -D electron-serve` (v1.x — CJS). В `electron/main.js` в packaged-режиме
   вместо `startBundledServer()` → `serve({ directory: 'out' })` + `loadURL(mainWindow)`.
3. Python через IPC: в main.js — `ipcMain.handle('python:run', (e, {script, args}) =>
   spawn(resources/python_embeded/python.exe, ['-s','-u', resources/python_scripts/script,
   ...args]))`; в `preload.js` — `contextBridge.exposeInMainWorld('pythonAPI',
   { run: (script, args) => ipcRenderer.invoke('python:run', {script, args}) })`.
   Клиентский код зовёт `window.pythonAPI.run(...)` вместо `fetch('/api/python')`.
4. В `build.extraResources` оставить только `python_embeded`, `python_scripts`;
   убрать `server` и `node`; в `build.files` добавить `out/**/*`.
5. Прогнать чек-лист «что станет недоступно» выше — если хоть один пункт нужен,
   облегчённый вариант не подходит.

### Замечания

- `.env.local` упаковывается в exe (нужен для Supabase-middleware). Не собирай
  установщик для чужих людей с приватными ключами внутри — почисти файл до
  `npm run electron:dist` или убери копирование из scripts/electron-prepare.mjs.
- `outputFileTracingExcludes` в next.config.ts не даёт Next затащить
  `python_embeded/`, `electron/` и прочее в standalone-бандл (иначе он пухнет
  с 3 до 77+ МБ). Причина: `src/lib/python.ts` ищет python через fs, и
  трассировщик Next из-за этого пытается забрать весь корень проекта.
- `python_embeded/`, `dist/`, `dist-node/` добавлены в .gitignore — в git это
  не пушится. При копировании шаблона по диску всё переносится как есть.

---

## Добавить Electron в существующий проект без него

1. Скопировать из этого шаблона: `electron/`, `scripts/electron-prepare.mjs`.
2. В package.json добавить: `"main": "electron/main.js"`, скрипты `electron:*`,
   секцию `"build"` (поменять appId/productName), devDependencies:
   `npm i -D electron electron-builder concurrently wait-on`.
3. Убедиться, что в next.config.ts есть `output: 'standalone'` и
   `outputFileTracingExcludes` (как здесь).
4. Порт в `electron:dev`-скрипте и в `electron/main.js` (DEV_URL) должен
   совпадать с портом из `npm run dev`.

## Траблшутинг

| Симптом | Причина и лечение |
| --- | --- |
| `BackendUnavailable: Cannot import 'setuptools.build_meta'` | pip без `--no-build-isolation` на embedded Python. Использовать `(Установка).bat` или флаг. |
| Кракозябры в выводе Python | Нет `PYTHONIOENCODING=utf-8` / `-u`. Вызывать только через runPythonScript. |
| Скрипт видит чужие пакеты / конфликты версий | Запуск без `-s`, подмешался user site системного Python. |
| Окно Electron белое в dev | dev-сервер ещё не поднялся; окно само перезагрузится через секунду. |
| exe открывает «Сервер не запустился» | Смотри антивирус/файрвол на node.exe в resources, порт, .env.local. |
| В standalone попал python_embeded (77+ МБ) | Слетел `outputFileTracingExcludes` в next.config.ts. |
| «This page couldn't load. A server error occurred» в exe / 500 на главной | Чаще всего better-sqlite3 пересобран под ABI Electron (см. `npmRebuild: false`). Лечение: `npm rebuild better-sqlite3` + пересборка. Диагностика: запустить `node .next/standalone/server.js` и читать stderr. |
| `ERR_DLOPEN_FAILED ... NODE_MODULE_VERSION X requires Y` | То же самое: ABI нативного модуля не совпал с Node. `npm rebuild better-sqlite3`. |
