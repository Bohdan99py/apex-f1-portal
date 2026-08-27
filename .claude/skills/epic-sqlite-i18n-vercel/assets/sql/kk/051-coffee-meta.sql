-- ============================================================
-- kk/051-coffee-meta.sql
-- Kazakh seed mirroring sql/051-coffee-meta.sql
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-kk-met-001', 'coffee-shop', 'kk', 'meta', 'copyright.prefix', '©'),
  ('cof-kk-met-002', 'coffee-shop', 'kk', 'meta', 'copyright.suffix', 'Барлық құқықтар қорғалған.'),
  ('cof-kk-met-003', 'coffee-shop', 'kk', 'meta', 'studio.name', 'EpicMindArt'),
  ('cof-kk-met-004', 'coffee-shop', 'kk', 'meta', 'studio.prefix_designed_by', 'Дизайнын жасаған'),
  ('cof-kk-met-005', 'coffee-shop', 'kk', 'meta', 'studio.back_to_portfolio', 'Портфолиоға оралу'),
  ('cof-kk-met-006', 'coffee-shop', 'kk', 'meta', 'credits', 'Көп мөлшердегі кофемен жасалған'),
  ('cof-kk-met-007', 'coffee-shop', 'kk', 'meta', 'default_currency.name', 'USD'),
  ('cof-kk-met-008', 'coffee-shop', 'kk', 'meta', 'default_currency.short', 'АҚШ доллары'),
  ('cof-kk-met-009', 'coffee-shop', 'kk', 'meta', 'default_currency.symbol', '$'),
  ('cof-kk-met-010', 'coffee-shop', 'kk', 'meta', 'default_currency.position', 'before');
