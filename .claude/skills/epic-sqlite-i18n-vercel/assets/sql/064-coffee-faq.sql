-- ============================================================
-- 064-coffee-faq.sql
-- Coffee shop: faq namespace (28 Q&A pairs + categories + CTA)
-- Source: r017-faq.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-faq-001', 'coffee-shop', 'en', 'faq', 'badge', 'Frequently Asked Questions'),
  ('cof-en-faq-002', 'coffee-shop', 'en', 'faq', 'title', 'FAQ'),
  ('cof-en-faq-003', 'coffee-shop', 'en', 'faq', 'subtitle', 'Answers to popular questions about our coffee, food, and delivery.'),
  -- Categories
  ('cof-en-faq-010', 'coffee-shop', 'en', 'faq', 'categories.general', 'General Questions'),
  ('cof-en-faq-011', 'coffee-shop', 'en', 'faq', 'categories.food_and_drinks', 'Food and Drinks'),
  ('cof-en-faq-012', 'coffee-shop', 'en', 'faq', 'categories.delivery_and_shop', 'Shop and Delivery'),
  ('cof-en-faq-013', 'coffee-shop', 'en', 'faq', 'categories.delivery_partners', 'Delivery via Partners'),
  ('cof-en-faq-014', 'coffee-shop', 'en', 'faq', 'categories.ordering_via_apps', 'Ordering via Apps'),
  -- Q&A items
  ('cof-en-faq-020', 'coffee-shop', 'en', 'faq', 'items.q001.q', 'Are you pet-friendly?'),
  ('cof-en-faq-021', 'coffee-shop', 'en', 'faq', 'items.q001.a', 'Yes, we are pet-friendly. We welcome guests with well-behaved pets.'),
  ('cof-en-faq-022', 'coffee-shop', 'en', 'faq', 'items.q002.q', 'Do you have Wi-Fi and power outlets?'),
  ('cof-en-faq-023', 'coffee-shop', 'en', 'faq', 'items.q002.a', 'Yes. We offer free Wi-Fi, and there are outlets at many of the tables.'),
  ('cof-en-faq-024', 'coffee-shop', 'en', 'faq', 'items.q003.q', 'Do you have vegan or gluten-free options?'),
  ('cof-en-faq-025', 'coffee-shop', 'en', 'faq', 'items.q003.a', 'Yes. We offer vegan desserts, sandwiches, and alternative milk. Gluten-free items are marked on the menu.'),
  ('cof-en-faq-026', 'coffee-shop', 'en', 'faq', 'items.q004.q', 'Should I inform you about my allergies?'),
  ('cof-en-faq-027', 'coffee-shop', 'en', 'faq', 'items.q004.a', 'Absolutely. Please inform your barista or server before ordering.'),
  ('cof-en-faq-028', 'coffee-shop', 'en', 'faq', 'items.q005.q', 'How quickly do you deliver coffee from the online store?'),
  ('cof-en-faq-029', 'coffee-shop', 'en', 'faq', 'items.q005.a', 'Delivery within the city usually takes 1-2 business days. We roast to order.'),
  ('cof-en-faq-030', 'coffee-shop', 'en', 'faq', 'items.q006.q', 'Can I return a product?'),
  ('cof-en-faq-031', 'coffee-shop', 'en', 'faq', 'items.q006.a', 'As a food product, coffee is non-returnable. If you have any quality concerns, please contact us.'),
  ('cof-en-faq-032', 'coffee-shop', 'en', 'faq', 'items.q007.q', 'Can I order delivery through third-party services?'),
  ('cof-en-faq-033', 'coffee-shop', 'en', 'faq', 'items.q007.a', 'Yes, we are available on popular delivery services like Uber Eats. You can find us in the app.'),
  ('cof-en-faq-034', 'coffee-shop', 'en', 'faq', 'items.q008.q', 'How do I pay for an order through a delivery service?'),
  ('cof-en-faq-035', 'coffee-shop', 'en', 'faq', 'items.q008.a', 'Payment is made through your account on the selected delivery service.'),
  ('cof-en-faq-036', 'coffee-shop', 'en', 'faq', 'items.q009.q', 'How long does coffee stay fresh?'),
  ('cof-en-faq-037', 'coffee-shop', 'en', 'faq', 'items.q009.a', 'Our bags with a degassing valve keep the coffee fresh for up to 3 months. After opening, consume within 2-3 weeks.'),
  ('cof-en-faq-038', 'coffee-shop', 'en', 'faq', 'items.q010.q', 'Do you work with coffee shops?'),
  ('cof-en-faq-039', 'coffee-shop', 'en', 'faq', 'items.q010.a', 'Yes, we supply beans to coffee shops, restaurants, and offices. Contact us for a wholesale price list.'),
  ('cof-en-faq-040', 'coffee-shop', 'en', 'faq', 'items.q011.q', 'Where do you source your beans?'),
  ('cof-en-faq-041', 'coffee-shop', 'en', 'faq', 'items.q011.a', 'We work directly with farmers from Ethiopia, Colombia, Kenya, Brazil, and other coffee belt countries.'),
  ('cof-en-faq-042', 'coffee-shop', 'en', 'faq', 'items.q012.q', 'What roast profile do you use?'),
  ('cof-en-faq-043', 'coffee-shop', 'en', 'faq', 'items.q012.a', 'We select a unique profile for each variety. We primarily stick to light and medium roasts.'),
  ('cof-en-faq-044', 'coffee-shop', 'en', 'faq', 'items.q013.q', 'How should I store coffee properly?'),
  ('cof-en-faq-045', 'coffee-shop', 'en', 'faq', 'items.q013.a', 'Store beans in our original packaging in a dark, dry, cool place. Avoid the refrigerator and direct sunlight.'),
  ('cof-en-faq-046', 'coffee-shop', 'en', 'faq', 'items.q014.q', 'What brewing method do you recommend?'),
  ('cof-en-faq-047', 'coffee-shop', 'en', 'faq', 'items.q014.a', 'Every variety is unique. We provide brewing recommendations for each lot. But don''t be afraid to experiment!'),
  ('cof-en-faq-048', 'coffee-shop', 'en', 'faq', 'items.q015.q', 'Do you offer a subscription for regular deliveries?'),
  ('cof-en-faq-049', 'coffee-shop', 'en', 'faq', 'items.q015.a', 'Yes, we have a flexible subscription system with regular fresh coffee and an additional discount.'),
  ('cof-en-faq-050', 'coffee-shop', 'en', 'faq', 'items.q016.q', 'How do I place an order on Uber Eats?'),
  ('cof-en-faq-051', 'coffee-shop', 'en', 'faq', 'items.q016.a', 'Through the Uber Eats app: add items to your cart, then confirm and track your order.'),
  ('cof-en-faq-052', 'coffee-shop', 'en', 'faq', 'items.q017.q', 'How quickly do you deliver orders?'),
  ('cof-en-faq-053', 'coffee-shop', 'en', 'faq', 'items.q017.a', 'Standard delivery within the city takes 1-2 business days. Orders placed before 2:00 PM ship the same day.'),
  -- CTA
  ('cof-en-faq-060', 'coffee-shop', 'en', 'faq', 'cta.contact_us', 'Still have questions? Get in touch with us!'),
  ('cof-en-faq-061', 'coffee-shop', 'en', 'faq', 'cta.contact_btn', 'Contact Us'),
  ('cof-en-faq-062', 'coffee-shop', 'en', 'faq', 'cta.question_prompt', 'Haven''t found the answer to your question?');
