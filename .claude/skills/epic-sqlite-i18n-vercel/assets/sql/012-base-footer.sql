-- ============================================================
-- 012-base-footer.sql
-- Base module: footer namespace
-- Target: modules/base-translations.db
-- ============================================================

-- ==================== FOOTER (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-ftr-001', 'base', 'en', 'footer', 'brand.tagline', 'Building the web, one pixel at a time'),
  ('base-en-ftr-002', 'base', 'en', 'footer', 'brand.description', 'We create beautiful digital experiences'),
  ('base-en-ftr-003', 'base', 'en', 'footer', 'links.title', 'Quick links'),
  ('base-en-ftr-004', 'base', 'en', 'footer', 'company.title', 'Company'),
  ('base-en-ftr-005', 'base', 'en', 'footer', 'legal.privacy', 'Privacy policy'),
  ('base-en-ftr-006', 'base', 'en', 'footer', 'legal.terms', 'Terms of service'),
  ('base-en-ftr-007', 'base', 'en', 'footer', 'legal.cookies', 'Cookie policy'),
  ('base-en-ftr-008', 'base', 'en', 'footer', 'legal.refund', 'Refund policy'),
  ('base-en-ftr-009', 'base', 'en', 'footer', 'legal.sitemap', 'Sitemap'),
  ('base-en-ftr-010', 'base', 'en', 'footer', 'copyright', '© {year} {name}. All rights reserved.'),
  ('base-en-ftr-011', 'base', 'en', 'footer', 'newsletter.title', 'Stay in the loop'),
  ('base-en-ftr-012', 'base', 'en', 'footer', 'newsletter.description', 'Subscribe for updates and exclusive offers'),
  ('base-en-ftr-013', 'base', 'en', 'footer', 'newsletter.placeholder', 'Your email address'),
  ('base-en-ftr-014', 'base', 'en', 'footer', 'newsletter.btn', 'Subscribe'),
  ('base-en-ftr-015', 'base', 'en', 'footer', 'newsletter.success', 'Thank you for subscribing!'),
  ('base-en-ftr-016', 'base', 'en', 'footer', 'social.title', 'Follow us'),
  ('base-en-ftr-017', 'base', 'en', 'footer', 'social.instagram', 'Instagram'),
  ('base-en-ftr-018', 'base', 'en', 'footer', 'social.facebook', 'Facebook'),
  ('base-en-ftr-019', 'base', 'en', 'footer', 'social.twitter', 'Twitter / X'),
  ('base-en-ftr-020', 'base', 'en', 'footer', 'social.youtube', 'YouTube'),
  ('base-en-ftr-021', 'base', 'en', 'footer', 'hours.title', 'Working hours'),
  ('base-en-ftr-022', 'base', 'en', 'footer', 'hours.weekdays', 'Mon – Fri: 9:00 – 18:00'),
  ('base-en-ftr-023', 'base', 'en', 'footer', 'hours.weekend', 'Sat – Sun: 10:00 – 16:00'),
  ('base-en-ftr-024', 'base', 'en', 'footer', 'contact.title', 'Contact'),
  ('base-en-ftr-025', 'base', 'en', 'footer', 'made_with', 'Made with ❤ by {author}');

-- ==================== FOOTER (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-ftr-001', 'base', 'ru', 'footer', 'brand.tagline', 'Создаём веб, один пиксель за раз'),
  ('base-ru-ftr-002', 'base', 'ru', 'footer', 'brand.description', 'Мы создаём красивые цифровые решения'),
  ('base-ru-ftr-003', 'base', 'ru', 'footer', 'links.title', 'Быстрые ссылки'),
  ('base-ru-ftr-004', 'base', 'ru', 'footer', 'company.title', 'Компания'),
  ('base-ru-ftr-005', 'base', 'ru', 'footer', 'legal.privacy', 'Политика конфиденциальности'),
  ('base-ru-ftr-006', 'base', 'ru', 'footer', 'legal.terms', 'Пользовательское соглашение'),
  ('base-ru-ftr-007', 'base', 'ru', 'footer', 'legal.cookies', 'Политика cookie'),
  ('base-ru-ftr-008', 'base', 'ru', 'footer', 'legal.refund', 'Политика возврата'),
  ('base-ru-ftr-009', 'base', 'ru', 'footer', 'legal.sitemap', 'Карта сайта'),
  ('base-ru-ftr-010', 'base', 'ru', 'footer', 'copyright', '© {year} {name}. Все права защищены.'),
  ('base-ru-ftr-011', 'base', 'ru', 'footer', 'newsletter.title', 'Будьте в курсе'),
  ('base-ru-ftr-012', 'base', 'ru', 'footer', 'newsletter.description', 'Подпишитесь на новости и эксклюзивные предложения'),
  ('base-ru-ftr-013', 'base', 'ru', 'footer', 'newsletter.placeholder', 'Ваш email'),
  ('base-ru-ftr-014', 'base', 'ru', 'footer', 'newsletter.btn', 'Подписаться'),
  ('base-ru-ftr-015', 'base', 'ru', 'footer', 'newsletter.success', 'Спасибо за подписку!'),
  ('base-ru-ftr-016', 'base', 'ru', 'footer', 'social.title', 'Мы в соцсетях'),
  ('base-ru-ftr-017', 'base', 'ru', 'footer', 'social.instagram', 'Instagram'),
  ('base-ru-ftr-018', 'base', 'ru', 'footer', 'social.facebook', 'Facebook'),
  ('base-ru-ftr-019', 'base', 'ru', 'footer', 'social.twitter', 'Twitter / X'),
  ('base-ru-ftr-020', 'base', 'ru', 'footer', 'social.youtube', 'YouTube'),
  ('base-ru-ftr-021', 'base', 'ru', 'footer', 'hours.title', 'Режим работы'),
  ('base-ru-ftr-022', 'base', 'ru', 'footer', 'hours.weekdays', 'Пн – Пт: 9:00 – 18:00'),
  ('base-ru-ftr-023', 'base', 'ru', 'footer', 'hours.weekend', 'Сб – Вс: 10:00 – 16:00'),
  ('base-ru-ftr-024', 'base', 'ru', 'footer', 'contact.title', 'Контакты'),
  ('base-ru-ftr-025', 'base', 'ru', 'footer', 'made_with', 'Сделано с ❤ командой {author}');
