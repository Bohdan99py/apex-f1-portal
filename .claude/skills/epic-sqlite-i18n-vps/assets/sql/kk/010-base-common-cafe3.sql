-- kk/010-base-common-cafe3.sql — Kazakh seed for base/common (keys used by cafe-3)
-- Subset of 010-base-common.sql; expand when other consumers need more.

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-kk-com-001', 'base', 'kk', 'common', 'btn.back_to_top', 'Жоғарыға'),
  ('base-kk-com-002', 'base', 'kk', 'common', 'btn.order_now', 'Тапсырыс беру'),
  ('base-kk-com-003', 'base', 'kk', 'common', 'label.loading', 'Жүктелуде...'),
  ('base-kk-com-004', 'base', 'kk', 'common', 'label.popular', 'Танымал'),
  ('base-kk-com-005', 'base', 'kk', 'common', 'a11y.image_alt', 'Декоративтік сурет');
