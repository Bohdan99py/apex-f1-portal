-- ============================================================
-- ru/054-coffee-footer.sql
-- Russian seed mirroring sql/054-coffee-footer.sql
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  -- Brand
  ('cof-ru-ftr-001', 'coffee-shop', 'ru', 'footer', 'brand.description.v1', 'Место, где каждая чашка кофе наполнена любовью и мастерством. Приходите за вкусом, оставайтесь за атмосферой.'),
  ('cof-ru-ftr-002', 'coffee-shop', 'ru', 'footer', 'brand.description.v2', 'Авторская обжарочная мастерская в сердце города. Создаем specialty coffee с 2025 года.'),
  -- Links
  ('cof-ru-ftr-010', 'coffee-shop', 'ru', 'footer', 'links.title.v1', 'Навигация'),
  ('cof-ru-ftr-011', 'coffee-shop', 'ru', 'footer', 'links.title.v2', 'Быстрые ссылки'),
  ('cof-ru-ftr-012', 'coffee-shop', 'ru', 'footer', 'links.home', 'Главная'),
  ('cof-ru-ftr-013', 'coffee-shop', 'ru', 'footer', 'links.menu', 'Меню'),
  ('cof-ru-ftr-014', 'coffee-shop', 'ru', 'footer', 'links.about', 'О нас'),
  ('cof-ru-ftr-015', 'coffee-shop', 'ru', 'footer', 'links.shop', 'Магазин'),
  -- Hours
  ('cof-ru-ftr-020', 'coffee-shop', 'ru', 'footer', 'hours.title.v1', 'Режим работы'),
  ('cof-ru-ftr-021', 'coffee-shop', 'ru', 'footer', 'hours.title.v2', 'Часы работы'),
  ('cof-ru-ftr-022', 'coffee-shop', 'ru', 'footer', 'hours.weekdays.label', 'Понедельник - Пятница'),
  ('cof-ru-ftr-023', 'coffee-shop', 'ru', 'footer', 'hours.weekdays.hours', '08:00 - 22:00'),
  ('cof-ru-ftr-024', 'coffee-shop', 'ru', 'footer', 'hours.saturday.label', 'Суббота'),
  ('cof-ru-ftr-025', 'coffee-shop', 'ru', 'footer', 'hours.saturday.hours', '09:00 - 23:00'),
  ('cof-ru-ftr-026', 'coffee-shop', 'ru', 'footer', 'hours.sunday.label', 'Воскресенье'),
  ('cof-ru-ftr-027', 'coffee-shop', 'ru', 'footer', 'hours.sunday.hours', '09:00 - 22:00'),
  -- Contact
  ('cof-ru-ftr-030', 'coffee-shop', 'ru', 'footer', 'contact.title', 'Контакты'),
  ('cof-ru-ftr-031', 'coffee-shop', 'ru', 'footer', 'contact.address.v1', 'ул. Кофейная, 42, Киев'),
  ('cof-ru-ftr-032', 'coffee-shop', 'ru', 'footer', 'contact.address.v2', 'ул. Промышленная, 42, Киев'),
  ('cof-ru-ftr-033', 'coffee-shop', 'ru', 'footer', 'contact.email.v1', 'epic@mindart.coffee'),
  ('cof-ru-ftr-034', 'coffee-shop', 'ru', 'footer', 'contact.email.v2', 'hello@roastingdept.coffee'),
  ('cof-ru-ftr-035', 'coffee-shop', 'ru', 'footer', 'contact.phone.v1', '+38 (044) 123-45-67'),
  -- Legal
  ('cof-ru-ftr-040', 'coffee-shop', 'ru', 'footer', 'legal.title', 'Информация'),
  ('cof-ru-ftr-041', 'coffee-shop', 'ru', 'footer', 'legal.privacy', 'Политика конфиденциальности'),
  ('cof-ru-ftr-042', 'coffee-shop', 'ru', 'footer', 'legal.terms', 'Условия использования'),
  ('cof-ru-ftr-043', 'coffee-shop', 'ru', 'footer', 'legal.shipping', 'Доставка и возврат'),
  ('cof-ru-ftr-044', 'coffee-shop', 'ru', 'footer', 'legal.cookie', 'Использование Cookie'),
  -- Newsletter
  ('cof-ru-ftr-050', 'coffee-shop', 'ru', 'footer', 'newsletter.title.v1', 'Подписка на новости'),
  ('cof-ru-ftr-051', 'coffee-shop', 'ru', 'footer', 'newsletter.subtitle', 'Получайте первыми информацию о новинках и акциях.'),
  ('cof-ru-ftr-052', 'coffee-shop', 'ru', 'footer', 'newsletter.placeholder', 'Ваш email'),
  -- Misc
  ('cof-ru-ftr-060', 'coffee-shop', 'ru', 'footer', 'made_with', 'Сделано с большим количеством кофе.'),
  ('cof-ru-ftr-061', 'coffee-shop', 'ru', 'footer', 'scroll_to_top', 'Прокрутить наверх');
