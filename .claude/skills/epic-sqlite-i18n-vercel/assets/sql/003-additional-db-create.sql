-- ============================================================
-- 003-additional-db-create.sql
-- Schema for translations-additional.db
-- Target: src/data/modules/translations-additional.db
-- Same schema as 002, module = 'additional' or any custom tag
-- ============================================================

-- Основная таблица переводов
CREATE TABLE IF NOT EXISTS translations (
  id TEXT PRIMARY KEY,
  module TEXT NOT NULL,
  language TEXT NOT NULL,
  namespace TEXT NOT NULL,
  key TEXT NOT NULL,
  value TEXT NOT NULL,
  context TEXT DEFAULT NULL,
  max_length INTEGER DEFAULT NULL,
  UNIQUE(module, language, namespace, key)
);

-- Медиа
CREATE TABLE IF NOT EXISTS media_metadata (
  id TEXT PRIMARY KEY,
  module TEXT NOT NULL,
  language TEXT NOT NULL,
  media_type TEXT NOT NULL,
  media_key TEXT NOT NULL,
  src TEXT DEFAULT '',
  alt TEXT DEFAULT '',
  title TEXT DEFAULT '',
  caption TEXT DEFAULT '',
  description TEXT DEFAULT '',
  width INTEGER DEFAULT NULL,
  height INTEGER DEFAULT NULL,
  mime_type TEXT DEFAULT '',
  extra_json TEXT DEFAULT '{}',
  UNIQUE(module, language, media_key)
);

-- SEO
CREATE TABLE IF NOT EXISTS seo_metadata (
  id TEXT PRIMARY KEY,
  module TEXT NOT NULL,
  language TEXT NOT NULL,
  page_key TEXT NOT NULL,
  title TEXT DEFAULT '',
  description TEXT DEFAULT '',
  og_title TEXT DEFAULT '',
  og_description TEXT DEFAULT '',
  og_image TEXT DEFAULT '',
  canonical_path TEXT DEFAULT '',
  structured_data_json TEXT DEFAULT '{}',
  UNIQUE(module, language, page_key)
);

-- Products
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  module TEXT NOT NULL,
  slug TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en',
  name TEXT NOT NULL DEFAULT '',
  description TEXT DEFAULT '',
  category TEXT DEFAULT '',
  price REAL DEFAULT 0,
  currency TEXT DEFAULT 'USD',
  sort_order INTEGER DEFAULT 0,
  active INTEGER NOT NULL DEFAULT 1,
  extra_json TEXT DEFAULT '{}',
  UNIQUE(module, slug, language)
);

-- Индексы
CREATE INDEX IF NOT EXISTS idx_tr_lookup ON translations(module, language, namespace);
CREATE INDEX IF NOT EXISTS idx_tr_key ON translations(key);
CREATE INDEX IF NOT EXISTS idx_media_lookup ON media_metadata(module, language, media_type);
CREATE INDEX IF NOT EXISTS idx_seo_lookup ON seo_metadata(module, language);
CREATE INDEX IF NOT EXISTS idx_products_lookup ON products(module, language, category);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);
