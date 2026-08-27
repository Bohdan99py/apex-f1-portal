-- Register niche-seo-metadata in settings.modules. Apply to settings.db.
-- In library: enabled=0 by default; consumer enables via own sql-local.
INSERT OR REPLACE INTO modules (id, name, db_filename, enabled, sort_order, description)
VALUES (
  'mod-seo',
  'seo-metadata',
  'modules/niche-seo-metadata.db',
  0,
  600,
  'Page-level SEO metadata (title, description, og_*) — 27 languages'
);
