-- ============================================================
-- 057-coffee-services.sql
-- Coffee shop: services namespace (B2B, catering, education)
-- Source: r009-services.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-srv-001', 'coffee-shop', 'en', 'services', 'badge.v1', 'For Business and Events'),
  ('cof-en-srv-002', 'coffee-shop', 'en', 'services', 'subtitle.v1', 'We create coffee experiences tailored to your needs.'),
  -- Wholesale (B2B)
  ('cof-en-srv-010', 'coffee-shop', 'en', 'services', 'wholesale.title.v1', 'Wholesale Supplies (B2B)'),
  ('cof-en-srv-011', 'coffee-shop', 'en', 'services', 'wholesale.title.v2', 'Wholesale Supplies'),
  ('cof-en-srv-012', 'coffee-shop', 'en', 'services', 'wholesale.desc.v1', 'Freshly roasted beans for cafes, restaurants, and offices.'),
  ('cof-en-srv-013', 'coffee-shop', 'en', 'services', 'wholesale.desc.v2', 'We supply beans for cafes, restaurants, and offices. Custom terms and roasting profiles available.'),
  ('cof-en-srv-014', 'coffee-shop', 'en', 'services', 'wholesale.desc.v3', 'A partnership provides access to exclusive coffee varieties. We offer special conditions for HORECA.'),
  ('cof-en-srv-015', 'coffee-shop', 'en', 'services', 'wholesale.cta.v1', 'Become a Partner'),
  ('cof-en-srv-016', 'coffee-shop', 'en', 'services', 'wholesale.cta.v2', 'Discuss Collaboration'),
  ('cof-en-srv-017', 'coffee-shop', 'en', 'services', 'wholesale.cta.v3', 'Contact Us'),
  ('cof-en-srv-018', 'coffee-shop', 'en', 'services', 'wholesale.cta.v4', 'Start Collaboration'),
  -- Catering (Mobile Coffee Bar)
  ('cof-en-srv-020', 'coffee-shop', 'en', 'services', 'catering.title.v1', 'Mobile Coffee Bar'),
  ('cof-en-srv-021', 'coffee-shop', 'en', 'services', 'catering.desc.v1', 'Baristas and equipment at your event.'),
  ('cof-en-srv-022', 'coffee-shop', 'en', 'services', 'catering.cta.v1', 'Order Catering'),
  -- Education (Training and Workshops)
  ('cof-en-srv-030', 'coffee-shop', 'en', 'services', 'education.title.v1', 'Training and Workshops'),
  ('cof-en-srv-031', 'coffee-shop', 'en', 'services', 'education.desc.v1', 'Barista courses and cupping sessions on weekends.'),
  ('cof-en-srv-032', 'coffee-shop', 'en', 'services', 'education.cta.v1', 'View Course Schedule');
