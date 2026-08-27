-- ua/070b-coffee-incafe-products-classics-and-bakery.sql
-- Ukrainian seed for cafe-3 products (name + description)

INSERT OR REPLACE INTO products (id, module, slug, language, name, description, category, price, currency, sort_order, extra_json) VALUES
  ('cof-ua-prd-100', 'coffee-shop', 'latte', 'ua', 'Латте', 'Еспресо з парованим молоком та тонким шаром піни', 'classics', 4.50, 'USD', 100, '{"stock": 50}'),
  ('cof-ua-prd-101', 'coffee-shop', 'cappuccino', 'ua', 'Капучино', 'Еспресо з рівними частинами парованого молока та піни', 'classics', 4.00, 'USD', 101, '{"stock": 50}'),
  ('cof-ua-prd-102', 'coffee-shop', 'americano', 'ua', 'Американо', 'Еспресо, розведене гарячою водою — чистий м''який смак', 'classics', 3.50, 'USD', 102, '{"stock": 50}'),
  ('cof-ua-prd-103', 'coffee-shop', 'mocha', 'ua', 'Мокко', 'Еспресо, пароване молоко та насичений шоколад', 'classics', 5.00, 'USD', 103, '{"stock": 50}'),
  ('cof-ua-prd-110', 'coffee-shop', 'pumpkin-spice-latte', 'ua', 'Гарбузовий латте', 'Еспресо з гарбузовими спеціями, парованим молоком та збитими вершками', 'seasonal', 5.50, 'USD', 110, '{"stock": 30}'),
  ('cof-ua-prd-111', 'coffee-shop', 'matcha-latte', 'ua', 'Матча латте', 'Преміальна японська матча, збита з парованим молоком', 'seasonal', 5.25, 'USD', 111, '{"stock": 30}'),
  ('cof-ua-prd-112', 'coffee-shop', 'flat-white', 'ua', 'Флет-вайт', 'Два рістрето з оксамитовою мікропіною', 'seasonal', 4.75, 'USD', 112, '{"stock": 30}'),
  ('cof-ua-prd-113', 'coffee-shop', 'raf-coffee', 'ua', 'Раф', 'Еспресо, вершки та ванільний цукор — шовковистий та ароматний', 'seasonal', 5.00, 'USD', 113, '{"stock": 30}'),
  ('cof-ua-prd-120', 'coffee-shop', 'danish-chocolate-croissant', 'ua', 'Шоколадний круасан', 'Масляний листковий круасан із темним шоколадом', 'bakery-sweet', 3.50, 'USD', 120, '{"stock": 24}'),
  ('cof-ua-prd-121', 'coffee-shop', 'bakery-walnut-cinnamon-roll', 'ua', 'Булочка з корицею та горіхом', 'М''яка булочка з корицею, смаженим грецьким горіхом та вершковою глазур''ю', 'bakery-sweet', 4.00, 'USD', 121, '{"stock": 18}'),
  ('cof-ua-prd-122', 'coffee-shop', 'muffin', 'ua', 'Чорничний мафін', 'Свіжоспечений мафін з чорницею', 'bakery-sweet', 3.25, 'USD', 122, '{"stock": 24}'),
  ('cof-ua-prd-123', 'coffee-shop', 'ind-chocolate-chip-cookie', 'ua', 'Печиво з шоколадною крихтою', 'Хрустке зовні, м''яке всередині, зі шматочками темного шоколаду', 'bakery-sweet', 2.75, 'USD', 123, '{"stock": 36}'),
  ('cof-ua-prd-130', 'coffee-shop', 'espresso', 'ua', 'Еспресо', 'Одна порція нашого фірмового бленду — насичений та повнотілий', 'espresso', 2.50, 'USD', 130, '{"stock": 100}'),
  ('cof-ua-prd-131', 'coffee-shop', 'caramel-macchiato', 'ua', 'Карамель мак''ято', 'Ванільне молоко, еспресо зверху та карамельний соус', 'espresso', 5.25, 'USD', 131, '{"stock": 40}'),
  ('cof-ua-prd-132', 'coffee-shop', 'cortado', 'ua', 'Кортадо', 'Рівні частини еспресо та теплого молока — насичений та м''який', 'espresso', 4.00, 'USD', 132, '{"stock": 30}'),
  ('cof-ua-prd-133', 'coffee-shop', 'cold-brew', 'ua', 'Колд-брю', 'Холодне настоювання 18 годин, подається з льодом', 'espresso', 4.75, 'USD', 133, '{"stock": 40}');
