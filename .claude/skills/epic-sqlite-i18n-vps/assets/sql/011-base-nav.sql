-- ============================================================
-- 011-base-nav.sql
-- Base module: nav namespace (navigation links)
-- Target: modules/base-translations.db
-- ============================================================

-- ==================== NAV (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-nav-001', 'base', 'en', 'nav', 'home', 'Home'),
  ('base-en-nav-002', 'base', 'en', 'nav', 'about', 'About'),
  ('base-en-nav-003', 'base', 'en', 'nav', 'services', 'Services'),
  ('base-en-nav-004', 'base', 'en', 'nav', 'portfolio', 'Portfolio'),
  ('base-en-nav-005', 'base', 'en', 'nav', 'blog', 'Blog'),
  ('base-en-nav-006', 'base', 'en', 'nav', 'shop', 'Shop'),
  ('base-en-nav-007', 'base', 'en', 'nav', 'contact', 'Contact'),
  ('base-en-nav-008', 'base', 'en', 'nav', 'faq', 'FAQ'),
  ('base-en-nav-009', 'base', 'en', 'nav', 'pricing', 'Pricing'),
  ('base-en-nav-010', 'base', 'en', 'nav', 'login', 'Log in'),
  ('base-en-nav-011', 'base', 'en', 'nav', 'register', 'Sign up'),
  ('base-en-nav-012', 'base', 'en', 'nav', 'account', 'My account'),
  ('base-en-nav-013', 'base', 'en', 'nav', 'logout', 'Log out'),
  ('base-en-nav-014', 'base', 'en', 'nav', 'dashboard', 'Dashboard'),
  ('base-en-nav-015', 'base', 'en', 'nav', 'cart', 'Cart'),
  ('base-en-nav-016', 'base', 'en', 'nav', 'search', 'Search'),
  ('base-en-nav-017', 'base', 'en', 'nav', 'language', 'Language'),
  ('base-en-nav-018', 'base', 'en', 'nav', 'menu', 'Menu'),
  ('base-en-nav-019', 'base', 'en', 'nav', 'back', 'Back');

-- ==================== NAV (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-nav-001', 'base', 'ru', 'nav', 'home', 'Главная'),
  ('base-ru-nav-002', 'base', 'ru', 'nav', 'about', 'О нас'),
  ('base-ru-nav-003', 'base', 'ru', 'nav', 'services', 'Услуги'),
  ('base-ru-nav-004', 'base', 'ru', 'nav', 'portfolio', 'Портфолио'),
  ('base-ru-nav-005', 'base', 'ru', 'nav', 'blog', 'Блог'),
  ('base-ru-nav-006', 'base', 'ru', 'nav', 'shop', 'Магазин'),
  ('base-ru-nav-007', 'base', 'ru', 'nav', 'contact', 'Контакты'),
  ('base-ru-nav-008', 'base', 'ru', 'nav', 'faq', 'Вопросы'),
  ('base-ru-nav-009', 'base', 'ru', 'nav', 'pricing', 'Цены'),
  ('base-ru-nav-010', 'base', 'ru', 'nav', 'login', 'Войти'),
  ('base-ru-nav-011', 'base', 'ru', 'nav', 'register', 'Регистрация'),
  ('base-ru-nav-012', 'base', 'ru', 'nav', 'account', 'Мой аккаунт'),
  ('base-ru-nav-013', 'base', 'ru', 'nav', 'logout', 'Выйти'),
  ('base-ru-nav-014', 'base', 'ru', 'nav', 'dashboard', 'Панель управления'),
  ('base-ru-nav-015', 'base', 'ru', 'nav', 'cart', 'Корзина'),
  ('base-ru-nav-016', 'base', 'ru', 'nav', 'search', 'Поиск'),
  ('base-ru-nav-017', 'base', 'ru', 'nav', 'language', 'Язык'),
  ('base-ru-nav-018', 'base', 'ru', 'nav', 'menu', 'Меню'),
  ('base-ru-nav-019', 'base', 'ru', 'nav', 'back', 'Назад');
