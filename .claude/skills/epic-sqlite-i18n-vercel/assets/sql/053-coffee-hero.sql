-- ============================================================
-- 053-coffee-hero.sql
-- Coffee shop: hero namespace (4 variants × title+subtitle+CTA)
-- Source: r005-hero.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  -- Badges
  ('cof-en-her-001', 'coffee-shop', 'en', 'hero', 'badge.v1', 'The best coffee in the country since 2026'),
  ('cof-en-her-002', 'coffee-shop', 'en', 'hero', 'badge.v2', 'Freshly roasted coffee'),
  -- Title variant 1 (default)
  ('cof-en-her-010', 'coffee-shop', 'en', 'hero', 'title.v1.line1', 'The aroma that'),
  ('cof-en-her-011', 'coffee-shop', 'en', 'hero', 'title.v1.line2', 'awakens'),
  -- Title variant 2
  ('cof-en-her-012', 'coffee-shop', 'en', 'hero', 'title.v2.line1', 'Where the perfect'),
  ('cof-en-her-013', 'coffee-shop', 'en', 'hero', 'title.v2.line2', 'taste is born'),
  -- Title variant 3
  ('cof-en-her-014', 'coffee-shop', 'en', 'hero', 'title.v3.line1', 'The Art of Fresh Roasting'),
  -- Subtitles
  ('cof-en-her-020', 'coffee-shop', 'en', 'hero', 'subtitle.v1', 'Every cup is a story told through the perfect combination of beans, craftsmanship, and passion'),
  ('cof-en-her-021', 'coffee-shop', 'en', 'hero', 'subtitle.v2', 'Artisanal coffee roasting in the industrial heart of the city. Every cup is a result of skill and dedication to quality'),
  ('cof-en-her-022', 'coffee-shop', 'en', 'hero', 'subtitle.v3', 'Discover unique single-origin coffees and signature blends created for connoisseurs'),
  ('cof-en-her-023', 'coffee-shop', 'en', 'hero', 'subtitle.v4', 'A perfect roast inspired by minimalism and clean geometry.'),
  -- CTAs
  ('cof-en-her-030', 'coffee-shop', 'en', 'hero', 'cta.primary.v1', 'Learn More'),
  ('cof-en-her-031', 'coffee-shop', 'en', 'hero', 'cta.primary.v2', 'View Menu'),
  ('cof-en-her-032', 'coffee-shop', 'en', 'hero', 'cta.secondary.v1', 'View Menu'),
  ('cof-en-her-033', 'coffee-shop', 'en', 'hero', 'cta.secondary.v2', 'Learn More About Us'),
  ('cof-en-her-034', 'coffee-shop', 'en', 'hero', 'cta.secondary.v3', 'Go to Shop'),
  ('cof-en-her-035', 'coffee-shop', 'en', 'hero', 'cta.secondary.v4', 'Contact Us'),
  -- Features
  ('cof-en-her-040', 'coffee-shop', 'en', 'hero', 'features.roasting.title', 'Artisanal Roasting'),
  ('cof-en-her-041', 'coffee-shop', 'en', 'hero', 'features.roasting.desc', 'We roast in small batches using professional equipment'),
  ('cof-en-her-042', 'coffee-shop', 'en', 'hero', 'features.quality.title', 'Premium Grade'),
  ('cof-en-her-043', 'coffee-shop', 'en', 'hero', 'features.quality.desc', 'Only specialty coffee sourced directly from farmers'),
  ('cof-en-her-044', 'coffee-shop', 'en', 'hero', 'features.fresh.title', 'Freshness'),
  ('cof-en-her-045', 'coffee-shop', 'en', 'hero', 'features.fresh.desc', 'Roasted to order with fast delivery'),
  ('cof-en-her-046', 'coffee-shop', 'en', 'hero', 'features.fresh.desc.v2', 'Beans are roasted to order and delivered within 24 hours'),
  -- Misc
  ('cof-en-her-050', 'coffee-shop', 'en', 'hero', 'scroll', 'Scroll down'),
  ('cof-en-her-051', 'coffee-shop', 'en', 'hero', 'words.craft', 'craftsmanship'),
  ('cof-en-her-052', 'coffee-shop', 'en', 'hero', 'words.roast', 'roast'),
  ('cof-en-her-053', 'coffee-shop', 'en', 'hero', 'words.passion', 'passion');
