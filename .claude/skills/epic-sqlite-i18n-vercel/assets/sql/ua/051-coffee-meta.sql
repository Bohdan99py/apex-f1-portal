-- ============================================================
-- ua/051-coffee-meta.sql
-- Ukrainian seed mirroring sql/051-coffee-meta.sql
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-ua-met-001', 'coffee-shop', 'ua', 'meta', 'copyright.prefix', '©'),
  ('cof-ua-met-002', 'coffee-shop', 'ua', 'meta', 'copyright.suffix', 'Всі права захищено.'),
  ('cof-ua-met-003', 'coffee-shop', 'ua', 'meta', 'studio.name', 'EpicMindArt'),
  ('cof-ua-met-004', 'coffee-shop', 'ua', 'meta', 'studio.prefix_designed_by', 'Дизайн від'),
  ('cof-ua-met-005', 'coffee-shop', 'ua', 'meta', 'studio.back_to_portfolio', 'Повернутися до портфоліо'),
  ('cof-ua-met-006', 'coffee-shop', 'ua', 'meta', 'credits', 'Створено з великою кількістю кави'),
  ('cof-ua-met-007', 'coffee-shop', 'ua', 'meta', 'default_currency.name', 'USD'),
  ('cof-ua-met-008', 'coffee-shop', 'ua', 'meta', 'default_currency.short', 'Долар США'),
  ('cof-ua-met-009', 'coffee-shop', 'ua', 'meta', 'default_currency.symbol', '$'),
  ('cof-ua-met-010', 'coffee-shop', 'ua', 'meta', 'default_currency.position', 'before');
