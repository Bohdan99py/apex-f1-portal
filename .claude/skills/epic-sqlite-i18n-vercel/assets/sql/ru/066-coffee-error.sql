-- ru/066-coffee-error.sql — Russian seed for error namespace

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-ru-err-001', 'coffee-shop', 'ru', 'error', 'page404.title', 'Страница не найдена'),
  ('cof-ru-err-002', 'coffee-shop', 'ru', 'error', 'page404.desc', 'Похоже, вы пытаетесь заварить кофе из пустого пакета. Этой страницы не существует.'),
  ('cof-ru-err-003', 'coffee-shop', 'ru', 'error', 'page404.back_home', 'Вернуться на главную'),
  ('cof-ru-err-010', 'coffee-shop', 'ru', 'error', 'maintenance.title', 'На обслуживании'),
  ('cof-ru-err-011', 'coffee-shop', 'ru', 'error', 'maintenance.desc', 'Сейчас мы чистим кофемолку и скоро вернёмся!');
