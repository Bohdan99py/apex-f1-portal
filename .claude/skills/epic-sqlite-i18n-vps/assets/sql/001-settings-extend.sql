-- ============================================================
-- 001-settings-extend.sql
-- Extend settings.db: add sort_order, modules table, new settings
-- Target: src/data/settings.db
-- ============================================================

-- Add sort_order column to languages
-- If column already exists, apply_sql.py gracefully skips the error
ALTER TABLE languages ADD COLUMN sort_order INTEGER DEFAULT 0;

-- ============================================================
-- Таблица modules — реестр подключённых .db модулей
-- ============================================================
CREATE TABLE IF NOT EXISTS modules (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  db_filename TEXT NOT NULL,
  enabled INTEGER NOT NULL DEFAULT 1,
  sort_order INTEGER DEFAULT 0,
  description TEXT DEFAULT ''
);

-- ============================================================
-- Новые настройки в general
-- ============================================================
INSERT OR REPLACE INTO general (id, name, value) VALUES
  ('set-003', 'fallback_language', 'en');
INSERT OR REPLACE INTO general (id, name, value) VALUES
  ('set-004', 'default_currency', 'USD');
INSERT OR REPLACE INTO general (id, name, value) VALUES
  ('set-005', 'currency_symbol', '$');
INSERT OR REPLACE INTO general (id, name, value) VALUES
  ('set-006', 'currency_position', 'before');
INSERT OR REPLACE INTO general (id, name, value) VALUES
  ('set-007', 'site_url', '');
INSERT OR REPLACE INTO general (id, name, value) VALUES
  ('set-008', 'site_name', '');
INSERT OR REPLACE INTO general (id, name, value) VALUES
  ('set-009', 'tone_register', 'neutral');

-- ============================================================
-- Регистрация базовых модулей
-- ============================================================
INSERT OR REPLACE INTO modules (id, name, db_filename, enabled, sort_order, description) VALUES
  ('mod-001', 'base', 'modules/base-translations.db', 1, 0, 'Universal translations for any website');
INSERT OR REPLACE INTO modules (id, name, db_filename, enabled, sort_order, description) VALUES
  ('mod-002', 'additional', 'modules/translations-additional.db', 1, 999, 'Free-form additional translations');
