-- ua/066-coffee-error.sql — Ukrainian seed for error namespace

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-ua-err-001', 'coffee-shop', 'ua', 'error', 'page404.title', 'Сторінку не знайдено'),
  ('cof-ua-err-002', 'coffee-shop', 'ua', 'error', 'page404.desc', 'Схоже, ви намагаєтесь заварити каву з порожнього пакета. Цієї сторінки не існує.'),
  ('cof-ua-err-003', 'coffee-shop', 'ua', 'error', 'page404.back_home', 'Повернутися на головну'),
  ('cof-ua-err-010', 'coffee-shop', 'ua', 'error', 'maintenance.title', 'На обслуговуванні'),
  ('cof-ua-err-011', 'coffee-shop', 'ua', 'error', 'maintenance.desc', 'Зараз ми чистимо кавомолку і скоро повернемося!');
