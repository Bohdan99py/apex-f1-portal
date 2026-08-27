-- ============================================================
-- 056-coffee-ecommerce.sql
-- Coffee shop: ecommerce namespace (shop-specific UI)
-- Source: r008-ecommerce.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  -- Product list page
  ('cof-en-eco-001', 'coffee-shop', 'en', 'ecommerce', 'product_list.subtitle.v1', 'Freshly roasted coffee, brewing accessories, and merch.'),
  ('cof-en-eco-002', 'coffee-shop', 'en', 'ecommerce', 'product_list.filters.title', 'Filters'),
  ('cof-en-eco-003', 'coffee-shop', 'en', 'ecommerce', 'product_list.filters.by_type', 'By Type'),
  ('cof-en-eco-004', 'coffee-shop', 'en', 'ecommerce', 'product_list.filters.by_origin', 'By Origin'),
  ('cof-en-eco-005', 'coffee-shop', 'en', 'ecommerce', 'product_list.filters.by_roast', 'By Roast'),
  ('cof-en-eco-006', 'coffee-shop', 'en', 'ecommerce', 'product_list.filters.by_process', 'By Process'),
  ('cof-en-eco-007', 'coffee-shop', 'en', 'ecommerce', 'product_list.filters.by_price', 'By Price'),
  ('cof-en-eco-008', 'coffee-shop', 'en', 'ecommerce', 'product_list.sorting.title', 'Sort By'),
  ('cof-en-eco-009', 'coffee-shop', 'en', 'ecommerce', 'product_list.sorting.by_price_asc', 'Price: Low to High'),
  ('cof-en-eco-010', 'coffee-shop', 'en', 'ecommerce', 'product_list.sorting.by_price_desc', 'Price: High to Low'),
  ('cof-en-eco-011', 'coffee-shop', 'en', 'ecommerce', 'product_list.sorting.by_popularity', 'Popularity'),
  ('cof-en-eco-012', 'coffee-shop', 'en', 'ecommerce', 'product_list.sorting.best_selling', 'Best Selling'),
  -- Product detail page
  ('cof-en-eco-013', 'coffee-shop', 'en', 'ecommerce', 'product_detail.details.title', 'Details'),
  ('cof-en-eco-014', 'coffee-shop', 'en', 'ecommerce', 'product_detail.details.sku', 'SKU'),
  ('cof-en-eco-015', 'coffee-shop', 'en', 'ecommerce', 'product_detail.details.tasting_notes', 'Tasting Notes'),
  ('cof-en-eco-016', 'coffee-shop', 'en', 'ecommerce', 'product_detail.details.origin', 'Origin'),
  ('cof-en-eco-017', 'coffee-shop', 'en', 'ecommerce', 'product_detail.details.roast_level', 'Roast Level'),
  ('cof-en-eco-018', 'coffee-shop', 'en', 'ecommerce', 'product_detail.details.processing', 'Processing Method'),
  ('cof-en-eco-019', 'coffee-shop', 'en', 'ecommerce', 'product_detail.details.altitude', 'Altitude'),
  ('cof-en-eco-020', 'coffee-shop', 'en', 'ecommerce', 'product_detail.options.grind', 'Grind'),
  ('cof-en-eco-021', 'coffee-shop', 'en', 'ecommerce', 'product_detail.options.weight', 'Weight'),
  ('cof-en-eco-022', 'coffee-shop', 'en', 'ecommerce', 'product_detail.related.title', 'You might also like'),
  -- Cart
  ('cof-en-eco-023', 'coffee-shop', 'en', 'ecommerce', 'cart.title', 'Your Cart'),
  ('cof-en-eco-024', 'coffee-shop', 'en', 'ecommerce', 'cart.empty_message', 'Your cart is empty. Let''s fix that!'),
  ('cof-en-eco-025', 'coffee-shop', 'en', 'ecommerce', 'cart.subtotal', 'Subtotal'),
  ('cof-en-eco-026', 'coffee-shop', 'en', 'ecommerce', 'cart.shipping_note', 'Shipping cost is calculated at the next step.'),
  ('cof-en-eco-027', 'coffee-shop', 'en', 'ecommerce', 'cart.free_shipping_banner', 'Buy in bulk and save. Orders above the threshold ship for free.'),
  -- Checkout
  ('cof-en-eco-028', 'coffee-shop', 'en', 'ecommerce', 'checkout.title.v1', 'Checkout'),
  ('cof-en-eco-029', 'coffee-shop', 'en', 'ecommerce', 'checkout.steps.contact_info', 'Contact Information'),
  ('cof-en-eco-030', 'coffee-shop', 'en', 'ecommerce', 'checkout.steps.shipping', 'Shipping'),
  ('cof-en-eco-031', 'coffee-shop', 'en', 'ecommerce', 'checkout.steps.payment', 'Payment'),
  ('cof-en-eco-032', 'coffee-shop', 'en', 'ecommerce', 'checkout.order_summary', 'Order Summary'),
  ('cof-en-eco-033', 'coffee-shop', 'en', 'ecommerce', 'checkout.confirmation.title.v1', 'Order placed successfully!'),
  ('cof-en-eco-034', 'coffee-shop', 'en', 'ecommerce', 'checkout.confirmation.message.v1', 'Thank you for your purchase! We are already preparing your order. Details have been sent to your email.'),
  -- Promotions
  ('cof-en-eco-035', 'coffee-shop', 'en', 'ecommerce', 'promotions.signup_save.subtitle.v1', 'Let''s be friends! Subscribe to our emails and get a discount on your next online store order.'),
  ('cof-en-eco-036', 'coffee-shop', 'en', 'ecommerce', 'promotions.signup_save.footnote.v1', 'Exclusions: coffee subscriptions, gift cards, coffee classes, and online cafe orders. Minimum order amount applies.');
