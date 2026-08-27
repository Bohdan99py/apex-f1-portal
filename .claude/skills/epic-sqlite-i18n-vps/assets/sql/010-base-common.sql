-- ============================================================
-- 010-base-common.sql
-- Base module: common namespace (buttons, labels, statuses, validation, product status, a11y)
-- Target: modules/base-translations.db
-- Languages: EN + RU
-- ============================================================

-- ==================== BUTTONS (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-com-001', 'base', 'en', 'common', 'btn.submit', 'Submit'),
  ('base-en-com-002', 'base', 'en', 'common', 'btn.cancel', 'Cancel'),
  ('base-en-com-003', 'base', 'en', 'common', 'btn.save', 'Save'),
  ('base-en-com-004', 'base', 'en', 'common', 'btn.delete', 'Delete'),
  ('base-en-com-005', 'base', 'en', 'common', 'btn.edit', 'Edit'),
  ('base-en-com-006', 'base', 'en', 'common', 'btn.close', 'Close'),
  ('base-en-com-007', 'base', 'en', 'common', 'btn.back', 'Back'),
  ('base-en-com-008', 'base', 'en', 'common', 'btn.next', 'Next'),
  ('base-en-com-009', 'base', 'en', 'common', 'btn.add', 'Add'),
  ('base-en-com-010', 'base', 'en', 'common', 'btn.remove', 'Remove'),
  ('base-en-com-011', 'base', 'en', 'common', 'btn.apply', 'Apply'),
  ('base-en-com-012', 'base', 'en', 'common', 'btn.clear', 'Clear'),
  ('base-en-com-013', 'base', 'en', 'common', 'btn.search', 'Search'),
  ('base-en-com-014', 'base', 'en', 'common', 'btn.filter', 'Filter'),
  ('base-en-com-015', 'base', 'en', 'common', 'btn.sort', 'Sort'),
  ('base-en-com-016', 'base', 'en', 'common', 'btn.upload', 'Upload'),
  ('base-en-com-017', 'base', 'en', 'common', 'btn.download', 'Download'),
  ('base-en-com-018', 'base', 'en', 'common', 'btn.share', 'Share'),
  ('base-en-com-019', 'base', 'en', 'common', 'btn.copy', 'Copy'),
  ('base-en-com-020', 'base', 'en', 'common', 'btn.print', 'Print'),
  ('base-en-com-021', 'base', 'en', 'common', 'btn.refresh', 'Refresh'),
  ('base-en-com-022', 'base', 'en', 'common', 'btn.load_more', 'Load more'),
  ('base-en-com-023', 'base', 'en', 'common', 'btn.view_all', 'View all'),
  ('base-en-com-024', 'base', 'en', 'common', 'btn.read_more', 'Read more'),
  ('base-en-com-025', 'base', 'en', 'common', 'btn.show_more', 'Show more'),
  ('base-en-com-026', 'base', 'en', 'common', 'btn.show_less', 'Show less'),
  ('base-en-com-027', 'base', 'en', 'common', 'btn.get_started', 'Get started'),
  ('base-en-com-028', 'base', 'en', 'common', 'btn.learn_more', 'Learn more'),
  ('base-en-com-029', 'base', 'en', 'common', 'btn.contact_us', 'Contact us'),
  ('base-en-com-030', 'base', 'en', 'common', 'btn.book_now', 'Book now'),
  ('base-en-com-031', 'base', 'en', 'common', 'btn.order_now', 'Order now'),
  ('base-en-com-032', 'base', 'en', 'common', 'btn.buy_now', 'Buy now'),
  ('base-en-com-033', 'base', 'en', 'common', 'btn.add_to_cart', 'Add to cart'),
  ('base-en-com-034', 'base', 'en', 'common', 'btn.checkout', 'Checkout'),
  ('base-en-com-035', 'base', 'en', 'common', 'btn.subscribe', 'Subscribe'),
  ('base-en-com-036', 'base', 'en', 'common', 'btn.download_pdf', 'Download PDF'),
  ('base-en-com-037', 'base', 'en', 'common', 'btn.view_options', 'View options'),
  ('base-en-com-038', 'base', 'en', 'common', 'btn.back_to_top', 'Back to top');

-- ==================== LABELS (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-com-040', 'base', 'en', 'common', 'label.loading', 'Loading...'),
  ('base-en-com-041', 'base', 'en', 'common', 'label.required', 'Required'),
  ('base-en-com-042', 'base', 'en', 'common', 'label.optional', '(optional)'),
  ('base-en-com-043', 'base', 'en', 'common', 'label.new', 'New'),
  ('base-en-com-044', 'base', 'en', 'common', 'label.popular', 'Popular'),
  ('base-en-com-045', 'base', 'en', 'common', 'label.bestseller', 'Bestseller'),
  ('base-en-com-046', 'base', 'en', 'common', 'label.limited', 'Limited edition'),
  ('base-en-com-047', 'base', 'en', 'common', 'label.sale', 'Sale'),
  ('base-en-com-048', 'base', 'en', 'common', 'label.featured', 'Featured'),
  ('base-en-com-049', 'base', 'en', 'common', 'label.quantity', 'Quantity'),
  ('base-en-com-050', 'base', 'en', 'common', 'label.price', 'Price'),
  ('base-en-com-051', 'base', 'en', 'common', 'label.total', 'Total'),
  ('base-en-com-052', 'base', 'en', 'common', 'label.free', 'Free'),
  ('base-en-com-053', 'base', 'en', 'common', 'label.from_price', 'From'),
  ('base-en-com-054', 'base', 'en', 'common', 'label.per_month', '/mo'),
  ('base-en-com-055', 'base', 'en', 'common', 'label.per_year', '/yr');

-- ==================== STATUSES (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-com-060', 'base', 'en', 'common', 'status.success', 'Success!'),
  ('base-en-com-061', 'base', 'en', 'common', 'status.error', 'An error occurred'),
  ('base-en-com-062', 'base', 'en', 'common', 'status.saved', 'Saved'),
  ('base-en-com-063', 'base', 'en', 'common', 'status.loading', 'Loading...'),
  ('base-en-com-064', 'base', 'en', 'common', 'status.not_found', 'Not found'),
  ('base-en-com-065', 'base', 'en', 'common', 'status.empty', 'Nothing here yet'),
  ('base-en-com-066', 'base', 'en', 'common', 'status.coming_soon', 'Coming soon');

-- ==================== VALIDATION (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-com-070', 'base', 'en', 'common', 'validation.required', 'This field is required'),
  ('base-en-com-071', 'base', 'en', 'common', 'validation.invalid_email', 'Invalid email address'),
  ('base-en-com-072', 'base', 'en', 'common', 'validation.min_length', 'Too short'),
  ('base-en-com-073', 'base', 'en', 'common', 'validation.max_length', 'Too long'),
  ('base-en-com-074', 'base', 'en', 'common', 'validation.password_weak', 'Password is too weak'),
  ('base-en-com-075', 'base', 'en', 'common', 'validation.passwords_match', 'Passwords don''t match'),
  ('base-en-com-076', 'base', 'en', 'common', 'validation.invalid_phone', 'Invalid phone number');

-- ==================== PRODUCT STATUS (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-com-080', 'base', 'en', 'common', 'product.in_stock', 'In stock'),
  ('base-en-com-081', 'base', 'en', 'common', 'product.out_of_stock', 'Out of stock'),
  ('base-en-com-082', 'base', 'en', 'common', 'product.preorder', 'Pre-order'),
  ('base-en-com-083', 'base', 'en', 'common', 'product.on_sale', 'On sale'),
  ('base-en-com-084', 'base', 'en', 'common', 'product.choose_variant', 'Select a variant');

-- ==================== ACCESSIBILITY (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-com-090', 'base', 'en', 'common', 'a11y.close_modal', 'Close modal window'),
  ('base-en-com-091', 'base', 'en', 'common', 'a11y.image_alt', 'Decorative image'),
  ('base-en-com-092', 'base', 'en', 'common', 'a11y.menu_label', 'Navigation menu'),
  ('base-en-com-093', 'base', 'en', 'common', 'a11y.skip_to_content', 'Skip to main content');

-- ==================== BUTTONS (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-com-001', 'base', 'ru', 'common', 'btn.submit', 'Отправить'),
  ('base-ru-com-002', 'base', 'ru', 'common', 'btn.cancel', 'Отмена'),
  ('base-ru-com-003', 'base', 'ru', 'common', 'btn.save', 'Сохранить'),
  ('base-ru-com-004', 'base', 'ru', 'common', 'btn.delete', 'Удалить'),
  ('base-ru-com-005', 'base', 'ru', 'common', 'btn.edit', 'Редактировать'),
  ('base-ru-com-006', 'base', 'ru', 'common', 'btn.close', 'Закрыть'),
  ('base-ru-com-007', 'base', 'ru', 'common', 'btn.back', 'Назад'),
  ('base-ru-com-008', 'base', 'ru', 'common', 'btn.next', 'Далее'),
  ('base-ru-com-009', 'base', 'ru', 'common', 'btn.add', 'Добавить'),
  ('base-ru-com-010', 'base', 'ru', 'common', 'btn.remove', 'Удалить'),
  ('base-ru-com-011', 'base', 'ru', 'common', 'btn.apply', 'Применить'),
  ('base-ru-com-012', 'base', 'ru', 'common', 'btn.clear', 'Очистить'),
  ('base-ru-com-013', 'base', 'ru', 'common', 'btn.search', 'Поиск'),
  ('base-ru-com-014', 'base', 'ru', 'common', 'btn.filter', 'Фильтр'),
  ('base-ru-com-015', 'base', 'ru', 'common', 'btn.sort', 'Сортировка'),
  ('base-ru-com-016', 'base', 'ru', 'common', 'btn.upload', 'Загрузить'),
  ('base-ru-com-017', 'base', 'ru', 'common', 'btn.download', 'Скачать'),
  ('base-ru-com-018', 'base', 'ru', 'common', 'btn.share', 'Поделиться'),
  ('base-ru-com-019', 'base', 'ru', 'common', 'btn.copy', 'Копировать'),
  ('base-ru-com-020', 'base', 'ru', 'common', 'btn.print', 'Печать'),
  ('base-ru-com-021', 'base', 'ru', 'common', 'btn.refresh', 'Обновить'),
  ('base-ru-com-022', 'base', 'ru', 'common', 'btn.load_more', 'Загрузить ещё'),
  ('base-ru-com-023', 'base', 'ru', 'common', 'btn.view_all', 'Смотреть все'),
  ('base-ru-com-024', 'base', 'ru', 'common', 'btn.read_more', 'Читать далее'),
  ('base-ru-com-025', 'base', 'ru', 'common', 'btn.show_more', 'Показать больше'),
  ('base-ru-com-026', 'base', 'ru', 'common', 'btn.show_less', 'Скрыть'),
  ('base-ru-com-027', 'base', 'ru', 'common', 'btn.get_started', 'Начать'),
  ('base-ru-com-028', 'base', 'ru', 'common', 'btn.learn_more', 'Узнать больше'),
  ('base-ru-com-029', 'base', 'ru', 'common', 'btn.contact_us', 'Связаться'),
  ('base-ru-com-030', 'base', 'ru', 'common', 'btn.book_now', 'Забронировать'),
  ('base-ru-com-031', 'base', 'ru', 'common', 'btn.order_now', 'Заказать'),
  ('base-ru-com-032', 'base', 'ru', 'common', 'btn.buy_now', 'Купить'),
  ('base-ru-com-033', 'base', 'ru', 'common', 'btn.add_to_cart', 'В корзину'),
  ('base-ru-com-034', 'base', 'ru', 'common', 'btn.checkout', 'Оформить заказ'),
  ('base-ru-com-035', 'base', 'ru', 'common', 'btn.subscribe', 'Подписаться'),
  ('base-ru-com-036', 'base', 'ru', 'common', 'btn.download_pdf', 'Скачать PDF'),
  ('base-ru-com-037', 'base', 'ru', 'common', 'btn.view_options', 'Параметры'),
  ('base-ru-com-038', 'base', 'ru', 'common', 'btn.back_to_top', 'Наверх');

-- ==================== LABELS (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-com-040', 'base', 'ru', 'common', 'label.loading', 'Загрузка...'),
  ('base-ru-com-041', 'base', 'ru', 'common', 'label.required', 'Обязательно'),
  ('base-ru-com-042', 'base', 'ru', 'common', 'label.optional', '(необязательно)'),
  ('base-ru-com-043', 'base', 'ru', 'common', 'label.new', 'Новинка'),
  ('base-ru-com-044', 'base', 'ru', 'common', 'label.popular', 'Популярное'),
  ('base-ru-com-045', 'base', 'ru', 'common', 'label.bestseller', 'Хит продаж'),
  ('base-ru-com-046', 'base', 'ru', 'common', 'label.limited', 'Лимитированное издание'),
  ('base-ru-com-047', 'base', 'ru', 'common', 'label.sale', 'Распродажа'),
  ('base-ru-com-048', 'base', 'ru', 'common', 'label.featured', 'Рекомендуем'),
  ('base-ru-com-049', 'base', 'ru', 'common', 'label.quantity', 'Количество'),
  ('base-ru-com-050', 'base', 'ru', 'common', 'label.price', 'Цена'),
  ('base-ru-com-051', 'base', 'ru', 'common', 'label.total', 'Итого'),
  ('base-ru-com-052', 'base', 'ru', 'common', 'label.free', 'Бесплатно'),
  ('base-ru-com-053', 'base', 'ru', 'common', 'label.from_price', 'От'),
  ('base-ru-com-054', 'base', 'ru', 'common', 'label.per_month', '/мес'),
  ('base-ru-com-055', 'base', 'ru', 'common', 'label.per_year', '/год');

-- ==================== STATUSES (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-com-060', 'base', 'ru', 'common', 'status.success', 'Успешно!'),
  ('base-ru-com-061', 'base', 'ru', 'common', 'status.error', 'Произошла ошибка'),
  ('base-ru-com-062', 'base', 'ru', 'common', 'status.saved', 'Сохранено'),
  ('base-ru-com-063', 'base', 'ru', 'common', 'status.loading', 'Загрузка...'),
  ('base-ru-com-064', 'base', 'ru', 'common', 'status.not_found', 'Не найдено'),
  ('base-ru-com-065', 'base', 'ru', 'common', 'status.empty', 'Пока ничего нет'),
  ('base-ru-com-066', 'base', 'ru', 'common', 'status.coming_soon', 'Скоро');

-- ==================== VALIDATION (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-com-070', 'base', 'ru', 'common', 'validation.required', 'Это поле обязательно'),
  ('base-ru-com-071', 'base', 'ru', 'common', 'validation.invalid_email', 'Неверный адрес электронной почты'),
  ('base-ru-com-072', 'base', 'ru', 'common', 'validation.min_length', 'Слишком коротко'),
  ('base-ru-com-073', 'base', 'ru', 'common', 'validation.max_length', 'Слишком длинно'),
  ('base-ru-com-074', 'base', 'ru', 'common', 'validation.password_weak', 'Пароль слишком слабый'),
  ('base-ru-com-075', 'base', 'ru', 'common', 'validation.passwords_match', 'Пароли не совпадают'),
  ('base-ru-com-076', 'base', 'ru', 'common', 'validation.invalid_phone', 'Неверный номер телефона');

-- ==================== PRODUCT STATUS (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-com-080', 'base', 'ru', 'common', 'product.in_stock', 'В наличии'),
  ('base-ru-com-081', 'base', 'ru', 'common', 'product.out_of_stock', 'Нет в наличии'),
  ('base-ru-com-082', 'base', 'ru', 'common', 'product.preorder', 'Предзаказ'),
  ('base-ru-com-083', 'base', 'ru', 'common', 'product.on_sale', 'Акция'),
  ('base-ru-com-084', 'base', 'ru', 'common', 'product.choose_variant', 'Выберите вариант');

-- ==================== ACCESSIBILITY (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-com-090', 'base', 'ru', 'common', 'a11y.close_modal', 'Закрыть модальное окно'),
  ('base-ru-com-091', 'base', 'ru', 'common', 'a11y.image_alt', 'Декоративное изображение'),
  ('base-ru-com-092', 'base', 'ru', 'common', 'a11y.menu_label', 'Меню навигации'),
  ('base-ru-com-093', 'base', 'ru', 'common', 'a11y.skip_to_content', 'Перейти к основному содержимому');
