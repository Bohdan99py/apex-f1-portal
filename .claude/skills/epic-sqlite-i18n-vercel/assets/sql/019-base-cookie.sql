-- ============================================================
-- 019-base-cookie.sql
-- Base module: cookie namespace (consent, GDPR)
-- Target: modules/base-translations.db
-- ============================================================

-- ==================== COOKIE (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-cki-001', 'base', 'en', 'cookie', 'consent.title', 'We use cookies'),
  ('base-en-cki-002', 'base', 'en', 'cookie', 'consent.description', 'We use cookies to enhance your browsing experience and analyse our traffic. By clicking "Accept all", you consent to our use of cookies.'),
  ('base-en-cki-003', 'base', 'en', 'cookie', 'consent.accept_all', 'Accept all'),
  ('base-en-cki-004', 'base', 'en', 'cookie', 'consent.decline', 'Decline'),
  ('base-en-cki-005', 'base', 'en', 'cookie', 'consent.settings', 'Cookie settings'),
  ('base-en-cki-006', 'base', 'en', 'cookie', 'consent.save', 'Save preferences'),
  ('base-en-cki-007', 'base', 'en', 'cookie', 'necessary.title', 'Necessary'),
  ('base-en-cki-008', 'base', 'en', 'cookie', 'necessary.description', 'Required for the site to function properly. Cannot be disabled.'),
  ('base-en-cki-009', 'base', 'en', 'cookie', 'analytics.title', 'Analytics'),
  ('base-en-cki-010', 'base', 'en', 'cookie', 'analytics.description', 'Help us understand how visitors interact with the website.'),
  ('base-en-cki-011', 'base', 'en', 'cookie', 'marketing.title', 'Marketing'),
  ('base-en-cki-012', 'base', 'en', 'cookie', 'marketing.description', 'Used to deliver personalised ads relevant to you.'),
  ('base-en-cki-013', 'base', 'en', 'cookie', 'learn_more', 'Learn more'),
  ('base-en-cki-014', 'base', 'en', 'cookie', 'privacy_policy', 'Privacy policy'),
  ('base-en-cki-015', 'base', 'en', 'cookie', 'always_on', 'Always on');

-- ==================== COOKIE (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-cki-001', 'base', 'ru', 'cookie', 'consent.title', 'Мы используем файлы cookie'),
  ('base-ru-cki-002', 'base', 'ru', 'cookie', 'consent.description', 'Мы используем cookie для улучшения работы сайта и анализа трафика. Нажимая «Принять все», вы соглашаетесь с использованием cookie.'),
  ('base-ru-cki-003', 'base', 'ru', 'cookie', 'consent.accept_all', 'Принять все'),
  ('base-ru-cki-004', 'base', 'ru', 'cookie', 'consent.decline', 'Отклонить'),
  ('base-ru-cki-005', 'base', 'ru', 'cookie', 'consent.settings', 'Настройки cookie'),
  ('base-ru-cki-006', 'base', 'ru', 'cookie', 'consent.save', 'Сохранить настройки'),
  ('base-ru-cki-007', 'base', 'ru', 'cookie', 'necessary.title', 'Необходимые'),
  ('base-ru-cki-008', 'base', 'ru', 'cookie', 'necessary.description', 'Необходимы для корректной работы сайта. Нельзя отключить.'),
  ('base-ru-cki-009', 'base', 'ru', 'cookie', 'analytics.title', 'Аналитика'),
  ('base-ru-cki-010', 'base', 'ru', 'cookie', 'analytics.description', 'Помогают понять, как посетители взаимодействуют с сайтом.'),
  ('base-ru-cki-011', 'base', 'ru', 'cookie', 'marketing.title', 'Маркетинг'),
  ('base-ru-cki-012', 'base', 'ru', 'cookie', 'marketing.description', 'Используются для показа персонализированной рекламы.'),
  ('base-ru-cki-013', 'base', 'ru', 'cookie', 'learn_more', 'Подробнее'),
  ('base-ru-cki-014', 'base', 'ru', 'cookie', 'privacy_policy', 'Политика конфиденциальности'),
  ('base-ru-cki-015', 'base', 'ru', 'cookie', 'always_on', 'Всегда включено');
