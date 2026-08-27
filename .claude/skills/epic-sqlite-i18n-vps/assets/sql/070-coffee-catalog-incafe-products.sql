-- ============================================================
-- 070-coffee-catalog-incafe-products.sql
-- Coffee shop: in-cafe menu products → products table
-- Source: catalog/inCafe/products.ts
-- Target: modules/niche-coffee-shop.db → products table
-- ============================================================

INSERT OR REPLACE INTO products (id, module, slug, language, name, description, category, price, currency, sort_order) VALUES
  ('cof-en-prd-001', 'coffee-shop', 'moonshot-chopped-salad', 'en', 'Moonshot Chopped Salad', 'Romaine, radicchio, salami, provolone, giardiniera', 'soups-salads', 10.00, 'USD', 1),
  ('cof-en-prd-002', 'coffee-shop', 'soba-noodle-salad', 'en', 'Soba Noodle Salad', 'Smoked chicken, pickled vegetables, sesame vinaigrette', 'soups-salads', 10.00, 'USD', 2),
  ('cof-en-prd-003', 'coffee-shop', 'colada', 'en', 'Colada', 'Espresso, pineapple, coconut, lime', 'signature', 5.50, 'USD', 3),
  ('cof-en-prd-004', 'coffee-shop', 'roxy', 'en', 'Roxy', 'Espresso, orange, orange blossom, tonic', 'signature', 5.00, 'USD', 4),
  ('cof-en-prd-005', 'coffee-shop', 'the-snickerdoodle-latte', 'en', 'The Snickerdoodle Latte', 'A creamy latte with cinnamon, vanilla, and a hint of sweetness', 'seasonal', 6.75, 'USD', 5),
  ('cof-en-prd-006', 'coffee-shop', 'apple-orchard-cold-brew', 'en', 'Apple Orchard Cold Brew', 'Apple-flavored cold brew with caramel apple or apple cinnamon cold foam', 'seasonal', 6.75, 'USD', 6),
  ('cof-en-prd-007', 'coffee-shop', 'butter-pecan-mocha', 'en', 'Butter Pecan Mocha', 'Espresso and chocolate with a creamy butter pecan syrup', 'seasonal', 6.75, 'USD', 7),
  ('cof-en-prd-008', 'coffee-shop', 'happy-trails-latte', 'en', 'Happy Trails Latte', 'A honey lavender latte', 'seasonal', 7.25, 'USD', 8),
  ('cof-en-prd-009', 'coffee-shop', 'gingerbread-maple-latte', 'en', 'Gingerbread Maple Latte', 'Gingerbread spices, espresso, and creamy milk', 'seasonal', 6.75, 'USD', 9),
  ('cof-en-prd-010', 'coffee-shop', 'ladybird-breakfast-taco-5', 'en', 'Breakfast Taco #5', 'Refried beans, potato, egg, avocado', 'breakfast', 4.50, 'USD', 10),
  ('cof-en-prd-011', 'coffee-shop', 'barista-emily', 'en', 'Emily''s Drink', 'Iced latte with pumpkin and cinnamon', 'barista-favorites', 7.25, 'USD', 11),
  ('cof-en-prd-012', 'coffee-shop', 'barista-marissa', 'en', 'Marissa''s Drink', 'Salted honey matcha', 'barista-favorites', 7.40, 'USD', 12),
  ('cof-en-prd-013', 'coffee-shop', 'barista-eden', 'en', 'Eden''s Drink', 'Cold brew with vanilla cold foam', 'barista-favorites', 6.75, 'USD', 13),
  ('cof-en-prd-014', 'coffee-shop', 'barista-sidney', 'en', 'Sidney''s Drink', 'Iced latte with maple and cinnamon, honey cold foam', 'barista-favorites', 7.00, 'USD', 14),
  ('cof-en-prd-015', 'coffee-shop', 'barista-kelsey', 'en', 'Kelsey''s Drink', 'Cappuccino with brown sugar and honey', 'barista-favorites', 7.25, 'USD', 15),
  ('cof-en-prd-016', 'coffee-shop', 'barista-mia', 'en', 'Mia''s Drink', 'Iced latte with sea salt and maple', 'barista-favorites', 7.00, 'USD', 16),
  ('cof-en-prd-017', 'coffee-shop', 'barista-lily', 'en', 'Lily''s Drink', 'Hot chocolate with cinnamon', 'barista-favorites', 6.30, 'USD', 17),
  ('cof-en-prd-018', 'coffee-shop', 'barista-avery', 'en', 'Avery''s Drink', 'Brown Sugar Latte with pumpkin spice', 'barista-favorites', 7.25, 'USD', 18),
  ('cof-en-prd-019', 'coffee-shop', 'barista-macey', 'en', 'Macey''s Drink', 'Matcha with honey and maple, cinnamon', 'barista-favorites', 7.40, 'USD', 19),
  ('cof-en-prd-020', 'coffee-shop', 'premium-coffee', 'en', 'Premium Coffee (Bottled)', 'Signature coffee: espresso, cream, and sugar', 'bottled', 4.50, 'USD', 20),
  ('cof-en-prd-021', 'coffee-shop', 'milk-tea', 'en', 'Milk Tea', 'Black tea with non-dairy creamer', 'milk-teas', 4.75, 'USD', 21),
  ('cof-en-prd-022', 'coffee-shop', 'sea-salt-coffee', 'en', 'Sea Salt Coffee', 'Sweetened americano with sea salt cream', 'sea-salt', 5.00, 'USD', 22),
  ('cof-en-prd-023', 'coffee-shop', 'sea-salt-oolong-tea', 'en', 'Sea Salt Oolong Tea', 'Floral oolong tea with sea salt cream', 'sea-salt', 5.00, 'USD', 23),
  ('cof-en-prd-024', 'coffee-shop', 'cafe-latte', 'en', 'Caffe Latte', 'Espresso and steamed milk', 'espresso', 4.50, 'USD', 24),
  ('cof-en-prd-025', 'coffee-shop', 'hazelnut-latte', 'en', 'Hazelnut Latte', 'Espresso, milk, and hazelnut syrup', 'espresso', 5.00, 'USD', 25),
  ('cof-en-prd-026', 'coffee-shop', 'vietnamese-coffee', 'en', 'Vietnamese Coffee', 'A strong drink with condensed milk and espresso', 'espresso', 5.50, 'USD', 26),
  ('cof-en-prd-027', 'coffee-shop', 'jasmine-green-tea', 'en', 'Jasmine Green Tea', 'Green tea infused with jasmine', 'fresh-teas', 4.00, 'USD', 27),
  ('cof-en-prd-028', 'coffee-shop', 'mango-green-tea', 'en', 'Mango Green Tea', 'Jasmine green tea with mango syrup', 'fresh-teas', 4.50, 'USD', 28),
  ('cof-en-prd-029', 'coffee-shop', 'oolong-tea', 'en', 'Oolong Tea', 'Fresh floral oolong tea', 'fresh-teas', 4.00, 'USD', 29),
  ('cof-en-prd-030', 'coffee-shop', 'passion-fruit-green-tea', 'en', 'Passion Fruit Green Tea', 'Jasmine green tea with passion fruit', 'fresh-teas', 4.50, 'USD', 30),
  ('cof-en-prd-031', 'coffee-shop', 'red-grapefruit-green-tea', 'en', 'Red Grapefruit Green Tea', 'Jasmine green tea with grapefruit and pulp', 'fresh-teas', 5.00, 'USD', 31),
  ('cof-en-prd-032', 'coffee-shop', 'caramel-milk-tea', 'en', 'Caramel Milk Tea', 'Milk tea with caramel sauce', 'milk-teas', 5.25, 'USD', 32);
