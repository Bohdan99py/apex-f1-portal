---
name: epic-sqlite-i18n-vps
description: "Plugs drop-in SQLite localization modules (settings.db + base-translations.db + niche-*.db) into a Next.js project deployed to a VPS/dedicated server with a writable filesystem. Skips the /tmp copy hack required on Vercel — direct readonly:true read of the source .db. Adds hot-swap support: replace a module .db without redeploy/rebuild. Use when the user mentions SQLite on VPS/DigitalOcean/Hetzner/Docker/self-hosted, hot-swapping translation modules, atomic .db replace, faster cold starts than Vercel, dropping in pre-built translation .db modules, scaling i18n past 4-5 languages, or asks why their setup doesn't need outputFileTracingIncludes."
allowed-tools: Read Edit Write Bash Grep Glob
---

# epic-sqlite-i18n-vps

> **Stack:** Next 16.x · React 19 · better-sqlite3 ^11 · Node 22+ · VPS / Docker / dedicated server (any writable filesystem)
> **Status:** Stable — self-contained: drop-in runtime + bundled SQL authoring pipeline + hot-swap support. Paired sibling of `epic-sqlite-i18n-vercel`.

## When to use this skill

- Project deployed to a **VPS** (DigitalOcean, Hetzner, AWS EC2, bare-metal, Docker on any host) where the filesystem is **writable**
- Project uses Docker / docker-compose / Coolify / Dokku / self-managed Node / pm2 / systemd
- User wants to **hot-swap `.db` modules** — replace a translation file without rebuilding/redeploying the app
- User wants **faster cold starts** than Vercel (no `/tmp` copy needed)
- User wants to **drop pre-built `.db` modules** into a Next.js project and just use them
- User wants to scale i18n past 4-5 languages without bloating the client bundle
- User asks why their self-hosted setup **doesn't need `outputFileTracingIncludes`**
- (НЕ использовать когда: проект на **Vercel / Netlify / Cloudflare Workers / AWS Lambda** — нужен парный `epic-sqlite-i18n-vercel` с `/tmp` хаком для read-only filesystem.)

## What differs from `epic-sqlite-i18n-vercel`

| Aspect | Vercel skill | VPS skill (this one) |
|---|---|---|
| `db.ts` opens DB from | `/tmp/i18n-modules/...` (copied at first request) | `src/data/modules/...` directly |
| Cold start | +50–100 ms (copy phase) | +0 ms |
| `next.config.ts` needs `outputFileTracingIncludes` | **Yes** (`.db` must be bundled into Lambda) | **No** (files are already on disk) |
| `serverExternalPackages: ["better-sqlite3"]` | Yes | Yes (same — webpack still must skip the native addon) |
| Hot-swap `.db` without redeploy | ❌ Impossible (Lambda is immutable per deploy) | ✅ Yes — `mv new.db old.db` + cache invalidate |
| Edit `.db` live on production | ❌ No writable FS | ✅ Yes — `sqlite3` CLI on server (with care) |
| Pick up a new `.db` without restart | N/A (need redeploy anyway) | Optional — `invalidate()` from `cache.ts` clears handles |

**Everything else is identical** — and both skills bundle the same SQL pipeline + tooling: mental model, schema (4 tables), merge order (base → niches → additional), key naming (snake_case + `.v1` + `.formal`), runtime files (`config.ts`, `cache.ts`, `server.ts`, `client.ts`, `index.ts`), `assets/sql/`, `apply_sql.py` / `scan_db.py` / `rebrand.py`. Only `db.ts` and `next.config` differ.

## The mental model

There are **two distinct sides**:

1. **The translations library** — a separate project that owns the schema, naming convention, and module catalog (50+ niches). It produces and ships `.db` files. The author writes EN+RU; an LLM fills the rest of the ~150 languages. **This skill bundles that library's SQL source (`assets/sql/`) and its build tooling (`scripts/apply_sql.py`)**, so you can rebuild, bootstrap, or extend the `.db` files without needing the original library on hand.
2. **The consumer (your Next.js project on a VPS)** — copies a chosen subset of `.db` files into `src/data/modules/` + `src/data/settings.db`, drops in `src/lib/i18n/`, and uses `t(lang, ns, key)` everywhere. **Most translations come from the library; the consumer extends through `translations-additional.db`** when they need project-specific copy not covered by base + niches.

This skill is the bridge: it tells the consumer exactly what to copy (or how to build it from the bundled SQL), how to load it, how to extend it safely, and how to hot-swap `.db` files on a running server.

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

Apply the SQL to `src/data/modules/translations-additional.db`. The key is now available as `t(lang, 'custom', 'my_unique_cta')` — and on a VPS you can hot-swap it live (no redeploy). No library changes, no fork, no schema rewrites.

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

## Why this approach + why no `/tmp` hack on VPS

Zero translation data is shipped to the client — text is server-rendered and a per-locale `Map<key,value>` is hydrated once per request as a JSON prop into `<I18nProvider>`. Adding a 60th language = enabling the row in `settings.db` and shipping the updated `.db` — no code change.

**Unlike Vercel, a VPS has a writable filesystem.** `better-sqlite3` with `readonly: true` opens the source `.db` directly — SQLite's directory-write probe (for potential lock/shm/wal files) succeeds because the directory *is* writable (we just won't write), so no `SQLITE_CANTOPEN`. No need to copy anything to `/tmp` first.

Net effect vs the Vercel skill:
- **−1 cold-start operation** (no `fs.copyFileSync` × N modules)
- **−50–100 ms per cold start**
- **−1 disk I/O per warm request** (the Vercel hack re-checks `mtime`/`size` between source and the `/tmp` copy to decide if a re-copy is needed)
- **+ability to hot-swap** the source `.db` and have the next request read updated content (after cache invalidation — see Step 7)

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
#    db.ts is the ONLY runtime file that differs from the Vercel skill — the other 5 are identical.

# 4. Configure next.config.ts (see Step 1 below) — serverExternalPackages only.

# 5. Wrap your [lang] layout:
#    import { I18nProvider } from "@/lib/i18n/client";
#    import { getTranslations } from "@/lib/i18n/server";
#    <I18nProvider lang={lang} translations={getTranslations(lang)}>...
```

## Step-by-step workflow

```
- [ ] Step 1: next.config.ts — serverExternalPackages (NO outputFileTracingIncludes)
- [ ] Step 2: Copy/build .db modules into src/data/ + src/data/modules/
- [ ] Step 3: Drop in src/lib/i18n/ (6 files; db.ts is the VPS-simplified one)
- [ ] Step 4: Wrap [lang]/layout.tsx with <I18nProvider>
- [ ] Step 4b: Add the language switcher + <html lang/dir> (optional drop-in UI)
- [ ] Step 5: Use t(lang, ns, key) in server components, useT() in client components
- [ ] Step 6: Deploy to VPS (Docker / pm2 / systemd / Coolify / Dokku)
- [ ] Step 7: (optional) Set up invalidate() endpoint — enables hot-swap
```

### Step 1 — next.config.ts (VPS-minimal)

```ts
const nextConfig: NextConfig = {
  serverExternalPackages: ["better-sqlite3"],
};
```

That's it. `serverExternalPackages` keeps the native C++ addon out of webpack (Node loads it at runtime). `outputFileTracingIncludes` is **not** needed: on a VPS the project files live at their real on-disk location, not bundled into a Lambda zip. A plain `next start` (or `output: 'standalone'`) reads `src/data/**/*.db` from the actual filesystem.

(If you use `output: 'standalone'` for Docker and the standalone build sits in `.next/standalone/`, you must copy `src/data/` next to it — most Dockerfiles do `COPY src/data ./src/data`. See Step 6.)

### Step 2 — Copy / build the modules

Either copy pre-built `.db` files from your translations library, or **build them from the SQL bundled in this skill** (see "Authoring / building `.db` modules"). Layout:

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
| `db.ts` | **VPS-simplified** connection manager — singleton per `.db`, opens the source directly with `readonly: true`. No `/tmp` copy, no `IS_PROD` branch. Exports `closeAll()` for graceful shutdown |
| `cache.ts` | `TranslationCache` — `Map<lang, Map<fullKey, value>>`, performs the merge order (base → niches → additional). Exports `invalidate()` |
| `server.ts` | Server-only API: `t()`, `getTranslations()`, `getProducts()`, `getSeoMetadata()`, `getMediaMetadata()`, `getActiveLanguages()`, `getSettings()` |
| `client.ts` | `'use client'` — `<I18nProvider>`, `useT()`, `useScopedT()`, `useLocale()` |
| `index.ts` | Server re-export |

**The VPS `db.ts` is the only runtime difference from the Vercel skill** — direct open, no copy:

```ts
export function openDb(sourcePath: string): Database.Database {
  const cached = handles.get(sourcePath);
  if (cached) { /* validate + return cached */ }
  const db = new Database(sourcePath, { readonly: true, fileMustExist: true });
  handles.set(sourcePath, db);
  return db;
}
```

No `os.tmpdir()`, no `fs.copyFileSync`, no `mtime`/`size` re-check. Bonus export `closeAll()` — useful for SIGTERM handlers in containers.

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

> **Local = production on VPS.** There's no `/tmp` indirection: dev and prod both read directly from `src/data/`. A plain `npm run build && npm start` reflects exactly what the server will serve — no special `NODE_ENV` dance needed.

### Step 6 — Deploy to VPS

Whatever pipeline you have (Docker, pm2, systemd, Coolify, Dokku). The only constraint: `src/data/**/*.db` must end up on disk next to the running Node process.

**Dockerfile snippet** (if using `output: 'standalone'`):

```dockerfile
# After the standalone build is copied:
COPY --from=builder /app/src/data ./src/data
```

**pm2 / systemd** — no special steps. Standard `next start` reads from the project root.

### Step 7 — Hot-swap support (optional)

To replace a `.db` module without restarting Node:

1. Build/upload the new `.db` to a staging path (e.g. `/tmp/niche-coffee-shop.db.new`).
2. Use [`scripts/hot-swap-db.sh`](scripts/hot-swap-db.sh) — it validates the 4 tables, checkpoints WAL, then atomically `mv`s over the target (`rename(2)` is atomic on POSIX: readers see either the old or new file, never half-written).
3. Call `invalidate()` (exported from `cache.ts`) to drop the cached `Database` handle and merged `Map`. Either:
   - Expose an admin endpoint: `POST /api/admin/invalidate-i18n` → calls `invalidate()`, or
   - Restart the Node process (`pm2 reload`, `systemctl restart`, `docker restart`) — still no rebuild.

```bash
./scripts/hot-swap-db.sh \
  /tmp/niche-coffee-shop.db.new \
  /var/www/coffee/src/data/modules/niche-coffee-shop.db

curl -X POST -H "Authorization: Bearer $ADMIN_TOKEN" \
  https://yoursite.com/api/admin/invalidate-i18n
```

After invalidation, the next request reopens the new `.db` and rebuilds the translation map. Zero downtime, zero rebuild.

## Authoring / building `.db` modules from SQL

You don't need the upstream library to get working `.db` files — **this skill bundles the full SQL source in `assets/sql/` and the builder in `scripts/apply_sql.py`**. Use this when you have no pre-built `.db`, when you want to bootstrap a fresh set, or when you're creating/extending a module. (The output `.db` files are byte-identical to what the Vercel skill produces — same library, different runtime.)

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

### Before committing or syncing any `.db`

Run [`scripts/cleanup-sqlite-wal.py`](scripts/cleanup-sqlite-wal.py) — `apply_sql.py` (and any `sqlite3` CLI write) can leave the DB in WAL mode, and the `-wal` sidecar holds writes that git (and `rsync`/`docker cp` of the main file alone) won't carry. See Troubleshooting → "Production reads stale `.db` after `rsync` / `docker cp`".

## Pitfalls / Gotchas

VPS-specific additions and the shared gotchas:

- ⚠️ **`journal_mode = WAL` is fine on VPS, but still kill it before commit/sync.** WAL works on a writable filesystem — no `SQLITE_CANTOPEN`. But `git` only tracks the main `.db`; if you sync the file between dev and server (`rsync`, ansible, `docker cp`) and forget to checkpoint, the server gets stale data. Run [`scripts/cleanup-sqlite-wal.py`](scripts/cleanup-sqlite-wal.py) before any sync. (`sqlite3` CLI re-enables WAL during edits even when the schema set `journal_mode = DELETE`.)
- ⚠️ **Hot-swap doesn't drop existing connections automatically.** Node holds the old inode open until the handle is closed. After `mv` you MUST call `invalidate()` (or restart Node) — otherwise live requests keep reading the old `.db` content even though the file on disk is new.
- ⚠️ **Atomic `mv` only on POSIX.** Windows hosts (rare for production but possible) don't have atomic rename for open files. On a Windows VPS — restart Node around the swap.
- ⚠️ **`output: 'standalone'` needs an explicit data copy.** The standalone bundle won't include `src/data/` unless you `COPY` it in the Dockerfile. Symptom: `ENOENT: src/data/settings.db` in container logs.
- ⚠️ **Concurrent writers from `sqlite3` CLI while Node reads.** SQLite serializes via locking, but `UPDATE`-ing from the CLI mid-request can produce `database is locked`. Prefer the hot-swap pattern (build a new `.db` offline → atomic replace → invalidate) over live edits.
- ⚠️ **Module merge order is mandatory.** Always: `base → niches (sort_order) → additional`. Reversed order means base accidentally overwrites niche keys → "why does my coffee-shop hero title show generic placeholder?"
- ⚠️ **Tone register fallback.** If `common.btn.submit.formal` is requested but missing, fall back to `common.btn.submit` (base key) **before** falling back to `fallback_language`. Order: register-strip → language-strip.
- ⚠️ **Node ABI mismatch.** `better-sqlite3` prebuilt binaries are pinned per Node major. Pin `engines.node` in `package.json` so dev and the server always run the same binary (`NODE_MODULE_VERSION` mismatch otherwise).
- ⚠️ **`getProducts/getSeoMetadata/getMediaMetadata` must fallback to fallback_language.** Unlike `t()` which falls back per key, these helpers return whole rows from one language. If you call `getProducts('ru', ...)` and only `en` rows exist, you get an empty array → UI renders nothing. `server.ts` does the fallback (`if rows.length === 0 → queryFor(fallback)`); ensure your copy is up to date.
- ⚠️ **Library `lang code` vs consumer middleware mismatch.** Library uses ISO (`uk` for Ukrainian) but your project middleware may use a legacy convention (`ua`). Don't change either — instead mirror rows in your consumer's `sql-local/`: `INSERT OR REPLACE ... language='ua' SELECT ... language='uk'` applied to `settings.db.languages` and to every module's `translations`/`media_metadata`/`seo_metadata`/`products`. See Troubleshooting → "Dropdown shows wrong languages".
- ⚠️ **Library demo products will appear in your menu** if your component filters by `category`. Library `niche-coffee-shop.db` ships ~36 demo products for showcase. Your project-specific menu items live alongside them in the same `products` table. **Filter by an explicit `slug` whitelist in your page**, not by category, or they'll mix.

## Troubleshooting

Real-world prod bugs and how to diagnose them.

### Production reads stale `.db` after `rsync` / `docker cp`

**Symptom:** synced a new `.db` to the server, the application still serves old content.

**Diagnosis:** check for WAL sidecars on the SOURCE machine:
```bash
ls -la src/data/**/*.db-wal src/data/**/*.db-shm 2>&1
```

If sidecars exist, recent writes are in WAL, but `rsync` of the main `.db` alone leaves WAL behind on the source — the server gets the stale main file.

**Fix:** before any sync, run `python scripts/cleanup-sqlite-wal.py` to checkpoint and remove sidecars. Then `rsync`. The script is idempotent — make it a pre-sync habit.

### Hot-swap done but app still serves old translations

**Symptom:** after `mv new.db old.db`, the next page request still shows old text.

**Cause:** `cache.ts` keeps `cachedModules` and `translationCache` populated from before the swap; `db.ts` keeps the handle map pointing at the old inode.

**Fix:** call `invalidate()` (exported from `cache.ts`):
```ts
// some admin endpoint
import { invalidate } from "@/lib/i18n";
invalidate();  // clears all locale caches + module registry + handle map
```

Or restart the Node process — `pm2 reload <app>`, `systemctl restart <app>`, `docker restart <container>`.

### `ENOENT: src/data/settings.db` in Docker

**Symptom:** container starts, app crashes on first request with file-not-found for the settings DB.

**Cause:** `output: 'standalone'` copies only what the Next.js tracer sees; `.db` files aren't tracked as JS imports.

**Fix in Dockerfile** (after the standalone copy line):
```dockerfile
COPY --from=builder /app/src/data ./src/data
```

Alternative: don't use `output: 'standalone'` — full `next start` from the project root reads `src/data/` naturally.

### Live edit via `sqlite3` CLI on the server gives `database is locked`

**Symptom:** running `sqlite3 src/data/modules/niche-X.db "UPDATE ..."` on the prod server produces "database is locked" or hangs.

**Cause:** Node has a long-lived read handle to that file. SQLite serializes writes.

**Fix:** prefer the hot-swap pattern (build a new DB offline → atomic `mv` → `invalidate()`). For one-off small UPDATEs, briefly stop Node, run the UPDATE, restart. For frequent edits, expose an admin endpoint that calls `invalidate()` after each batch.

### Dropdown shows wrong languages (missing one, or has wrong code like `uk` instead of `ua`)

**Symptom:** language switcher shows 3 of 4 expected languages, or a library-standard code (`uk`) when your middleware expects a project convention (`ua`). Clicking the wrong code → 404 or slug concatenation like `/ru/uk/page`.

**Diagnosis:**
```bash
sqlite3 src/data/settings.db "SELECT code, active FROM languages WHERE active=1 ORDER BY code;"
```

If the output doesn't match your middleware's locale list — that's the bug.

**Common causes:**
1. WAL state issue (see "stale after rsync" above).
2. SQL apply order: if `01-add-ua-alias-of-uk.sql` INSERTs a `ua` row inheriting `active` from `uk`, and `03-...sql` already deactivated `uk`, then `ua` is inserted with `active=0` and never explicitly activated.

**Fix:** make the consumer SQL idempotent — activate target codes explicitly:
```sql
UPDATE languages SET active=0 WHERE code='uk';
UPDATE languages SET active=1 WHERE code IN ('en','ru','ua','kk');
```

### Slug concatenation when switching language (e.g. `/ru/uk/cafe-3`)

**Symptom:** clicking a language navigates to a URL that prepends the new locale instead of replacing — `/ru/cafe-3` + click UK → `/ru/uk/cafe-3` and 404s.

**Cause:** the dropdown sent a locale code your middleware doesn't recognize (`uk` not in its known list). Middleware treats the unknown segment as a sub-path and wraps it with the current locale.

**Fix:** ensure `settings.db.languages` only has codes your middleware knows. Never let the DB contain a locale code outside your middleware's whitelist as `active=1`.

### Product cards render with empty grey image boxes

**Symptom:** `MenuSection` shows product names and prices but images are missing (grey placeholders).

**Diagnosis:**
```bash
sqlite3 src/data/modules/niche-coffee-shop.db "SELECT slug FROM products WHERE language='en' AND slug='YOUR-SLUG';"
sqlite3 src/data/modules/niche-coffee-shop.db "SELECT media_key, src FROM media_metadata WHERE media_key='product.YOUR-SLUG.thumbnail';"
```

**Cause:** products and `media_metadata` are separate tables — having a product doesn't auto-create its image entry. Project-added products have no media until you write `media_metadata` rows for them.

**Fix:** for each project product, add a `media_metadata` row (`media_key = product.{slug}.thumbnail`):
```sql
INSERT OR REPLACE INTO media_metadata (id, module, language, media_type, media_key, src, alt, width, height, mime_type) VALUES
  ('cof-en-med-XXX', 'coffee-shop', 'en', 'image', 'product.YOUR-SLUG.thumbnail',
   '/images/menu/coffee/...', 'Alt text', 1024, 1024, 'image/webp');
```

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
- [`assets/lib-i18n/config.ts`](assets/lib-i18n/config.ts) — paths + types (identical to the Vercel skill)
- [`assets/lib-i18n/db.ts`](assets/lib-i18n/db.ts) — **VPS-simplified** connection manager (no `/tmp` copy, direct readonly open, exports `closeAll()`)
- [`assets/lib-i18n/cache.ts`](assets/lib-i18n/cache.ts) — `TranslationCache` with merge logic + `invalidate()` (identical to the Vercel skill)
- [`assets/lib-i18n/server.ts`](assets/lib-i18n/server.ts) — server API with fallback merges (identical to the Vercel skill)
- [`assets/lib-i18n/client.ts`](assets/lib-i18n/client.ts) — `<I18nProvider>` + `useT`/`useScopedT`/`useLocale` (identical to the Vercel skill)
- [`assets/lib-i18n/index.ts`](assets/lib-i18n/index.ts) — server re-export (identical to the Vercel skill)
- [`assets/next.config.snippet.ts`](assets/next.config.snippet.ts) — single key: `serverExternalPackages` (no `outputFileTracingIncludes`)
- [`assets/LanguageSwitcherCommon.tsx`](assets/LanguageSwitcherCommon.tsx) — themeable language dropdown (self-contained custom, no Radix; optional `defaultLocale` prop for hidden-default setups). See Step 4b
- [`assets/set-locale-attributes.tsx`](assets/set-locale-attributes.tsx) — sets `<html lang/dir>` for RTL/SEO/a11y. See Step 4b

**Authoring / build — produce the `.db` files (run from anywhere; not shipped to the consumer):**
- [`assets/sql/`](assets/sql/) — the full SQL pipeline: `000-settings-seed` + `001/002/003` schema, `010–022` base content, `050–076` coffee + `100/110/250/300` other niches, `099` module registry, and `ru/ua/kk/` per-language seeds. Build into `.db` with `apply_sql.py`
- [`scripts/apply_sql.py`](scripts/apply_sql.py) — applies numbered `.sql` → `.db` in sorted order; splits statements, gracefully skips duplicate-column `ALTER`s. `--file` / `--dir --pattern` / `--dry-run`
- [`scripts/scan_db.py`](scripts/scan_db.py) — inspects every `.db` in the cwd: schema + first 5 rows per table → `db_report.txt`
- [`scripts/rebrand.py`](scripts/rebrand.py) — swap the demo brand + contact email for your own across built `.db` files (display text only; slugs/ids preserved). `--brand` / `--email` / `--dry-run`
- [`scripts/cleanup-sqlite-wal.py`](scripts/cleanup-sqlite-wal.py) — pre-commit / pre-sync WAL checkpoint utility: checkpoints WAL into main, deletes `-shm`/`-wal`/`-journal` sidecars. Run after any `apply_sql.py` / `sqlite3` session. Idempotent, supports `--dry-run`

**VPS-only operations:**
- [`scripts/hot-swap-db.sh`](scripts/hot-swap-db.sh) — atomic `.db` replace on a running server: validates the 4 tables, checkpoints WAL, then `mv -f` over the target. Pair with `invalidate()` (see Step 7)

**Reference docs:**
- [`references/key-naming.md`](references/key-naming.md) — full snake_case naming convention with examples
- [`references/merge-logic.md`](references/merge-logic.md) — exact merge precedence rules

> **Source of `.db` modules:** This skill ships the full **SQL source** (`assets/sql/`) and **build tooling** (`scripts/apply_sql.py`) — enough to build every module from scratch — but intentionally **not** the heavy pre-compiled `.db` binaries (they're large and evolve independently). For a project, either build the `.db` from the bundled SQL (see "Authoring / building `.db` modules") or copy pre-built `.db` files out of your translations library. The `.db` files are byte-identical to what the Vercel skill consumes.

## Why a separate skill (not one with a `target` flag)

Considered making `epic-sqlite-i18n-vercel` accept a `target: 'vercel' | 'vps'` flag and branching in `db.ts`. Rejected because:

1. **Different optimal `next.config.ts`** — Vercel needs `outputFileTracingIncludes`, VPS doesn't.
2. **Different operational tooling** — VPS adds `hot-swap-db.sh`; Vercel has no meaningful equivalent (redeploy is the only path).
3. **Different mental model for the user** — "I'm on Vercel" vs "I'm on a VPS" is decided at project start, not per-component.
4. **AI skill triggering** — auto-trigger via description works better with two narrow skills than one broad. "I'm on Hetzner with Docker" triggers vps cleanly; "Vercel SQLITE_CANTOPEN" triggers vercel cleanly.

If you need a third variant (Cloudflare D1, Turso libSQL, etc.) — it's a separate skill again, not a flag.

## Related skills

- `epic-sqlite-i18n-vercel` — paired sibling for Vercel / AWS Lambda / read-only filesystems (adds the `/tmp` copy hack, requires `outputFileTracingIncludes`).
- `epic-sql-files-workflow` — convention for numbered SQL files (`001-`, `002-`, …) that author the `.db` modules in the library.
- `epic-i18n-key-naming-snake-case` (TODO) — the snake_case + `.v1/.formal` convention extracted as a portable rule.
