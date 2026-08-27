-- ============================================================
-- 076-coffee-media-metadata.sql
-- Coffee shop: media metadata (images with src + alt)
-- Source: general/r404-page404-all.ts, context from hero/gallery
-- Target: modules/niche-coffee-shop.db → media_metadata table
-- ============================================================

INSERT OR REPLACE INTO media_metadata (id, module, language, media_type, media_key, src, alt) VALUES
  -- 404 page image
  ('cof-media-en-001', 'coffee-shop', 'en', 'image', 'page.404.image',
    '/images/pages404/page404-v003.webp',
    'An illustration of a beautiful cup of coffee in a cafe'),
  -- Maintenance page image
  ('cof-media-en-002', 'coffee-shop', 'en', 'image', 'page.maintenance.image',
    '/images/maintenance/maintenance-v001.webp',
    'Coffee shop maintenance illustration'),
  -- Hero section placeholder (src to be filled by developer)
  ('cof-media-en-010', 'coffee-shop', 'en', 'image', 'hero.background',
    '',
    'Cozy coffee shop interior with warm lighting'),
  ('cof-media-en-011', 'coffee-shop', 'en', 'image', 'hero.featured_drink',
    '',
    'A beautifully crafted specialty coffee drink'),
  -- About section
  ('cof-media-en-020', 'coffee-shop', 'en', 'image', 'about.team',
    '',
    'Our barista team at work'),
  ('cof-media-en-021', 'coffee-shop', 'en', 'image', 'about.roastery',
    '',
    'Coffee roasting process at our roastery'),
  -- Logo
  ('cof-media-en-030', 'coffee-shop', 'en', 'image', 'brand.logo',
    '',
    'Coffee shop logo'),
  ('cof-media-en-031', 'coffee-shop', 'en', 'image', 'brand.logo_dark',
    '',
    'Coffee shop logo dark variant');
