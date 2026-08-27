-- ============================================================
-- 022-base-email.sql
-- Base module: email namespace (transactional email templates)
-- Target: modules/base-translations.db
-- ============================================================

-- ==================== EMAIL (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  -- Welcome email
  ('base-en-eml-001', 'base', 'en', 'email', 'welcome.subject', 'Welcome to {site_name}!'),
  ('base-en-eml-002', 'base', 'en', 'email', 'welcome.greeting', 'Hi {name},'),
  ('base-en-eml-003', 'base', 'en', 'email', 'welcome.body', 'Thank you for joining {site_name}. We''re excited to have you on board.'),
  ('base-en-eml-004', 'base', 'en', 'email', 'welcome.cta', 'Get started'),
  -- Order confirmation
  ('base-en-eml-010', 'base', 'en', 'email', 'order.subject', 'Order #{number} confirmed'),
  ('base-en-eml-011', 'base', 'en', 'email', 'order.greeting', 'Hi {name},'),
  ('base-en-eml-012', 'base', 'en', 'email', 'order.body', 'Your order #{number} has been confirmed and is being processed.'),
  ('base-en-eml-013', 'base', 'en', 'email', 'order.summary_title', 'Order summary'),
  ('base-en-eml-014', 'base', 'en', 'email', 'order.cta', 'Track order'),
  -- Password reset
  ('base-en-eml-020', 'base', 'en', 'email', 'reset.subject', 'Reset your password'),
  ('base-en-eml-021', 'base', 'en', 'email', 'reset.greeting', 'Hi {name},'),
  ('base-en-eml-022', 'base', 'en', 'email', 'reset.body', 'We received a request to reset your password. Click the button below to create a new one.'),
  ('base-en-eml-023', 'base', 'en', 'email', 'reset.cta', 'Reset password'),
  ('base-en-eml-024', 'base', 'en', 'email', 'reset.expire', 'This link expires in {hours} hours.'),
  ('base-en-eml-025', 'base', 'en', 'email', 'reset.ignore', 'If you didn''t request this, you can safely ignore this email.'),
  -- Email verification
  ('base-en-eml-030', 'base', 'en', 'email', 'verify.subject', 'Verify your email address'),
  ('base-en-eml-031', 'base', 'en', 'email', 'verify.greeting', 'Hi {name},'),
  ('base-en-eml-032', 'base', 'en', 'email', 'verify.body', 'Please verify your email address by clicking the button below.'),
  ('base-en-eml-033', 'base', 'en', 'email', 'verify.cta', 'Verify email'),
  -- Footer
  ('base-en-eml-040', 'base', 'en', 'email', 'footer.unsubscribe', 'Unsubscribe'),
  ('base-en-eml-041', 'base', 'en', 'email', 'footer.rights', '© {year} {site_name}. All rights reserved.'),
  ('base-en-eml-042', 'base', 'en', 'email', 'footer.sent_by', 'This email was sent to {email}'),
  ('base-en-eml-043', 'base', 'en', 'email', 'footer.address', '{site_name}, {address}');

-- ==================== EMAIL (RU) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  -- Welcome email
  ('base-ru-eml-001', 'base', 'ru', 'email', 'welcome.subject', 'Добро пожаловать в {site_name}!'),
  ('base-ru-eml-002', 'base', 'ru', 'email', 'welcome.greeting', 'Привет, {name}!'),
  ('base-ru-eml-003', 'base', 'ru', 'email', 'welcome.body', 'Спасибо за регистрацию в {site_name}. Рады видеть вас среди наших пользователей.'),
  ('base-ru-eml-004', 'base', 'ru', 'email', 'welcome.cta', 'Начать'),
  -- Order confirmation
  ('base-ru-eml-010', 'base', 'ru', 'email', 'order.subject', 'Заказ #{number} подтверждён'),
  ('base-ru-eml-011', 'base', 'ru', 'email', 'order.greeting', 'Здравствуйте, {name}!'),
  ('base-ru-eml-012', 'base', 'ru', 'email', 'order.body', 'Ваш заказ #{number} подтверждён и находится в обработке.'),
  ('base-ru-eml-013', 'base', 'ru', 'email', 'order.summary_title', 'Состав заказа'),
  ('base-ru-eml-014', 'base', 'ru', 'email', 'order.cta', 'Отследить заказ'),
  -- Password reset
  ('base-ru-eml-020', 'base', 'ru', 'email', 'reset.subject', 'Сброс пароля'),
  ('base-ru-eml-021', 'base', 'ru', 'email', 'reset.greeting', 'Здравствуйте, {name}!'),
  ('base-ru-eml-022', 'base', 'ru', 'email', 'reset.body', 'Мы получили запрос на сброс вашего пароля. Нажмите кнопку ниже, чтобы создать новый.'),
  ('base-ru-eml-023', 'base', 'ru', 'email', 'reset.cta', 'Сбросить пароль'),
  ('base-ru-eml-024', 'base', 'ru', 'email', 'reset.expire', 'Ссылка действительна {hours} часов.'),
  ('base-ru-eml-025', 'base', 'ru', 'email', 'reset.ignore', 'Если вы не запрашивали сброс, проигнорируйте это письмо.'),
  -- Email verification
  ('base-ru-eml-030', 'base', 'ru', 'email', 'verify.subject', 'Подтвердите email'),
  ('base-ru-eml-031', 'base', 'ru', 'email', 'verify.greeting', 'Здравствуйте, {name}!'),
  ('base-ru-eml-032', 'base', 'ru', 'email', 'verify.body', 'Пожалуйста, подтвердите ваш email, нажав на кнопку ниже.'),
  ('base-ru-eml-033', 'base', 'ru', 'email', 'verify.cta', 'Подтвердить email'),
  -- Footer
  ('base-ru-eml-040', 'base', 'ru', 'email', 'footer.unsubscribe', 'Отписаться'),
  ('base-ru-eml-041', 'base', 'ru', 'email', 'footer.rights', '© {year} {site_name}. Все права защищены.'),
  ('base-ru-eml-042', 'base', 'ru', 'email', 'footer.sent_by', 'Это письмо отправлено на {email}'),
  ('base-ru-eml-043', 'base', 'ru', 'email', 'footer.address', '{site_name}, {address}');
