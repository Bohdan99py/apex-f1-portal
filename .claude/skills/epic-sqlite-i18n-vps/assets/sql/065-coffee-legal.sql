-- ============================================================
-- 065-coffee-legal.sql
-- Coffee shop: legal namespace (privacy, ToS, shipping, cookie)
-- Source: r021-legal.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-leg-001', 'coffee-shop', 'en', 'legal', 'privacy_policy.link_text', 'Privacy Policy'),
  ('cof-en-leg-002', 'coffee-shop', 'en', 'legal', 'privacy_policy.title', 'Personal Data Processing Policy'),
  ('cof-en-leg-003', 'coffee-shop', 'en', 'legal', 'tos.link_text', 'Public Offer'),
  ('cof-en-leg-004', 'coffee-shop', 'en', 'legal', 'tos.title', 'Terms of Service'),
  ('cof-en-leg-005', 'coffee-shop', 'en', 'legal', 'shipping_returns.link_text', 'Shipping and Returns'),
  ('cof-en-leg-006', 'coffee-shop', 'en', 'legal', 'shipping_returns.title', 'Shipping and Return Policy'),
  ('cof-en-leg-007', 'coffee-shop', 'en', 'legal', 'cookie.text', 'We use cookies to improve your experience on our site.'),
  ('cof-en-leg-008', 'coffee-shop', 'en', 'legal', 'cookie.accept_btn', 'Accept'),
  ('cof-en-leg-009', 'coffee-shop', 'en', 'legal', 'cookie.decline_btn', 'Decline');
