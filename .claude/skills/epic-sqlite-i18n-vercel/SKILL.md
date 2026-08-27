---
name: epic-sqlite-i18n-vercel
description: "Plugs drop-in SQLite localization modules (settings.db + base-translations.db + niche-*.db) into a Next.js project deployed to Vercel, including the /tmp copy hack required by the read-only Lambda filesystem. Use when the user mentions SQLite on Vercel, better-sqlite3 errors (SQLITE_CANTOPEN, EROFS), serverless read-only filesystem, dropping in pre-built translation .db modules, scaling i18n past 4-5 languages, replacing JSON/next-international with module-based i18n, or wires up base+niche translation modules with merge logic."
allowed-tools: Read Edit Write Bash Grep Glob
---

# epic-sqlite-i18n-vercel

> **Stack:** Next 16.x · React 19 · better-sqlite3 ^11 · Node 22+ · Vercel (AWS Lambda runtime)
> **Status:** Stable — self-contained: drop-in runtime + bundled SQL authoring pipeline + field-hardened Troubleshooting. Build chain verified end-to-end (2026-06-02).

## When to use this skill

- User wants to **drop pre-built `.db` modules** into a Next.js project and just use them — not author translations inside the project
- User mentions `settings.db`, `base-translations.db`, `niche-coffee-shop.db` (or any `niche-*.db`)
- User wants to scale i18n past 4-5 languages without bloating the client bundle
- User sees `SQLITE_CANTOPEN`, `attempt to write a readonly database`, `EROFS`, `unable to open database file` on Vercel/AWS Lambda
- User asks how to ship `.db` files as part of a Next.js deployment
- User asks about merging base + niche translation modules (`niche > base > additional`)
- (НЕ использовать когда: проект на VPS/dedicated server — нужен парный `epic-sqlite-i18n-vps`, который опускает `/tmp` хак и поддерживает hot-swap `.db` без редеплоя.)

## The mental model

There are **two distinct sides**:

1. **The translations library** — a separate project that owns the schema, naming convention, and module catalog (50+ niches). It produces and ships `.db` files. The author writes EN+RU; an LLM fills the rest of the ~150 languages. **This skill bundles that library's SQL source (`assets/sql/`) and its build tooling (`scripts/apply_sql.py`)**, so you can rebuild, bootstrap, or extend the `.db` files without needing the original library on hand.
2. **The consumer (any Next.js project)** — copies a chosen subset of `.db` files into `src/data/modules/` + `src/data/settings.db`, drops in `src/lib/i18n/`, and uses `t(lang, ns, key)` everywhere. **Most translations come from the library; the consumer extends through `translations-additional.db`** when they need project-specific copy not covered by base + niches.

This skill is the bridge: it tells the consumer exactly what to copy (or how to build it from the bundled SQL), how to load it, how to extend it safely, and how to survive Vercel's read-only filesystem.

### The extension slot: `translations-additional.db`

The architecture has a dedicated **drop-in extension module** for the consumer:

- Same schema (4 tables, identical to base/niche).
- `module = 'additional'` (or any custom tag the consumer picks).
- **Loaded last** in the merge order — wins **every** conflict against base + niches.
- Used for: project-specific copy that doesn't belong in a reusable module (brand-specific tagline overrides, one-off legal page, custom CTAs, etc.).

**Workflow to add a project-specific key:**

```sql
INSERT OR REPLACE INTO translations
  (id, module, language, namespace, key, value)
VALUES
  ('add-en-cust-001', 'additional', 'en', 'custom', 'my_unique_cta', 'Try our seasonal blend'),
  ('add-ru-cust-001', 'additional', 'ru', 'custom', 'my_unique_cta', 'Попробуйте сезонный бленд');
```

Apply the SQL to `src/data/modules/translations-additional.db`, redeploy. The key is now available as `t(lang, 'custom', 'my_unique_cta')`. No library changes, no fork, no schema rewrites.

**Workflow to override a library key** (e.g. the base `common.btn.book_now` says "Book now" but your brand uses "Reserve a table"):

```sql
INSERT OR REPLACE INTO translations
  (id, module, language, namespace, key, value)
VALUES
  ('add-en-com-001', 'additional', 'en', 'common', 'btn.book_now', 'Reserve a table');
```

Same namespace and key as `base`. Since `additional` loads last, this wins.

## Architecture (recap)

```
src/data/
├── settings.db                       ← languages (150), modules registry, general settings
└── modules/
    ├── base-translations.db          ← module='base', ~380 keys × N langs (always loaded first)
    ├── niche-coffee-shop.db          ← module='coffee-shop', ~700 keys (toggle via settings.modules.enabled)
    ├── niche-restaurant.db
    ├── niche-saas-software.db
    ├── ... (up to 50 niche modules)
    └── translations-additional.db    ← module='additional', free-form, loaded last (wins all conflicts)
```

**4 tables** in every module `.db`:

| Table | Purpose | Unique key |
|---|---|---|
| `translations` | All UI text | `(module, language, namespace, key)` |
| `media_metadata` | alt/title/caption/src/coords | `(module, language, media_key)` |
| `seo_metadata` | title/description/og_*/canonical/JSON-LD | `(module, language, page_key)` |
| `products` | name/description/price/category | `(module, slug, language)` |

**Key format:** `{namespace}.{section}[.{element}][.{variant}][.{register}]`, snake_case, dot-separated.

```
common.btn.read_more
hero.title.v1.line1
form.email.label.formal   ← RU tone-aware
```

**Merge order at runtime:**

```
settings.db → enabled modules in sort_order
  ↓
load base-translations.db first
  ↓
overlay each enabled niche-*.db (niche keys win over base)
  ↓
overlay translations-additional.db last (always wins)
```

## Why this approach + Vercel constraints

Vercel runs each request in an AWS Lambda container that unpacks the build into `/var/task/` — **read-only** at the kernel level. Even `better-sqlite3` with `readonly: true` fails to open files there: the C++ SQLite core probes the parent directory for write permission (for lock/shm/wal). Linux refuses → `SQLITE_CANTOPEN`.

The only writable path is `/tmp` (up to 512 MB, ephemeral, shared across warm invocations). The fix: at first request in a cold container, **copy each needed `.db` from `/var/task/` to `/tmp/` using `fs.copyFileSync`** (which only needs *read* on the source), then open the DBs from `/tmp` with `readonly: true`. Warm invocations reuse the cached copies and the in-memory `Database` handles + merged translation `Map`.

Cost: +50–100 ms per cold start. In exchange:
- Zero translation data shipped to the client (server-rendered text)
- Per-locale `Map<key,value>` is hydrated once per request as a JSON prop into `<I18nProvider>`
- Adding a 60th language = enabling the row in `settings.db` and shipping the updated `.db` — no code change

## Quick start (consumer project)

```bash
# 1. Install
npm install better-sqlite3
npm install --save-dev @types/better-sqlite3

# 2. Get the .db modules. Two ways:
#    (a) Copy pre-built .db files from your translations library, OR
#    (b) Build them from the SQL bundled in this skill — see "Authoring / building .db modules" below.
#    Either way, they land at:
#    src/data/settings.db
#    src/data/modules/base-translations.db
#    src/data/modules/niche-<your-niche>.db
#    src/data/modules/translations-additional.db   (optional, can be empty)

# 3. Drop in src/lib/i18n/ (6 files from this skill's assets/)

# 4. Configure next.config.ts (see Step 1 below)

# 5. Wrap your [lang] layout:
#    import { I18nProvider } from "@/lib/i18n/client";
#    import { getTranslations } from "@/lib/i18n/server";
#    <I18nProvider lang={lang} translations={getTranslations(lang)}>...
```

## Step-by-step workflow

```
- [ ] Step 1: next.config.ts — serverExternalPackages + outputFileTracingIncludes
- [ ] Step 2: Copy .db modules into src/data/ + src/data/modules/
- [ ] Step 3: Drop in src/lib/i18n/ (config.ts, db.ts, cache.ts, server.ts, client.ts, index.ts)
- [ ] Step 4: Wrap [lang]/layout.tsx with <I18nProvider>
- [ ] Step 4b: Add the language switcher + <html lang/dir> (optional drop-in UI)
- [ ] Step 5: Use t(lang, ns, key) in server components, useT() in client components
- [ ] Step 6: Validate locally with NODE_ENV=production (forces /tmp branch)
- [ ] Step 7: Deploy and check cold-start latency
```

### Step 1 — next.config.ts

```ts
const nextConfig: NextConfig = {
  serverExternalPackages: ["better-sqlite3"],
  outputFileTracingIncludes: {
    "/**/*": ["./src/data/**/*.db"],
  },
};
```

- `serverExternalPackages` — keeps the native C++ addon out of webpack (Node loads it at runtime).
- `outputFileTracingIncludes` — forces Next to copy `.db` files into the serverless function. Without this `fs.copyFileSync(SRC, TMP)` throws `ENOENT`.

### Step 2 — Copy the modules

The consumer never authors translations. They get pre-built `.db` files from the library. Layout:

```
src/data/
├── settings.db
└── modules/
    ├── base-translations.db
    ├── niche-coffee-shop.db     ← whichever niches you need
    └── translations-additional.db
```

Toggle niches by editing `settings.db` → `modules` table → `enabled = 1` for the niches you want loaded. The runtime reads this list on first request.

### Step 3 — Runtime (6 files in `src/lib/i18n/`)

See `assets/lib-i18n/`. Each file has one responsibility:

| File | Role |
|---|---|
| `config.ts` | Paths, constants, types (`Language`, `Translation`, `Module`, `MediaMetadata`, `SeoMetadata`, `Product`) |
| `db.ts` | Connection manager — singleton per `.db`, **does the /tmp copy** in production |
| `cache.ts` | `TranslationCache` — `Map<lang, Map<fullKey, value>>`, performs the merge order (base → niches → additional) |
| `server.ts` | Server-only API: `t()`, `getTranslations()`, `getProducts()`, `getSeoMetadata()`, `getMediaMetadata()`, `getActiveLanguages()`, `getSettings()` |
| `client.ts` | `'use client'` — `<I18nProvider>`, `useT()`, `useLocale()` |
| `index.ts` | Server re-export |

### Step 4 — Wrap your `[lang]/layout.tsx`

```tsx
import { I18nProvider } from "@/lib/i18n/client";
import { getActiveLanguages, getTranslations } from "@/lib/i18n/server";

export async function generateStaticParams() {
  return getActiveLanguages().map((l) => ({ lang: l.code }));
}

export default async function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const translations = getTranslations(lang);
  return (
    <I18nProvider lang={lang} translations={translations}>
      {children}
    </I18nProvider>
  );
}
```

### Step 4b — Language switcher + locale attributes (optional drop-ins)

Two ready-made client components ship in `assets/`. Both are optional, but the switcher is what most multi-locale sites need.

**`LanguageSwitcherCommon.tsx`** — a themeable, self-contained custom dropdown (no Radix — only `clsx` + `lucide-react`) that lists active languages and navigates on select. Drop it into your header/nav:

```tsx
import { getActiveLanguages } from "@/lib/i18n/server";
import { LanguageSwitcherCommon } from "@/components/LanguageSwitcherCommon";

// in a Server Component (header):
const languages = getActiveLanguages();
return <LanguageSwitcherCommon languages={languages} variant="dark" accentColor="#B8A3D9" />;
```

- **Deps:** `lucide-react`, `clsx` (no UI library — the dropdown, portal, keyboard nav and open/close animation are hand-rolled).
- On switch it **strips the leading locale segment and re-prefixes** with the chosen code — e.g. `/ru/menu` → `/en/menu` (the canonical all-locales-prefixed setup). `settings.db.languages` must only contain codes your middleware knows: a code outside the whitelist gets *prepended* not *replaced* → the `/ru/uk/...` slug-concat bug (see Troubleshooting).
- **Hidden default locale?** If your middleware hides the default locale from the URL (rewrites `/foo` → `/<default>/foo`, so default-locale pages have no prefix), pass `defaultLocale="<code>"` — switching TO that code then yields a clean prefix-less URL instead of `/<default>/...`. Omit the prop for the all-prefixed setup (it's then a no-op).
- **Focus / UX:** the outline ring is bound to the OPEN state (not `:focus`/`:focus-visible`), so it never sticks after closing; show + hide are animated; full keyboard nav (↑↓ Home End Enter Esc Tab) + ARIA `menu`/`menuitem`.
- Auto-hides when ≤1 language is active. Presets: `dark` | `transparent` | `light`, each fully overridable via `colors`.

**`set-locale-attributes.tsx`** — sets `<html lang>` and `<html dir>` on the client (RTL languages, SEO, a11y). Render it once in the `[lang]` layout:

```tsx
import { SetLocaleAttributes } from "@/components/SetLocaleAttributes";

const RTL = new Set(["ar", "he", "fa", "ur"]);
// inside LangLayout, alongside <I18nProvider>:
<SetLocaleAttributes locale={lang} direction={RTL.has(lang) ? "rtl" : "ltr"} />
```

### Step 5 — Use it

Server Components — direct call, no provider needed:

```tsx
import { t, getSeoMetadata } from "@/lib/i18n/server";

export async function generateMetadata({ params }) {
  const { lang } = await params;
  const seo = getSeoMetadata(lang, "home");
  return { title: seo?.title, description: seo?.description };
}

export default async function HomePage({ params }) {
  const { lang } = await params;
  return (
    <>
      <h1>{t(lang, "hero", "title.v1.line1")}</h1>
      <p>{t(lang, "hero", "subtitle.v1")}</p>
    </>
  );
}
```

Client Components — hook:

```tsx
"use client";
import { useT } from "@/lib/i18n/client";

export function CtaButton() {
  const t = useT();
  return <button>{t("common.btn.get_started")}</button>;
}
```

### Step 6 — Local validation = Vercel parity

```bash
NODE_ENV=production npm run build
NODE_ENV=production npm start
```

This forces the `/tmp` branch so you reproduce the cold-start copy locally. Without it you only test dev (direct read from `src/data/`) and miss broken `outputFileTracingIncludes` — the #1 failure mode.

### Step 7 — Deploy + verify

After deploy, hit any localized page. First request: +50–100 ms (cold start + N `.db` copies to `/tmp`). Subsequent: cached `Map` reads, < 1 ms.

## Authoring / building `.db` modules from SQL

You don't need the upstream library to get working `.db` files — **this skill bundles the full SQL source in `assets/sql/` and the builder in `scripts/apply_sql.py`**. Use this when you have no pre-built `.db`, when you want to bootstrap a fresh set, or when you're creating/extending a module.

> The bundled SQL is a **reference snapshot** of the library at the time this skill was cut. For the latest niches/languages, re-pull from your library. The schema and conventions, though, are stable — build against these with confidence.

### The numbered-file convention

Files apply in sorted order; the number band tells you what each does and which `.db` it targets:

| Band | Files | Target `.db` | Module |
|---|---|---|---|
| `000` | `000-settings-seed` | `settings.db` | creates `general` + `languages` (150 langs), seeds defaults |
| `001` | `001-settings-extend` | `settings.db` | adds `sort_order`, `modules` registry, extra `general` keys |
| `002` | `002-base-schema` | `base-translations.db` | the 4-table schema |
| `003` | `003-additional-db-create` | `translations-additional.db` | empty schema for consumer overrides |
| `010–022` | `0NN-base-*` | `base-translations.db` | universal namespaces (common, nav, footer, …) |
| `050–076` | `0NN-coffee-*` | `niche-coffee-shop.db` | coffee niche (schema `050`, then content) |
| `099` | `099-register-all-modules` | `settings.db` | registers every module into the `modules` table |
| `100 / 110 / 250 / 300` | other `*-niche-*` | their own `niche-*.db` | saas, restaurant, kitchen-remodeling, seo |
| `ru/ ua/ kk/` | per-language seeds | the niche `.db` they belong to | translated rows on top of the EN base |

**Key rule:** schema (`002`, `050`, …) must apply **before** its content. Sorted order handles this automatically — never apply a content file to an empty DB.

### Bootstrap a full set from scratch (verified)

```bash
# settings.db  — seed → extend → register
python scripts/apply_sql.py --db src/data/settings.db --file assets/sql/000-settings-seed.sql
python scripts/apply_sql.py --db src/data/settings.db --file assets/sql/001-settings-extend.sql
python scripts/apply_sql.py --db src/data/settings.db --file assets/sql/099-register-all-modules.sql

# base-translations.db  — schema (002) + content (010–022), one glob, sorted
python scripts/apply_sql.py --db src/data/modules/base-translations.db --dir assets/sql --pattern "0*-base-*.sql"

# translations-additional.db  — empty schema (your overrides go here later)
python scripts/apply_sql.py --db src/data/modules/translations-additional.db --file assets/sql/003-additional-db-create.sql

# niche-coffee-shop.db  — EN coffee content, then ru/ua/kk seeds
python scripts/apply_sql.py --db src/data/modules/niche-coffee-shop.db --dir assets/sql --pattern "0[5-7]*-coffee-*.sql"
python scripts/apply_sql.py --db src/data/modules/niche-coffee-shop.db --dir assets/sql/ru
python scripts/apply_sql.py --db src/data/modules/niche-coffee-shop.db --dir assets/sql/ua
python scripts/apply_sql.py --db src/data/modules/niche-coffee-shop.db --dir assets/sql/kk
```

Expected after this: `settings.db` → 150 languages / 53 modules; `base-translations.db` → ~796 translations; `niche-coffee-shop.db` → ~264 products + ~1270 translations. Inspect anytime with `python scripts/scan_db.py` (run it from the folder holding the `.db` files — it reports schema + first 5 rows of every table).

`apply_sql.py` is idempotent-friendly: it splits statements itself and **gracefully skips** `duplicate column` errors from re-running `ALTER TABLE`, so re-applying a file is safe.

### Make the demo content yours (rebrand)

The bundled SQL carries a demo brand (`EpicMindArt`) and contact email baked into the coffee niche's copy (footer, portfolio page, SEO titles, merch names). After building your `.db`, swap them for your own in one pass — so the database comes out with **your** brand and email:

```bash
# preview first
python scripts/rebrand.py --db src/data --brand "Coffee Bros" --email "hi@coffeebros.com" --dry-run
# apply
python scripts/rebrand.py --db src/data --brand "Coffee Bros" --email "hi@coffeebros.com"
```

It rewrites only **display text** (translation values, SEO titles/descriptions, product names, footer email) — product slugs, `media_key`s, and ids stay intact so product↔media links don't break. The email is replaced before the bare brand string (the email contains it). Override `--old-brand` / `--old-email` if your defaults differ. Run `cleanup-sqlite-wal.py` afterwards before committing.

### Create a new niche module

1. **Schema first.** Copy `050-coffee-schema.sql` → `NNN-<niche>-schema.sql` (it's just the 4 tables with `module='<niche>'`). Pick an unused number band.
2. **Content.** Author `NNN-<niche>-*.sql` files following [key naming](references/key-naming.md): `INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES (...)`. Use the ID prefix table in key-naming.
3. **Register it.** Add a row to `099-register-all-modules.sql` (or your own `settings.db`): `INSERT OR REPLACE INTO modules (id, name, db_filename, enabled, sort_order, description) VALUES (...)` with a unique `sort_order` in the 10–500 niche band.
4. **Build** the niche `.db` with `apply_sql.py`, then **enable** it (`enabled = 1`) in the consumer's `settings.db`.
5. **Per-language seeds** (optional): mirror the EN content under a `ru/`, `ua/`, etc. subfolder with the same filenames, then apply that folder to the same niche `.db`.

### Before committing any `.db`

Run [`scripts/cleanup-sqlite-wal.py`](scripts/cleanup-sqlite-wal.py) — `apply_sql.py` (and any `sqlite3` CLI write) can leave the DB in WAL mode, and the `-wal` sidecar holds uncommitted writes that git won't track. See Pitfalls + Troubleshooting → "Production reads stale `.db` data".

## Pitfalls / Gotchas

- ⚠️ **`journal_mode = WAL` is fatal on Vercel — and harder to avoid than it looks.** WAL creates `-wal` and `-shm` companion files. Vercel's read-only filesystem refuses → crash. But also: **`sqlite3` CLI on most systems defaults to WAL when you write to a DB, even if the schema set `journal_mode = DELETE` at creation time.** Schema PRAGMA only applies when the DB is opened — subsequent CLI sessions can re-enable WAL. Symptom: dev machine works perfectly, prod sees stale data because git tracked the main `.db` while recent writes sit in the gitignored `-wal` sidecar. **Always** run [`scripts/cleanup-sqlite-wal.py`](scripts/cleanup-sqlite-wal.py) (or equivalent `PRAGMA wal_checkpoint(TRUNCATE)`) before committing `.db` files. See Troubleshooting → "Production reads stale .db data".
- ⚠️ **`readonly: true` alone is not enough on Vercel.** Even with `readonly: true`, SQLite probes the parent directory for write permission (potential lock files) before honoring the flag. The `/tmp` copy bypasses the probe by making the directory writable.
- ⚠️ **Forgetting `outputFileTracingIncludes`** → `ENOENT: no such file or directory, open '/var/task/src/data/modules/base-translations.db'`. Next traces only what it sees imported as JS modules — `.db` files are invisible to the tracer.
- ⚠️ **Module merge order is mandatory.** Always: `base → niches (sort_order) → additional`. Reversed order means base accidentally overwrites niche keys → "why does my coffee-shop hero title show generic placeholder?"
- ⚠️ **Tone register fallback.** If `common.btn.submit.formal` is requested but missing, fall back to `common.btn.submit` (base key) **before** falling back to `fallback_language`. Order matters: register-strip → language-strip.
- ⚠️ **Don't write to `/tmp` for app state.** This skill is read-only. `/tmp` dies with the Lambda container — anything you write there is silently lost on cold start. If you need writes, use Turso/libSQL/Supabase, not this pattern.
- ⚠️ **Node ABI mismatch.** `better-sqlite3` prebuilt binaries are pinned per Node major. If Vercel's Node major doesn't match, build fails with `NODE_MODULE_VERSION` mismatch. Pin `engines.node` in `package.json` + verify Vercel project settings.
- ⚠️ **`ALTER TABLE` is destructive on warm `.db` files.** When updating module `.db` files, regenerate them from SQL — don't patch live `.db` files in `src/data/` of a consumer. The library publishes new `.db` versions; the consumer overwrites.
- ⚠️ **`getProducts/getSeoMetadata/getMediaMetadata` must fallback to fallback_language.** Unlike `t()` which falls back per key, these helpers return whole rows from one language. If you call `getProducts('ru', ...)` and only `en` rows exist, you get an empty array — UI renders nothing. The skill's `server.ts` does the fallback (`if rows.length === 0 → queryFor(fallback)`); ensure your copy is up to date.
- ⚠️ **Library `lang code` vs consumer middleware mismatch.** Library uses ISO (`uk` for Ukrainian) but your project middleware may use a legacy convention (`ua`). Don't change either — instead mirror rows in your consumer's `sql-local/`: `INSERT OR REPLACE ... language='ua' SELECT ... language='uk'` applied to `settings.db.languages` and to every module's `translations`/`media_metadata`/`seo_metadata`/`products`. Wrap in a `clone-X-to-Y.js` Node helper if you have multiple `.db` files. See Troubleshooting → "Dropdown shows wrong languages".
- ⚠️ **Library demo products will appear in your menu** if your component filters by `category`. Library `niche-coffee-shop.db` ships ~36 demo products (snickerdoodle-latte, barista favorites, etc.) for showcase. Your project-specific menu items live alongside them in the same `products` table. **Filter by an explicit `slug` whitelist in your page**, not by category, or they'll mix.

## Troubleshooting

Real-world prod bugs and how to diagnose them.

### Production reads stale `.db` data (committed file looks fine locally)

**Symptom:** local dev shows correct data, but Vercel/production reads what looks like an old snapshot. `SELECT` queries on the SAME `.db` file return different results depending on whether you run them locally or against the deployed copy.

**Diagnosis:**
```bash
# Compare local vs committed hash
md5sum src/data/settings.db
git show HEAD:src/data/settings.db | md5sum
# If hashes match BUT query results differ:
ls -la src/data/settings.db*
# If you see *-wal or *-shm sidecars → THIS IS THE BUG
```

The `-wal` (Write-Ahead Log) file holds recent writes. SQLite reads main + WAL together → local sees fresh data. Git tracks only the main `.db` (sidecars in `.gitignore`) → production sees stale main without WAL.

**Why it happens:** `sqlite3` CLI defaults to WAL mode for write sessions, even when your schema sets `journal_mode = DELETE`. The PRAGMA only applies when the DB is opened — subsequent CLI sessions can reset it.

**Fix:**
```bash
python scripts/cleanup-sqlite-wal.py     # checkpoints WAL → main, deletes sidecars
git add src/data/**/*.db
git commit -m "..."
git push
```

The script is idempotent. Make it a pre-commit habit for any `.db` work.

**Verify after fix:**
```bash
git show HEAD:src/data/settings.db > /tmp/check.db
sqlite3 /tmp/check.db "SELECT ..."
# Should match what your local sqlite3 returns
```

### Dropdown shows wrong languages (missing one, or has wrong code like `uk` instead of `ua`)

**Symptom:** language switcher shows 3 of 4 expected languages, or shows a library-standard code (`uk`) when your middleware expects a project convention (`ua`). Clicking the wrong code → 404 or slug concatenation like `/ru/uk/page`.

**Diagnosis:**
```bash
sqlite3 src/data/settings.db "SELECT code, active FROM languages WHERE active=1 ORDER BY code;"
```

If output doesn't match your middleware's locale list — that's the bug.

**Common causes:**
1. WAL state issue (see above).
2. SQL apply order: if `01-add-ua-alias-of-uk.sql` INSERTs `ua` row inheriting `active` from `uk`, and `03-...sql` already deactivated `uk`, then `ua` is inserted with `active=0` and never explicitly activated.

**Fix:** make the consumer SQL idempotent — activate target codes explicitly, don't rely on inheritance:
```sql
UPDATE languages SET active=0 WHERE code='uk';
UPDATE languages SET active=1 WHERE code IN ('en','ru','ua','kk');
```

### Slug concatenation when switching language (e.g. `/ru/uk/cafe-3`)

**Symptom:** clicking a language in the dropdown navigates to a URL that prepends the new locale instead of replacing — `/ru/cafe-3` + click UK → `/ru/uk/cafe-3` and 404s.

**Cause:** the dropdown sent a locale code that your middleware doesn't recognize (`uk` not in its known list). Middleware treats the unknown segment as a sub-path and wraps it with the current locale.

**Fix:** ensure `settings.db.languages` only has codes your middleware knows. Same fix as the dropdown bug above — never let the DB contain a locale code outside your middleware's whitelist as `active=1`.

### Product cards render with empty grey image boxes

**Symptom:** `MenuSection` shows product names and prices but images are missing (grey placeholders).

**Diagnosis:**
```bash
sqlite3 src/data/modules/niche-coffee-shop.db "SELECT slug FROM products WHERE language='en' AND slug='YOUR-SLUG';"
# If returns row → product exists
sqlite3 src/data/modules/niche-coffee-shop.db "SELECT media_key, src FROM media_metadata WHERE media_key='product.YOUR-SLUG.thumbnail';"
# If returns nothing → no media_metadata for this product
```

**Cause:** products and `media_metadata` are separate tables — having a product doesn't auto-create its image entry. Library demo products may have media; project-added products don't until you write `media_metadata` rows for them.

**Fix:** for each project product, add a `media_metadata` row:
```sql
INSERT OR REPLACE INTO media_metadata (id, module, language, media_type, media_key, src, alt, width, height, mime_type) VALUES
  ('cof-en-med-XXX', 'coffee-shop', 'en', 'image', 'product.YOUR-SLUG.thumbnail',
   '/images/menu/coffee/...', 'Alt text', 1024, 1024, 'image/webp');
```

Convention: `media_key = product.{slug}.thumbnail`. Path follows the project's image catalog convention.

### `getTranslations` for non-default locale returns sparse map → client `useT` shows raw keys

**Symptom:** server-rendered text is fine (uses `t()` with built-in fallback), but client `useT()` shows raw key strings (`meta.social.url_instagram`) for missing translations.

**Cause:** old `getTranslations(lang)` returned `loadFlat(lang)` only. Client `useT()` reads from the provider prop and has no fallback logic.

**Fix:** `getTranslations` must merge fallback:
```ts
export function getTranslations(language: string): FlatTranslations {
  const fallback = getSetting('fallback_language', DEFAULTS.fallback_language);
  if (language === fallback) return loadFlat(language);
  return { ...loadFlat(fallback), ...loadFlat(language) };
}
```

Already in `assets/lib-i18n/server.ts`. Ensure your consumer's copy is up to date.

## Files in this skill

**Runtime — drop into the consumer project (`src/lib/i18n/` + `src/components/`):**
- [`assets/lib-i18n/config.ts`](assets/lib-i18n/config.ts) — paths + types
- [`assets/lib-i18n/db.ts`](assets/lib-i18n/db.ts) — connection manager + `/tmp` hack
- [`assets/lib-i18n/cache.ts`](assets/lib-i18n/cache.ts) — `TranslationCache` with merge logic
- [`assets/lib-i18n/server.ts`](assets/lib-i18n/server.ts) — server API (`t`, `getTranslations`, etc.)
- [`assets/lib-i18n/client.ts`](assets/lib-i18n/client.ts) — `<I18nProvider>` + `useT`/`useLocale`/`useScopedT`
- [`assets/lib-i18n/index.ts`](assets/lib-i18n/index.ts) — server re-export
- [`assets/next.config.snippet.ts`](assets/next.config.snippet.ts) — the two required next.config keys
- [`assets/LanguageSwitcherCommon.tsx`](assets/LanguageSwitcherCommon.tsx) — themeable language dropdown (self-contained custom, no Radix; optional `defaultLocale` prop for hidden-default setups). See Step 4b
- [`assets/set-locale-attributes.tsx`](assets/set-locale-attributes.tsx) — sets `<html lang/dir>` for RTL/SEO/a11y. See Step 4b

**Authoring / build — produce the `.db` files (run from anywhere; not shipped to the consumer):**
- [`assets/sql/`](assets/sql/) — the full SQL pipeline: `000-settings-seed` + `001/002/003` schema, `010–022` base content, `050–076` coffee + `100/110/250/300` other niches, `099` module registry, and `ru/ua/kk/` per-language seeds. Build these into `.db` with `apply_sql.py` (see "Authoring / building `.db` modules")
- [`scripts/apply_sql.py`](scripts/apply_sql.py) — applies numbered `.sql` → `.db` in sorted order; splits statements, gracefully skips duplicate-column `ALTER`s. `--file` / `--dir --pattern` / `--dry-run`
- [`scripts/scan_db.py`](scripts/scan_db.py) — inspects every `.db` in the cwd: schema + first 5 rows per table → `db_report.txt`
- [`scripts/rebrand.py`](scripts/rebrand.py) — swap the demo brand + contact email for your own across built `.db` files (display text only; slugs/ids preserved). `--brand` / `--email` / `--dry-run`. See "Make the demo content yours"
- [`scripts/cleanup-sqlite-wal.py`](scripts/cleanup-sqlite-wal.py) — **MANDATORY** pre-commit utility: walks `src/data/**.db`, checkpoints WAL into main file, deletes `-shm`/`-wal`/`-journal` sidecars. Run after any `apply_sql.py` / `sqlite3` session before `git commit`. Idempotent, supports `--dry-run`

**Reference docs:**
- [`references/key-naming.md`](references/key-naming.md) — full snake_case naming convention with examples
- [`references/merge-logic.md`](references/merge-logic.md) — exact merge precedence rules

> **Source of `.db` modules:** This skill ships the full **SQL source** (`assets/sql/`) and **build tooling** (`scripts/apply_sql.py`) — enough to build every module from scratch — but intentionally **not** the heavy pre-compiled `.db` binaries (they're large and evolve independently). For a project, either build the `.db` from the bundled SQL (see "Authoring / building `.db` modules" above) or copy pre-built `.db` files out of your translations library.

## Why drop-in modules (vs project-local SQL)

Three alternatives were rejected during design:

1. **Project-authored translations in each consumer.** Every cafe/restaurant/SaaS rewrites the same `common.btn.submit`. Rejected — does not scale to 50 niches × 150 languages.
2. **Single mega-DB with all niches inside.** 50 × 200 keys × 150 langs ≈ 1.5M rows in one `.db`, with most rows irrelevant per project. Rejected — bundle bloat + slow boot.
3. **Code-generated JSON/TS files per consumer.** What `next-international` does. Falls apart past 5-10 languages: bundle bloat, fragmented translator workflow, no schema for media/seo/products. Rejected for non-trivial multi-lang projects.

**Chosen:** one `.db` per concern, drop-in into `src/data/modules/`, merged at runtime. Consumer ships only what they enabled. Translator updates a `.db` upstream and republishes; consumers redownload on next deploy (or hot-swap on VPS).

## Related skills

- `epic-sqlite-i18n-vps` — same modules and conventions without the `/tmp` hack; allows hot-swap of `.db` modules without redeploy.
- `epic-sql-files-workflow` — convention for numbered SQL files (`001-`, `002-`, …) that author the `.db` modules in the library.
- `epic-i18n-key-naming-snake-case` (TODO) — the snake_case + `.v1/.formal` convention extracted as a portable rule.
