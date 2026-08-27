-- ============================================================
-- 060-coffee-testimonials.sql
-- Coffee shop: testimonials namespace
-- Source: r013-testimonials.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-tst-001', 'coffee-shop', 'en', 'testimonials', 'badge.v1', 'Our Guests'),
  ('cof-en-tst-002', 'coffee-shop', 'en', 'testimonials', 'title.v1', 'What They Say About Us'),
  ('cof-en-tst-003', 'coffee-shop', 'en', 'testimonials', 'subtitle.v1', 'We value your feedback.'),
  ('cof-en-tst-004', 'coffee-shop', 'en', 'testimonials', 'cta.v1', 'Leave a Review');
