-- ============================================================
-- 015-base-form.sql
-- Base module: form namespace
-- RU includes .formal / .informal variants for personal address
-- Target: modules/base-translations.db
-- ============================================================

-- ==================== FORM (EN) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-en-frm-001', 'base', 'en', 'form', 'name.label', 'Full name'),
  ('base-en-frm-002', 'base', 'en', 'form', 'name.placeholder', 'John Smith'),
  ('base-en-frm-003', 'base', 'en', 'form', 'first_name.label', 'First name'),
  ('base-en-frm-004', 'base', 'en', 'form', 'last_name.label', 'Last name'),
  ('base-en-frm-005', 'base', 'en', 'form', 'email.label', 'Email'),
  ('base-en-frm-006', 'base', 'en', 'form', 'email.placeholder', 'you@example.com'),
  ('base-en-frm-007', 'base', 'en', 'form', 'phone.label', 'Phone'),
  ('base-en-frm-008', 'base', 'en', 'form', 'phone.placeholder', '+1 (555) 000-0000'),
  ('base-en-frm-009', 'base', 'en', 'form', 'message.label', 'Message'),
  ('base-en-frm-010', 'base', 'en', 'form', 'message.placeholder', 'Tell us how we can help...'),
  ('base-en-frm-011', 'base', 'en', 'form', 'subject.label', 'Subject'),
  ('base-en-frm-012', 'base', 'en', 'form', 'company.label', 'Company'),
  ('base-en-frm-013', 'base', 'en', 'form', 'website.label', 'Website'),
  ('base-en-frm-014', 'base', 'en', 'form', 'password.label', 'Password'),
  ('base-en-frm-015', 'base', 'en', 'form', 'password.placeholder', 'At least 8 characters'),
  ('base-en-frm-016', 'base', 'en', 'form', 'confirm_password.label', 'Confirm password'),
  ('base-en-frm-017', 'base', 'en', 'form', 'agree_terms.label', 'I agree to the {terms} and {privacy}'),
  ('base-en-frm-018', 'base', 'en', 'form', 'date.label', 'Date'),
  ('base-en-frm-019', 'base', 'en', 'form', 'time.label', 'Time'),
  ('base-en-frm-020', 'base', 'en', 'form', 'guests.label', 'Guests'),
  ('base-en-frm-021', 'base', 'en', 'form', 'address.label', 'Address'),
  ('base-en-frm-022', 'base', 'en', 'form', 'city.label', 'City'),
  ('base-en-frm-023', 'base', 'en', 'form', 'country.label', 'Country'),
  ('base-en-frm-024', 'base', 'en', 'form', 'zip.label', 'ZIP / Postal code'),
  ('base-en-frm-025', 'base', 'en', 'form', 'select.placeholder', 'Select an option');

-- ==================== FORM (RU — neutral) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-frm-001', 'base', 'ru', 'form', 'name.label', 'Имя'),
  ('base-ru-frm-002', 'base', 'ru', 'form', 'name.placeholder', 'Иван Иванов'),
  ('base-ru-frm-003', 'base', 'ru', 'form', 'first_name.label', 'Имя'),
  ('base-ru-frm-004', 'base', 'ru', 'form', 'last_name.label', 'Фамилия'),
  ('base-ru-frm-005', 'base', 'ru', 'form', 'email.label', 'Email'),
  ('base-ru-frm-006', 'base', 'ru', 'form', 'email.placeholder', 'you@example.com'),
  ('base-ru-frm-007', 'base', 'ru', 'form', 'phone.label', 'Телефон'),
  ('base-ru-frm-008', 'base', 'ru', 'form', 'phone.placeholder', '+7 (999) 000-00-00'),
  ('base-ru-frm-009', 'base', 'ru', 'form', 'message.label', 'Сообщение'),
  ('base-ru-frm-010', 'base', 'ru', 'form', 'message.placeholder', 'Расскажите, как мы можем помочь...'),
  ('base-ru-frm-011', 'base', 'ru', 'form', 'subject.label', 'Тема'),
  ('base-ru-frm-012', 'base', 'ru', 'form', 'company.label', 'Компания'),
  ('base-ru-frm-013', 'base', 'ru', 'form', 'website.label', 'Сайт'),
  ('base-ru-frm-014', 'base', 'ru', 'form', 'password.label', 'Пароль'),
  ('base-ru-frm-015', 'base', 'ru', 'form', 'password.placeholder', 'Минимум 8 символов'),
  ('base-ru-frm-016', 'base', 'ru', 'form', 'confirm_password.label', 'Подтвердите пароль'),
  ('base-ru-frm-017', 'base', 'ru', 'form', 'agree_terms.label', 'Я согласен с {terms} и {privacy}'),
  ('base-ru-frm-018', 'base', 'ru', 'form', 'date.label', 'Дата'),
  ('base-ru-frm-019', 'base', 'ru', 'form', 'time.label', 'Время'),
  ('base-ru-frm-020', 'base', 'ru', 'form', 'guests.label', 'Гости'),
  ('base-ru-frm-021', 'base', 'ru', 'form', 'address.label', 'Адрес'),
  ('base-ru-frm-022', 'base', 'ru', 'form', 'city.label', 'Город'),
  ('base-ru-frm-023', 'base', 'ru', 'form', 'country.label', 'Страна'),
  ('base-ru-frm-024', 'base', 'ru', 'form', 'zip.label', 'Индекс'),
  ('base-ru-frm-025', 'base', 'ru', 'form', 'select.placeholder', 'Выберите вариант');

-- ==================== FORM (RU — formal, Вы-обращение) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-frm-101', 'base', 'ru', 'form', 'name.label.formal', 'Ваше имя'),
  ('base-ru-frm-102', 'base', 'ru', 'form', 'name.placeholder.formal', 'Иван Иванов'),
  ('base-ru-frm-103', 'base', 'ru', 'form', 'email.label.formal', 'Ваш email'),
  ('base-ru-frm-104', 'base', 'ru', 'form', 'email.placeholder.formal', 'example@mail.ru'),
  ('base-ru-frm-105', 'base', 'ru', 'form', 'phone.label.formal', 'Ваш телефон'),
  ('base-ru-frm-106', 'base', 'ru', 'form', 'message.label.formal', 'Ваше сообщение'),
  ('base-ru-frm-107', 'base', 'ru', 'form', 'message.placeholder.formal', 'Расскажите нам подробнее...'),
  ('base-ru-frm-108', 'base', 'ru', 'form', 'password.label.formal', 'Ваш пароль');

-- ==================== FORM (RU — informal, ты-обращение) ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('base-ru-frm-201', 'base', 'ru', 'form', 'name.label.informal', 'Твоё имя'),
  ('base-ru-frm-202', 'base', 'ru', 'form', 'name.placeholder.informal', 'Как тебя зовут?'),
  ('base-ru-frm-203', 'base', 'ru', 'form', 'email.label.informal', 'Твой email'),
  ('base-ru-frm-204', 'base', 'ru', 'form', 'email.placeholder.informal', 'твой@email.ru'),
  ('base-ru-frm-205', 'base', 'ru', 'form', 'phone.label.informal', 'Твой телефон'),
  ('base-ru-frm-206', 'base', 'ru', 'form', 'message.label.informal', 'Твоё сообщение'),
  ('base-ru-frm-207', 'base', 'ru', 'form', 'message.placeholder.informal', 'Расскажи нам подробнее...'),
  ('base-ru-frm-208', 'base', 'ru', 'form', 'password.label.informal', 'Твой пароль');
