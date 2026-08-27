-- ============================================================
-- 013-base-error.sql
-- Base module: error namespace (404, 500, maintenance, coming_soon)
-- Target: modules/base-translations.db
-- ============================================================

-- ==================== ERROR (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-err-001', 'base', 'en', 'error', '404.code', '404'),
  ('base-en-err-002', 'base', 'en', 'error', '404.title', 'Page not found'),
  ('base-en-err-003', 'base', 'en', 'error', '404.description', 'The page you are looking for doesn''t exist or has been moved.'),
  ('base-en-err-004', 'base', 'en', 'error', '404.btn', 'Back to home'),
  ('base-en-err-005', 'base', 'en', 'error', '500.code', '500'),
  ('base-en-err-006', 'base', 'en', 'error', '500.title', 'Something went wrong'),
  ('base-en-err-007', 'base', 'en', 'error', '500.description', 'We''re working on fixing the problem. Please try again later.'),
  ('base-en-err-008', 'base', 'en', 'error', '500.btn', 'Try again'),
  ('base-en-err-009', 'base', 'en', 'error', 'maintenance.title', 'Under maintenance'),
  ('base-en-err-010', 'base', 'en', 'error', 'maintenance.description', 'We''re making things better. We''ll be back shortly.'),
  ('base-en-err-011', 'base', 'en', 'error', 'maintenance.eta', 'Expected back at {time}'),
  ('base-en-err-012', 'base', 'en', 'error', 'coming_soon.title', 'Coming soon'),
  ('base-en-err-013', 'base', 'en', 'error', 'coming_soon.description', 'We''re working on something amazing. Stay tuned!'),
  ('base-en-err-014', 'base', 'en', 'error', 'coming_soon.notify', 'Notify me when ready');

-- ==================== ERROR (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-err-001', 'base', 'ru', 'error', '404.code', '404'),
  ('base-ru-err-002', 'base', 'ru', 'error', '404.title', 'Страница не найдена'),
  ('base-ru-err-003', 'base', 'ru', 'error', '404.description', 'Страница, которую вы ищете, не существует или была перемещена.'),
  ('base-ru-err-004', 'base', 'ru', 'error', '404.btn', 'На главную'),
  ('base-ru-err-005', 'base', 'ru', 'error', '500.code', '500'),
  ('base-ru-err-006', 'base', 'ru', 'error', '500.title', 'Что-то пошло не так'),
  ('base-ru-err-007', 'base', 'ru', 'error', '500.description', 'Мы уже работаем над устранением проблемы. Попробуйте ещё раз позже.'),
  ('base-ru-err-008', 'base', 'ru', 'error', '500.btn', 'Попробовать снова'),
  ('base-ru-err-009', 'base', 'ru', 'error', 'maintenance.title', 'Технические работы'),
  ('base-ru-err-010', 'base', 'ru', 'error', 'maintenance.description', 'Мы улучшаем сайт. Скоро всё будет готово.'),
  ('base-ru-err-011', 'base', 'ru', 'error', 'maintenance.eta', 'Ожидаемое время: {time}'),
  ('base-ru-err-012', 'base', 'ru', 'error', 'coming_soon.title', 'Скоро'),
  ('base-ru-err-013', 'base', 'ru', 'error', 'coming_soon.description', 'Мы работаем над чем-то потрясающим. Следите за обновлениями!'),
  ('base-ru-err-014', 'base', 'ru', 'error', 'coming_soon.notify', 'Уведомить меня');
