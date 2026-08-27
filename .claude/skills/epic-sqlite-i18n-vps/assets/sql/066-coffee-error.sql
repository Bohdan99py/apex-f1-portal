-- ============================================================
-- 066-coffee-error.sql
-- Coffee shop: error namespace (404, maintenance)
-- Source: general/r404-page404-all.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-err-001', 'coffee-shop', 'en', 'error', 'page404.title', 'Page Not Found'),
  ('cof-en-err-002', 'coffee-shop', 'en', 'error', 'page404.desc', 'Looks like you are trying to brew coffee from an empty bag. This page doesn''t exist.'),
  ('cof-en-err-003', 'coffee-shop', 'en', 'error', 'page404.back_home', 'Return to Homepage'),
  ('cof-en-err-004', 'coffee-shop', 'en', 'error', 'maintenance.title', 'Under Maintenance'),
  ('cof-en-err-005', 'coffee-shop', 'en', 'error', 'maintenance.desc', 'We are currently cleaning the coffee grinder and will be back shortly!');
