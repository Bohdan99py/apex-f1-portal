# Роутинг + Supabase auth

`src/middleware.ts` — ядро. Делает три вещи в правильном порядке:

1. Пропускает статику (`/_next/*`, `/api/*`, `/static/*`, файлы с точкой).
2. Refresh Supabase auth-куки — **только если Supabase реально настроен** (см. ниже).
3. Resolve locale → ставит `NEXT_LOCALE` cookie → если URL без явного locale префикса, делает `rewrite` на `/<DEFAULT_LOCALE><pathname>`.

---

## Supabase ОПЦИОНАЛЕН (добавлено 2026-07-12)

Весь Supabase-блок в middleware обёрнут в `supabaseConfigured()` + `try/catch`.
Ничего руками править НЕ нужно:

- **Env не заполнен или остались заглушки** из `.env.local` (`https://ТВОЙ_URL.supabase.co`,
  `ДЛИННЫЙ_КЛЮЧ`) → блок целиком пропускается, сайт работает как обычный
  (без auth-refresh и без защиты `/dashboard`). Никаких 500.
- **Env заполнен реальными значениями** → auth работает как раньше, автоматически.
- Определение «настроен»: обе переменные непустые И не содержат кириллицы
  (заглушки шаблона — кириллические). Любая ошибка внутри блока (сеть, кривой
  ключ) тоже не роняет сайт — try/catch деградирует до обычного response.
- Учитывать: пока Supabase не настроен, `/dashboard` НЕ защищён.

---

## Locale resolution

```ts
const LOCALES = ["ru"] as const;
const DEFAULT_LOCALE = "ru";
```

- **Дефолтный язык СКРЫТ из URL.** `/about` → отдаёт контент `ru` (rewrite на `/ru/about`).
- Другие языки видны: `/en/about` → контент `en`.
- При добавлении нового языка — синхронизировать `LOCALES` массив и DB (`UPDATE languages SET active=1 WHERE code='...'` в `settings.db`). См. `i18n.md`.

`NEXT_LOCALE` cookie выставляется на 1 год для запоминания выбора пользователя.

---

## Supabase auth

```ts
const { data: { user } } = await supabase.auth.getUser();

if (pathname.startsWith("/dashboard") && !user) {
  return NextResponse.redirect(new URL("/login", request.url));
}
```

- `createServerClient` — стандартный паттерн `@supabase/ssr` для middleware.
- `setAll` callback ОБЯЗАН пересоздавать `response` и копировать cookies — иначе токены теряются при следующих запросах.
- Защищённые префиксы добавляем тут же (`/dashboard`, `/admin` и т.п.).

**ENV:** `NEXT_PUBLIC_SUPABASE_URL` + `NEXT_PUBLIC_SUPABASE_ANON_KEY` — в `.env.local`.

---

## Matcher

```ts
matcher: [
  "/((?!_next/static|_next/image|favicon.ico|videos|images|.*\\.(?:svg|png|jpg|jpeg|gif|webp|webm|mp4|ico|woff|woff2)).*)",
],
```

Исключает статические ассеты для производительности. Если добавляешь новый тип ассетов (например `.json`) и не хочешь чтобы middleware его трогал — добавь сюда.

---

## RTL

Локальный массив `RTL_LOCALES = ["ar", "he", "fa", "ur"]` в `src/app/[locale]/layout.tsx`. Передаётся в `<SetLocaleAttributes direction="rtl|ltr" />` который выставляет `<html lang dir>` на клиенте (избегая SSR mismatch).

---

## Next.js 16 deprecation note

Next 16 предупреждает: `The "middleware" file convention is deprecated. Please use "proxy" instead.`

Это пока **warning**, не breaking. Мигрировать на `proxy.ts` будем при необходимости — паттерн идентичный.

---

## Связанное

- Добавить язык / переводы → `i18n.md`
- Почему RU выбран как default → `decisions.md`
