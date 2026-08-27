-- ============================================================
-- ru/055-coffee-menu.sql — Russian seed for menu namespace
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-ru-mnu-001', 'coffee-shop', 'ru', 'menu', 'badge', 'Наше меню'),
  ('cof-ru-mnu-010', 'coffee-shop', 'ru', 'menu', 'title.v1', 'Еда и напитки в кофейне'),
  ('cof-ru-mnu-011', 'coffee-shop', 'ru', 'menu', 'title.v2', 'Ассортимент'),
  ('cof-ru-mnu-020', 'coffee-shop', 'ru', 'menu', 'subtitle.v1', 'Каждый напиток приготовлен с любовью и вниманием к деталям'),
  ('cof-ru-mnu-021', 'coffee-shop', 'ru', 'menu', 'subtitle.v2', 'От завтраков и сэндвичей до авторских напитков и десертов'),
  ('cof-ru-mnu-022', 'coffee-shop', 'ru', 'menu', 'subtitle.v3', 'От классики до эксклюзивных авторских смесей — найдите свой идеальный вкус'),
  ('cof-ru-mnu-030', 'coffee-shop', 'ru', 'menu', 'cta.v1', 'Не нашли что искали? У нас есть еще много вкусных напитков!'),
  ('cof-ru-mnu-031', 'coffee-shop', 'ru', 'menu', 'cta_button.v1', 'Полное меню'),
  ('cof-ru-mnu-032', 'coffee-shop', 'ru', 'menu', 'cta_button.v2', 'Заказать'),
  ('cof-ru-mnu-040', 'coffee-shop', 'ru', 'menu', 'service_hours', 'Полное меню: 7:30 — 14:40');
