-- ============================================================
-- 067-coffee-featured-works.sql
-- Coffee shop: featured and works namespaces (landing page sections)
-- Source: r018-featured.ts, r019-works.ts
-- Target: modules/niche-coffee-shop.db
-- Note: Source files are placeholders ("Temporarily empty") — minimal entries
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-ftr-001', 'coffee-shop', 'en', 'featured', 'empty_field', 'Temporarily empty');

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-wrk-001', 'coffee-shop', 'en', 'works', 'empty_field', 'Temporarily empty');
