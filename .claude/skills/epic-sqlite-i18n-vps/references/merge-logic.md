# Merge logic — exact precedence rules

> What `cache.ts → loadFlat(language)` actually does. Read this when something shows up wrong and you need to know which `.db` is winning.

## High-level

```
settings.db / modules table → list of enabled module rows (sort_order ASC)
  ↓
For each enabled module .db:
  SELECT namespace, key, value FROM translations WHERE language = ?
  → write into result Map<"{namespace}.{key}", value>  (last-write-wins)
  ↓
Return the Map.
```

Last-write-wins means: **module order in `sort_order` decides who overwrites whom.** Lowest `sort_order` loads first, highest loads last and wins.

## Default sort_order

| sort_order | Module | Why this position |
|---|---|---|
| `0` | `base` | Universal copy; loads first so niches can override it |
| `10` | `coffee-shop` | Niches sit in the middle band (10–500). Niche-specific keys override base; base-namespace overrides (e.g. `common.btn.book_now`) get replaced with niche-specific phrasing |
| `20` | `saas-software` | |
| `30` | `restaurant` | |
| `40..500` | other 49 niches | |
| `999` | `additional` | Always last. Consumer-authored, **wins all conflicts** |

## Concrete example

Consider `common.btn.book_now`:

| Module | EN value | Override winner? |
|---|---|---|
| `base` (sort 0) | "Book now" | starts here |
| `coffee-shop` (sort 10) | "Order coffee" | overwrites base — niche wins |
| `additional` (sort 999) | "Reserve a table" | overwrites coffee-shop — consumer wins |

Final value at runtime: `"Reserve a table"`.

If the consumer removes the row from `additional`, the runtime falls back to `"Order coffee"` (coffee-shop). If they disable `coffee-shop` in `settings.modules.enabled = 0`, it falls back to `"Book now"` (base). Each level is independently togglable.

## Two distinct resolution chains

### 1. Module merge (per language)

Resolved at **cache load time** (once per language per process, then memoized).
Layered base → niches → additional.

### 2. Register fallback (per `t()` call)

Resolved at **call time**:

```
1. Try map["${fullKey}.${tone_register}"]   (e.g. common.btn.read_more.formal)
2. Try map["${fullKey}"]                     (e.g. common.btn.read_more)
3. Try fallback language flat map (same two-step)
4. Return fullKey itself
```

The register step happens **before** language fallback. Reason: a missing `.formal` variant in the target language should not silently switch the user to English. We'd rather show the neutral form in their own language.

## Things that break the model

- **Same `sort_order` for multiple modules** → SQLite returns them in some stable but unintuitive order. Always use unique `sort_order` values across the `modules` table.
- **Disabling `base`** (`enabled = 0` on the `base` row) → all niches lose their fallback for universal keys. Don't do this.
- **A niche shipping a `common.*` key** → legitimate override (niche-specific phrasing for a base button). But surprises debugging — if `common.btn.submit` shows weird text, grep across all niche `.db` files to see who wrote that namespace.
- **Disabling `additional`** → consumer's local overrides silently vanish. Always keep `additional` enabled even if its DB is empty.

## How to debug "wrong text on screen"

1. Open `settings.db`:
   ```sql
   SELECT name, enabled, sort_order, db_filename FROM modules ORDER BY sort_order;
   ```
   → confirm which modules are loaded and in what order.

2. For each enabled module, run:
   ```sql
   SELECT module, namespace, key, value FROM translations
   WHERE language = 'en' AND namespace = 'common' AND key = 'btn.book_now';
   ```
   → see who has the key. The one with the **highest `sort_order`** wins.

3. If nothing returns, the key is missing in this language. Check `fallback_language`:
   ```sql
   SELECT value FROM general WHERE name = 'fallback_language';
   ```
   → repeat step 2 with that language.

4. If still nothing, the key has never been authored. Add it via `translations-additional.db`.
