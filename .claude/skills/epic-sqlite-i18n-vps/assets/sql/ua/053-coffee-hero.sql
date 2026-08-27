-- ============================================================
-- ua/053-coffee-hero.sql
-- Ukrainian seed mirroring sql/053-coffee-hero.sql (English).
-- Note: project URL convention uses `ua` (ISO standard is `uk`).
-- Source: src/locales/a1/ua/landings/r005-hero.ts of EpicMindArt-Portfolio-Site-Coffee
-- Target: modules/niche-coffee-shop.db
-- Scope: v1 variants + features + scroll.
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-ua-her-001', 'coffee-shop', 'ua', 'hero', 'badge.v1', 'Найкраща кава в країні з 2026 року'),
  ('cof-ua-her-010', 'coffee-shop', 'ua', 'hero', 'title.v1.line1', 'Аромат, що'),
  ('cof-ua-her-011', 'coffee-shop', 'ua', 'hero', 'title.v1.line2', 'пробуджує'),
  ('cof-ua-her-020', 'coffee-shop', 'ua', 'hero', 'subtitle.v1', 'Кожна чашка — це історія, розказана через ідеальне поєднання зерен, майстерності та пристрасті'),
  ('cof-ua-her-030', 'coffee-shop', 'ua', 'hero', 'cta.primary.v1', 'Дізнатися більше'),
  ('cof-ua-her-032', 'coffee-shop', 'ua', 'hero', 'cta.secondary.v1', 'Переглянути меню'),
  ('cof-ua-her-040', 'coffee-shop', 'ua', 'hero', 'features.roasting.title', 'Авторське обсмаження'),
  ('cof-ua-her-041', 'coffee-shop', 'ua', 'hero', 'features.roasting.desc', 'Обсмажуємо малими партіями на професійному обладнанні'),
  ('cof-ua-her-042', 'coffee-shop', 'ua', 'hero', 'features.quality.title', 'Найвищий ґатунок'),
  ('cof-ua-her-043', 'coffee-shop', 'ua', 'hero', 'features.quality.desc', 'Тільки specialty coffee безпосередньо від фермерів'),
  ('cof-ua-her-044', 'coffee-shop', 'ua', 'hero', 'features.fresh.title', 'Свіжість'),
  ('cof-ua-her-045', 'coffee-shop', 'ua', 'hero', 'features.fresh.desc', 'Обсмаження під замовлення та швидка доставка'),
  ('cof-ua-her-050', 'coffee-shop', 'ua', 'hero', 'scroll', 'Гортайте вниз');
