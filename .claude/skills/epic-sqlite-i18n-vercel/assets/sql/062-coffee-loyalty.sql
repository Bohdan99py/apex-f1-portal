-- ============================================================
-- 062-coffee-loyalty.sql
-- Coffee shop: loyalty namespace
-- Source: r015-loyaltyProgram.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-loy-001', 'coffee-shop', 'en', 'loyalty', 'title.v1', 'Loyalty Program'),
  ('cof-en-loy-002', 'coffee-shop', 'en', 'loyalty', 'subtitle.v1', 'Earn rewards with every purchase.'),
  ('cof-en-loy-003', 'coffee-shop', 'en', 'loyalty', 'benefits_title.v1', 'Your Benefits:'),
  ('cof-en-loy-004', 'coffee-shop', 'en', 'loyalty', 'cta.v1', 'Become a Member');
