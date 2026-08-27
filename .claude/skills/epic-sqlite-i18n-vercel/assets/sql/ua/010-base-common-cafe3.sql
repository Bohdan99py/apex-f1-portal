-- ua/010-base-common-cafe3.sql — Ukrainian seed for base/common (keys used by cafe-3)
-- Subset of 010-base-common.sql; expand when other consumers need more.

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ua-com-001', 'base', 'ua', 'common', 'btn.back_to_top', 'Нагору'),
  ('base-ua-com-002', 'base', 'ua', 'common', 'btn.order_now', 'Замовити'),
  ('base-ua-com-003', 'base', 'ua', 'common', 'label.loading', 'Завантаження...'),
  ('base-ua-com-004', 'base', 'ua', 'common', 'label.popular', 'Популярне'),
  ('base-ua-com-005', 'base', 'ua', 'common', 'a11y.image_alt', 'Декоративне зображення');
