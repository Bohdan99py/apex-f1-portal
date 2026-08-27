-- ============================================================
-- ru/051-coffee-meta.sql
-- Russian seed mirroring sql/051-coffee-meta.sql
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-ru-met-001', 'coffee-shop', 'ru', 'meta', 'copyright.prefix', '©'),
  ('cof-ru-met-002', 'coffee-shop', 'ru', 'meta', 'copyright.suffix', 'Все права защищены.'),
  ('cof-ru-met-003', 'coffee-shop', 'ru', 'meta', 'studio.name', 'EpicMindArt'),
  ('cof-ru-met-004', 'coffee-shop', 'ru', 'meta', 'studio.prefix_designed_by', 'Дизайн от'),
  ('cof-ru-met-005', 'coffee-shop', 'ru', 'meta', 'studio.back_to_portfolio', 'Вернуться в портфолио'),
  ('cof-ru-met-006', 'coffee-shop', 'ru', 'meta', 'credits', 'Сделано с большим количеством кофе'),
  ('cof-ru-met-007', 'coffee-shop', 'ru', 'meta', 'default_currency.name', 'USD'),
  ('cof-ru-met-008', 'coffee-shop', 'ru', 'meta', 'default_currency.short', 'Доллар США'),
  ('cof-ru-met-009', 'coffee-shop', 'ru', 'meta', 'default_currency.symbol', '$'),
  ('cof-ru-met-010', 'coffee-shop', 'ru', 'meta', 'default_currency.position', 'before');
