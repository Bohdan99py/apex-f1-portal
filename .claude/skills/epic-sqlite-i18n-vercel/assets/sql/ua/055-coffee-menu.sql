-- ============================================================
-- ua/055-coffee-menu.sql — Ukrainian seed for menu namespace
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-ua-mnu-001', 'coffee-shop', 'ua', 'menu', 'badge', 'Наше меню'),
  ('cof-ua-mnu-010', 'coffee-shop', 'ua', 'menu', 'title.v1', 'Їжа та напої в кав''ярні'),
  ('cof-ua-mnu-011', 'coffee-shop', 'ua', 'menu', 'title.v2', 'Асортимент'),
  ('cof-ua-mnu-020', 'coffee-shop', 'ua', 'menu', 'subtitle.v1', 'Кожен напій приготований з любов''ю та увагою до деталей'),
  ('cof-ua-mnu-021', 'coffee-shop', 'ua', 'menu', 'subtitle.v2', 'Від сніданків та сендвічів до авторських напоїв та десертів'),
  ('cof-ua-mnu-022', 'coffee-shop', 'ua', 'menu', 'subtitle.v3', 'Від класики до ексклюзивних авторських сумішей — знайдіть свій ідеальний смак'),
  ('cof-ua-mnu-030', 'coffee-shop', 'ua', 'menu', 'cta.v1', 'Не знайшли, що шукали? У нас є ще багато смачних напоїв!'),
  ('cof-ua-mnu-031', 'coffee-shop', 'ua', 'menu', 'cta_button.v1', 'Повне меню'),
  ('cof-ua-mnu-032', 'coffee-shop', 'ua', 'menu', 'cta_button.v2', 'Замовити'),
  ('cof-ua-mnu-040', 'coffee-shop', 'ua', 'menu', 'service_hours', 'Повне меню: 7:30 — 14:40');
