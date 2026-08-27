-- ============================================================
-- ru/053-coffee-hero.sql
-- Russian seed mirroring sql/053-coffee-hero.sql (English).
-- Source: src/locales/a1/ru/landings/r005-hero.ts of EpicMindArt-Portfolio-Site-Coffee
-- Target: modules/niche-coffee-shop.db
-- Scope: v1 variants + features + scroll. Other variants (v2–v4) added on demand.
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-ru-her-001', 'coffee-shop', 'ru', 'hero', 'badge.v1', 'Лучший кофе в стране с 2026 года'),
  ('cof-ru-her-010', 'coffee-shop', 'ru', 'hero', 'title.v1.line1', 'Аромат, который'),
  ('cof-ru-her-011', 'coffee-shop', 'ru', 'hero', 'title.v1.line2', 'пробуждает'),
  ('cof-ru-her-020', 'coffee-shop', 'ru', 'hero', 'subtitle.v1', 'Каждая чашка — это история, рассказанная через идеальное сочетание зерен, мастерства и страсти'),
  ('cof-ru-her-030', 'coffee-shop', 'ru', 'hero', 'cta.primary.v1', 'Узнать больше'),
  ('cof-ru-her-032', 'coffee-shop', 'ru', 'hero', 'cta.secondary.v1', 'Посмотреть меню'),
  ('cof-ru-her-040', 'coffee-shop', 'ru', 'hero', 'features.roasting.title', 'Авторская обжарка'),
  ('cof-ru-her-041', 'coffee-shop', 'ru', 'hero', 'features.roasting.desc', 'Обжариваем малыми партиями на профоборудовании'),
  ('cof-ru-her-042', 'coffee-shop', 'ru', 'hero', 'features.quality.title', 'Высший сорт'),
  ('cof-ru-her-043', 'coffee-shop', 'ru', 'hero', 'features.quality.desc', 'Только specialty coffee напрямую от фермеров'),
  ('cof-ru-her-044', 'coffee-shop', 'ru', 'hero', 'features.fresh.title', 'Свежесть'),
  ('cof-ru-her-045', 'coffee-shop', 'ru', 'hero', 'features.fresh.desc', 'Обжарка под заказ и быстрая доставка'),
  ('cof-ru-her-050', 'coffee-shop', 'ru', 'hero', 'scroll', 'Прокрутите вниз');
