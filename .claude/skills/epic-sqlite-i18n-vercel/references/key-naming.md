# Key naming convention

> Reference for translation keys across all modules. Mirrors the translations library's `02-key-naming-convention.md`.

## Formula

```
{namespace}.{section}[.{element}][.{variant}][.{register}]
```

- `snake_case` inside each level.
- Dots `.` separate levels.
- No uppercase, no spaces, no hyphens inside levels.

## Examples

| Key | What it is |
|---|---|
| `common.btn.submit` | Universal "Submit" button label |
| `common.btn.add_to_cart` | Universal "Add to cart" button label |
| `hero.title.v1.line1` | Hero title, variant 1, line 1 |
| `hero.title.v2.line1` | Same slot, variant 2 (A/B / mockup choice) |
| `form.email.label` | Default email input label |
| `form.email.label.formal` | RU/DE/etc. — formal tone ("Ваш email") |
| `form.email.label.informal` | RU — informal tone ("Твой email") |
| `faq.items.001.question` | FAQ item #1, question |
| `faq.items.001.answer` | FAQ item #1, answer |
| `catalog.product.tres-banderas.name` | Product by slug |

## Variants (`.v1`, `.v2`, `.v3`)

Used when one logical slot has multiple author-provided options that a designer / consumer picks between (different hero copy for A/B tests, mockups, or seasonal swaps).

```
hero.title.v1.line1      "The aroma that"
hero.title.v1.line2      "awakens"
hero.title.v2.line1      "Where the perfect"
hero.title.v2.line2      "taste is born"
hero.title.v3.line1      "The Art of Fresh Roasting"
```

The consumer's component picks **one variant** and renders both lines. The other variants stay in the DB unused but available for hot-swap without redeploy.

## Register suffix (`.formal`, `.informal`)

Used in languages with formal/informal forms (RU, DE, FR, ES, JP, KO, ...). Default key is the **neutral** form; suffixes are the polite variants.

```
form.email.label                "Email"                        ← neutral / default
form.email.label.formal         "Ваш email"                    ← Russian formal (Вы)
form.email.label.informal       "Твой email"                   ← Russian informal (ты)
```

Runtime selection driven by `settings.general.tone_register` (`neutral` | `formal` | `informal`). When register is set:

1. Try `${fullKey}.${register}` first.
2. Fall back to `fullKey` (neutral).
3. Fall back to fallback language.
4. Return the key itself.

## Namespaces — base module

| Namespace | What lives here |
|---|---|
| `common` | btn.*, label.*, status.*, validation.*, product.* (in_stock / out_of_stock), a11y.* |
| `nav` | home, about, services, portfolio, blog, shop, contact, faq, pricing, login, register, ... |
| `footer` | brand.*, links.*, legal.*, newsletter.*, social.*, copyright.*, hours.* |
| `error` | 404.*, 500.*, maintenance.*, coming_soon.* |
| `auth` | login.*, register.*, logout, forgot_password.*, reset_password.*, verify_email.*, two_factor.*, social.* |
| `form` | name.*, email.*, phone.*, message.*, subject.*, company.*, website.*, password.*, confirm_password.*, agree_terms |
| `pagination` | next, back, first, last, page_of, showing, per_page, no_results, clear_filters, sort_by, sort.* |
| `date` | mon-sun (+ full), jan-dec (+ full), today, yesterday, tomorrow, just_now, minutes_ago, hours_ago, days_ago, at, open, closed |
| `currency` | USD/EUR/GBP/RUB/UAH/JPY/CNY/INR/BRL/KRW — .name + .symbol |
| `cookie` | consent.title/description/accept/decline/settings/necessary/analytics/marketing/save |
| `ecommerce` | cart.*, coupon.*, checkout.*, order.*, wishlist.*, review.*, shipping.*, returns.* |
| `blog` | latest_posts, read_time, author, published_on, tags, categories, comments, share, related_posts |
| `email` | welcome.*, order.*, reset.*, verify.*, footer.unsubscribe/rights/sent_by |

## Namespaces — niche modules

Each niche owns its own namespaces on top of `base`. Examples:

### `coffee-shop`

```
hero.{badge|title|subtitle|cta}.{v1..v4}[.{line1|line2}]
header.{brand|nav|cta|announcement}
footer.{brand|hours|contact|newsletter}
menu.{badge|title|subtitle|cta|categories}
about.{badge|title|mission|story|values|stats|team|process}
events / testimonials / reservations / loyalty / contact
faq.{badge|title|categories|items.{001..028}.{question|answer|category}}
catalog.{inCafe|shop}.{product|category|collection}.{slug}.{name|description|...}
legal.{privacy|terms|cookies|returns}.{title|content|sections}
portfolio.{badge|title|items|about|skills|contact}
meta.{studio|copyright|credits|currencies}
```

### `restaurant`

```
reservation.{title|form.party_size|form.date|form.time|status.confirmed|policy}
menu.{section|item|allergen|dietary|daily_special|course_type}
dining.{dine_in|takeout|delivery|curbside}
```

### `saas-software`

```
pricing.{plan.starter|plan.pro|plan.enterprise|billing.monthly|billing.annual}
features.{name|description|benefit|comparison}
trial.{cta|days|no_credit_card|expiration}
integrations.{title|category|count}
security.{gdpr|hipaa|soc2|encryption|sso}
docs.{api|getting_started|tutorial|knowledge_base}
```

## ID format (in DB)

`{module_prefix}-{lang}-{ns_prefix}-{number}`

| Module | Prefix |
|---|---|
| base | `base` |
| coffee-shop | `cof` |
| restaurant | `rst` |
| ecommerce-general | `eco` |
| saas-software | `sas` |
| medical-clinic | `med` |
| hotel-hospitality | `hot` |
| additional | `add` |

Examples:
- `base-en-com-001` — base / English / common / #1
- `cof-en-her-015` — coffee-shop / English / hero / #15
- `add-ru-cust-001` — additional / Russian / custom / #1

The ID is just a stable identifier for the row — it never appears at runtime, only in SQL files and DB management.
