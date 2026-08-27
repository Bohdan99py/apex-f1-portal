-- ============================================================
-- kk/053-coffee-hero.sql
-- Kazakh seed mirroring sql/053-coffee-hero.sql (English).
-- Source: src/locales/a1/kk/landings/r005-hero.ts of EpicMindArt-Portfolio-Site-Coffee
-- Target: modules/niche-coffee-shop.db
-- Scope: v1 variants + features + scroll.
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-kk-her-001', 'coffee-shop', 'kk', 'hero', 'badge.v1', '2026 жылдан бері елдегі ең үздік кофе'),
  ('cof-kk-her-010', 'coffee-shop', 'kk', 'hero', 'title.v1.line1', 'Оятатын'),
  ('cof-kk-her-011', 'coffee-shop', 'kk', 'hero', 'title.v1.line2', 'хош иіс'),
  ('cof-kk-her-020', 'coffee-shop', 'kk', 'hero', 'subtitle.v1', 'Әрбір кесе — бұл дәндердің, шеберліктің және құштарлықтың мінсіз үйлесімі арқылы баяндалған хикая'),
  ('cof-kk-her-030', 'coffee-shop', 'kk', 'hero', 'cta.primary.v1', 'Көбірек білу'),
  ('cof-kk-her-032', 'coffee-shop', 'kk', 'hero', 'cta.secondary.v1', 'Мәзірді көру'),
  ('cof-kk-her-040', 'coffee-shop', 'kk', 'hero', 'features.roasting.title', 'Авторлық қуыру'),
  ('cof-kk-her-041', 'coffee-shop', 'kk', 'hero', 'features.roasting.desc', 'Кәсіби жабдықта шағын партиялармен қуырамыз'),
  ('cof-kk-her-042', 'coffee-shop', 'kk', 'hero', 'features.quality.title', 'Жоғары сұрып'),
  ('cof-kk-her-043', 'coffee-shop', 'kk', 'hero', 'features.quality.desc', 'Тек фермерлерден тікелей алынған specialty coffee'),
  ('cof-kk-her-044', 'coffee-shop', 'kk', 'hero', 'features.fresh.title', 'Балғындық'),
  ('cof-kk-her-045', 'coffee-shop', 'kk', 'hero', 'features.fresh.desc', 'Тапсырыс бойынша қуыру және жылдам жеткізу'),
  ('cof-kk-her-050', 'coffee-shop', 'kk', 'hero', 'scroll', 'Төменге айналдырыңыз');
