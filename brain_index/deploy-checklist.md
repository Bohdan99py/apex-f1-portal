# 🚀 Чек-лист ПЕРЕД ДЕПЛОЕМ — править ОБЯЗАТЕЛЬНО

> Шаблон намеренно наполнен заглушками. Проверено на практике: без этого списка
> проект месяцами живёт с «My Site / Мой сайт» в заголовке вкладки и мёртвым
> og-image.jpg. Перед первым деплоем пройти список ЦЕЛИКОМ.

## Метаданные (src/app/layout.tsx — каркас уже готов, заменить значения)

- [ ] `title` и `description` — «My Site» / «My Site Description» → свои.
- [ ] `keywords` — ["my", "site", "keywords"] → реальные ключевые слова проекта.
- [ ] `authors` — «My Name» → своё имя/бренд.
- [ ] `openGraph.siteName/title/description` и `twitter.title/description` — те же тексты.
- [ ] **`NEXT_PUBLIC_SITE_URL`** — задать в env хостинга (прод-домен). Без него
      `metadataBase` останется `http://localhost:3022` и карточки шаринга
      получат битые абсолютные ссылки на картинку.
- [ ] Если title/description локализуются через i18n (`meta.siteTitle` /
      `meta.siteDescription` в переводах) — заменить значения ключей на всех
      активных языках, а не только в layout.

## Картинки-заглушки (заменить СВОИМИ, имена и размеры сохранить)

- [ ] `public/og-image.jpg` — 1200×630, карточка при шаринге ссылки (TG/Discord/соцсети).
- [ ] `src/app/favicon.ico` — иконка вкладки.
- [ ] `public/apple-touch-icon.png` — 180×180, iOS находит по имени в корне сам.
- [ ] «Установить как приложение» (Android/десктоп) — рецепт проверен живьём:
      создать `src/app/manifest.ts` (Next сам отдаст /manifest.webmanifest):
      name/short_name, `display: "standalone"`, `start_url: "/"`, theme_color и
      background_color = фон сайта, icons → `public/icons/icon-192.png`,
      `icon-512.png` и `icon-maskable-512.png` (маскируемая — с запасом ~28%
      поля вокруг логотипа под скругление Android). Иконки — строго квадратные
      PNG. Вместе с заполненными метаданными выше Chrome предлагает установку
      прямо с главной. Работает ТОЛЬКО на https или localhost; http по
      LAN-айпи — никогда.

## Домены и внешние сервисы

- [ ] `src/app/sitemap.ts` — фолбэк-домен захардкожен (`remodel-hq.com`) → свой
      домен/`NEXT_PUBLIC_SITE_URL`; проверить список страниц.
- [ ] `public/robots.txt` — проверить содержимое под прод.
- [ ] Supabase (если используется): в env хостинга `NEXT_PUBLIC_SUPABASE_URL/ANON_KEY`;
      в дашборде Authentication → URL Configuration: **Site URL = прод-домен**,
      Redirect URLs `https://домен/**` (⚠️ звёздочка на месте ПОРТА не работает —
      только точные строки); для Google OAuth — redirect URI уже на supabase.co,
      домен добавлять не надо.

## SQLite перед коммитом/деплоем

- [ ] `PYTHONIOENCODING=utf-8 python scripts/cleanup-sqlite-wal.py` — сбросить
      WAL-хвосты (`.db-wal`/`.db-shm`) в основной файл, иначе прод читает
      УСТАРЕВШУЮ базу (git не трекает сайдкары). В шаблоне прямо сейчас могут
      висеть хвосты у `settings.db` — прогнать перед первым коммитом.
- [ ] `next.config.ts`: `serverExternalPackages: ["better-sqlite3"]` и
      `outputFileTracingIncludes` НЕ удалять — без них Vercel падает/теряет .db.
