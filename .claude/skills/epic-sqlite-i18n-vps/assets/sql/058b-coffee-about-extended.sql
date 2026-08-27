-- ============================================================
-- 058b-coffee-about-extended.sql
-- Coffee shop: about namespace — extension with value descriptions,
-- process steps, and gallery captions.
-- Companion to 058-coffee-about.sql (which has badge/title/subtitle/mission/stats/values.title/values.<x>.title/story).
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  -- Values descriptions
  ('cof-en-abt-100', 'coffee-shop', 'en', 'about', 'values.passion.desc', 'We are in love with every bean and every stage of its transformation into a beverage'),
  ('cof-en-abt-101', 'coffee-shop', 'en', 'about', 'values.quality.desc', 'Only the best Arabica and Robusta varieties from around the world'),
  ('cof-en-abt-102', 'coffee-shop', 'en', 'about', 'values.sustainability.desc', 'Supporting farmers and the environment'),
  ('cof-en-abt-103', 'coffee-shop', 'en', 'about', 'values.community.desc', 'A place where ideas are born and like-minded people meet'),

  -- Process section
  ('cof-en-abt-110', 'coffee-shop', 'en', 'about', 'process.title', 'Production Process'),
  ('cof-en-abt-111', 'coffee-shop', 'en', 'about', 'process.sourcing.title', 'Bean Sourcing'),
  ('cof-en-abt-112', 'coffee-shop', 'en', 'about', 'process.sourcing.desc', 'Direct supply from the best farmers'),
  ('cof-en-abt-113', 'coffee-shop', 'en', 'about', 'process.roasting.title', 'Roasting'),
  ('cof-en-abt-114', 'coffee-shop', 'en', 'about', 'process.roasting.desc', 'Artisanal roasting profiles on professional equipment'),
  ('cof-en-abt-115', 'coffee-shop', 'en', 'about', 'process.quality_control.title', 'Quality Control'),
  ('cof-en-abt-116', 'coffee-shop', 'en', 'about', 'process.quality_control.desc', 'Checking every batch with strict cupping'),
  ('cof-en-abt-117', 'coffee-shop', 'en', 'about', 'process.delivery.title', 'Delivery'),
  ('cof-en-abt-118', 'coffee-shop', 'en', 'about', 'process.delivery.desc', 'Fast delivery nationwide with valved packaging'),

  -- Gallery
  ('cof-en-abt-120', 'coffee-shop', 'en', 'about', 'gallery.title', 'A Peek Inside the Workshop'),
  ('cof-en-abt-121', 'coffee-shop', 'en', 'about', 'gallery.captions.roasting', 'The roasting process'),
  ('cof-en-abt-122', 'coffee-shop', 'en', 'about', 'gallery.captions.barista', 'The barista team'),
  ('cof-en-abt-123', 'coffee-shop', 'en', 'about', 'gallery.captions.beans', 'Selected beans'),
  ('cof-en-abt-124', 'coffee-shop', 'en', 'about', 'gallery.captions.cafe', 'The cafe atmosphere');
