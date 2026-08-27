-- kk/070b-coffee-incafe-products-classics-and-bakery.sql
-- Kazakh seed for cafe-3 products (name + description)

INSERT OR REPLACE INTO products (id, module, slug, language, name, description, category, price, currency, sort_order, extra_json) VALUES
  ('cof-kk-prd-100', 'coffee-shop', 'latte', 'kk', 'Латте', 'Буланған сүт пен жұқа қабат көбігі бар эспрессо', 'classics', 4.50, 'USD', 100, '{"stock": 50}'),
  ('cof-kk-prd-101', 'coffee-shop', 'cappuccino', 'kk', 'Капучино', 'Буланған сүт пен көбік тең мөлшерде құйылған эспрессо', 'classics', 4.00, 'USD', 101, '{"stock": 50}'),
  ('cof-kk-prd-102', 'coffee-shop', 'americano', 'kk', 'Американо', 'Ыстық сумен сұйылтылған эспрессо — таза, жұмсақ дәм', 'classics', 3.50, 'USD', 102, '{"stock": 50}'),
  ('cof-kk-prd-103', 'coffee-shop', 'mocha', 'kk', 'Мокко', 'Эспрессо, буланған сүт және қою шоколад', 'classics', 5.00, 'USD', 103, '{"stock": 50}'),
  ('cof-kk-prd-110', 'coffee-shop', 'pumpkin-spice-latte', 'kk', 'Асқабақ латте', 'Асқабақ татымдары бар эспрессо, буланған сүт және шайқалған кілегей', 'seasonal', 5.50, 'USD', 110, '{"stock": 30}'),
  ('cof-kk-prd-111', 'coffee-shop', 'matcha-latte', 'kk', 'Матча латте', 'Буланған сүтпен шайқалған премиум жапон матчасы', 'seasonal', 5.25, 'USD', 111, '{"stock": 30}'),
  ('cof-kk-prd-112', 'coffee-shop', 'flat-white', 'kk', 'Флэт-уайт', 'Барқыт микрокөбігі бар екі ристретто', 'seasonal', 4.75, 'USD', 112, '{"stock": 30}'),
  ('cof-kk-prd-113', 'coffee-shop', 'raf-coffee', 'kk', 'Раф', 'Эспрессо, кілегей және ванильді қант — жұмсақ әрі хош иісті', 'seasonal', 5.00, 'USD', 113, '{"stock": 30}'),
  ('cof-kk-prd-120', 'coffee-shop', 'danish-chocolate-croissant', 'kk', 'Шоколадты круассан', 'Қою шоколадпен майлы қабатты круассан', 'bakery-sweet', 3.50, 'USD', 120, '{"stock": 24}'),
  ('cof-kk-prd-121', 'coffee-shop', 'bakery-walnut-cinnamon-roll', 'kk', 'Даршын мен жаңғақты тоқаш', 'Қуырылған грек жаңғағы мен кілегей глазурьі бар жұмсақ тоқаш', 'bakery-sweet', 4.00, 'USD', 121, '{"stock": 18}'),
  ('cof-kk-prd-122', 'coffee-shop', 'muffin', 'kk', 'Көкжидекті маффин', 'Көкжидекпен жаңа пісірілген маффин', 'bakery-sweet', 3.25, 'USD', 122, '{"stock": 24}'),
  ('cof-kk-prd-123', 'coffee-shop', 'ind-chocolate-chip-cookie', 'kk', 'Шоколад үгіндісі бар печенье', 'Сырты қытырлақ, іші жұмсақ, қою шоколад тілімдерімен', 'bakery-sweet', 2.75, 'USD', 123, '{"stock": 36}'),
  ('cof-kk-prd-130', 'coffee-shop', 'espresso', 'kk', 'Эспрессо', 'Біздің фирмалық қоспаның бір порциясы — қанық әрі толық дәмді', 'espresso', 2.50, 'USD', 130, '{"stock": 100}'),
  ('cof-kk-prd-131', 'coffee-shop', 'caramel-macchiato', 'kk', 'Карамель макиато', 'Ванильді сүт, үстіне эспрессо және карамель соусы', 'espresso', 5.25, 'USD', 131, '{"stock": 40}'),
  ('cof-kk-prd-132', 'coffee-shop', 'cortado', 'kk', 'Кортадо', 'Тең мөлшерде эспрессо мен жылы сүт — қанық әрі жұмсақ', 'espresso', 4.00, 'USD', 132, '{"stock": 30}'),
  ('cof-kk-prd-133', 'coffee-shop', 'cold-brew', 'kk', 'Колд-брю', '18 сағаттық суық тұндыру, мұзбен беріледі', 'espresso', 4.75, 'USD', 133, '{"stock": 40}');
