-- ru/070b-coffee-incafe-products-classics-and-bakery.sql
-- Russian seed for cafe-3 products (name + description)

INSERT OR REPLACE INTO products (id, module, slug, language, name, description, category, price, currency, sort_order, extra_json) VALUES
  ('cof-ru-prd-100', 'coffee-shop', 'latte', 'ru', 'Латте', 'Эспрессо с пропаренным молоком и тонким слоем пены', 'classics', 4.50, 'USD', 100, '{"stock": 50}'),
  ('cof-ru-prd-101', 'coffee-shop', 'cappuccino', 'ru', 'Капучино', 'Эспрессо с равными частями пропаренного молока и пены', 'classics', 4.00, 'USD', 101, '{"stock": 50}'),
  ('cof-ru-prd-102', 'coffee-shop', 'americano', 'ru', 'Американо', 'Эспрессо, разбавленный горячей водой — чистый мягкий вкус', 'classics', 3.50, 'USD', 102, '{"stock": 50}'),
  ('cof-ru-prd-103', 'coffee-shop', 'mocha', 'ru', 'Мокко', 'Эспрессо, пропаренное молоко и насыщенный шоколад', 'classics', 5.00, 'USD', 103, '{"stock": 50}'),
  ('cof-ru-prd-110', 'coffee-shop', 'pumpkin-spice-latte', 'ru', 'Тыквенный латте', 'Эспрессо с тыквенными специями, пропаренным молоком и взбитыми сливками', 'seasonal', 5.50, 'USD', 110, '{"stock": 30}'),
  ('cof-ru-prd-111', 'coffee-shop', 'matcha-latte', 'ru', 'Матча латте', 'Премиальная японская матча, взбитая с пропаренным молоком', 'seasonal', 5.25, 'USD', 111, '{"stock": 30}'),
  ('cof-ru-prd-112', 'coffee-shop', 'flat-white', 'ru', 'Флэт-уайт', 'Два ристретто с бархатистой микропеной', 'seasonal', 4.75, 'USD', 112, '{"stock": 30}'),
  ('cof-ru-prd-113', 'coffee-shop', 'raf-coffee', 'ru', 'Раф', 'Эспрессо, сливки и ванильный сахар — шелковистый и ароматный', 'seasonal', 5.00, 'USD', 113, '{"stock": 30}'),
  ('cof-ru-prd-120', 'coffee-shop', 'danish-chocolate-croissant', 'ru', 'Шоколадный круассан', 'Маслянистый слоёный круассан с тёмным шоколадом', 'bakery-sweet', 3.50, 'USD', 120, '{"stock": 24}'),
  ('cof-ru-prd-121', 'coffee-shop', 'bakery-walnut-cinnamon-roll', 'ru', 'Булочка с корицей и орехом', 'Мягкая булочка с корицей, жареным грецким орехом и сливочной глазурью', 'bakery-sweet', 4.00, 'USD', 121, '{"stock": 18}'),
  ('cof-ru-prd-122', 'coffee-shop', 'muffin', 'ru', 'Черничный маффин', 'Свежевыпеченный маффин с черникой', 'bakery-sweet', 3.25, 'USD', 122, '{"stock": 24}'),
  ('cof-ru-prd-123', 'coffee-shop', 'ind-chocolate-chip-cookie', 'ru', 'Печенье с шоколадной крошкой', 'Хрустящее снаружи, мягкое внутри, с кусочками тёмного шоколада', 'bakery-sweet', 2.75, 'USD', 123, '{"stock": 36}'),
  ('cof-ru-prd-130', 'coffee-shop', 'espresso', 'ru', 'Эспрессо', 'Одна порция нашего фирменного бленда — насыщенный и полнотелый', 'espresso', 2.50, 'USD', 130, '{"stock": 100}'),
  ('cof-ru-prd-131', 'coffee-shop', 'caramel-macchiato', 'ru', 'Карамель макиато', 'Ванильное молоко, эспрессо сверху и карамельный соус', 'espresso', 5.25, 'USD', 131, '{"stock": 40}'),
  ('cof-ru-prd-132', 'coffee-shop', 'cortado', 'ru', 'Кортадо', 'Равные части эспрессо и тёплого молока — насыщенный и мягкий', 'espresso', 4.00, 'USD', 132, '{"stock": 30}'),
  ('cof-ru-prd-133', 'coffee-shop', 'cold-brew', 'ru', 'Колд-брю', 'Холодное настаивание 18 часов, подаётся со льдом', 'espresso', 4.75, 'USD', 133, '{"stock": 40}');
