-- ============================================================
-- 051-coffee-meta.sql
-- Coffee shop: meta namespace (studio, copyright, currency defaults)
-- Source: r001-meta.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-met-001', 'coffee-shop', 'en', 'meta', 'studio.back_to_portfolio', 'Return to portfolio'),
  ('cof-en-met-002', 'coffee-shop', 'en', 'meta', 'studio.name', 'EpicMindArt'),
  ('cof-en-met-003', 'coffee-shop', 'en', 'meta', 'studio.prefix_designed_by', 'Designed by'),
  ('cof-en-met-004', 'coffee-shop', 'en', 'meta', 'copyright.prefix', '©'),
  ('cof-en-met-005', 'coffee-shop', 'en', 'meta', 'copyright.suffix', 'All rights reserved.'),
  ('cof-en-met-006', 'coffee-shop', 'en', 'meta', 'credits', 'Made with lots of coffee'),
  ('cof-en-met-007', 'coffee-shop', 'en', 'meta', 'default_currency.name', 'USD'),
  ('cof-en-met-008', 'coffee-shop', 'en', 'meta', 'default_currency.short', 'US Dollar'),
  ('cof-en-met-009', 'coffee-shop', 'en', 'meta', 'default_currency.symbol', '$'),
  ('cof-en-met-010', 'coffee-shop', 'en', 'meta', 'default_currency.position', 'before');
