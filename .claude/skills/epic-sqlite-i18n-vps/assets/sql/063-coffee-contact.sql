-- ============================================================
-- 063-coffee-contact.sql
-- Coffee shop: contact namespace
-- Source: r016-contact.ts
-- Target: modules/niche-coffee-shop.db
-- ============================================================

INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-cnt-001', 'coffee-shop', 'en', 'contact', 'badge', 'Contact Us'),
  ('cof-en-cnt-002', 'coffee-shop', 'en', 'contact', 'badge_sub.v1', 'We are always happy to answer your questions and suggestions'),
  ('cof-en-cnt-003', 'coffee-shop', 'en', 'contact', 'badge_sub.v2', 'We will answer your questions and discuss collaboration'),
  ('cof-en-cnt-004', 'coffee-shop', 'en', 'contact', 'title.v1', 'Our Contacts'),
  ('cof-en-cnt-005', 'coffee-shop', 'en', 'contact', 'title.v2', 'Contact'),
  ('cof-en-cnt-010', 'coffee-shop', 'en', 'contact', 'info.address.title', 'Address'),
  ('cof-en-cnt-011', 'coffee-shop', 'en', 'contact', 'info.address.value', '42 Kofeyna St, Kyiv'),
  ('cof-en-cnt-012', 'coffee-shop', 'en', 'contact', 'info.phone.title', 'Phone'),
  ('cof-en-cnt-013', 'coffee-shop', 'en', 'contact', 'info.phone.value', '+38 (044) 123-45-67'),
  ('cof-en-cnt-014', 'coffee-shop', 'en', 'contact', 'info.email.title', 'Email'),
  ('cof-en-cnt-015', 'coffee-shop', 'en', 'contact', 'info.email.value', 'epic@mind.coffee'),
  ('cof-en-cnt-016', 'coffee-shop', 'en', 'contact', 'info.hours.title', 'Opening Hours'),
  ('cof-en-cnt-017', 'coffee-shop', 'en', 'contact', 'info.hours.value', 'Mon-Sun: 08:00 - 20:00'),
  ('cof-en-cnt-020', 'coffee-shop', 'en', 'contact', 'social.title.v1', 'Find Us on Social Media'),
  ('cof-en-cnt-021', 'coffee-shop', 'en', 'contact', 'social.title.v2', 'Follow Us'),
  ('cof-en-cnt-030', 'coffee-shop', 'en', 'contact', 'form.title', 'Write to Us'),
  ('cof-en-cnt-031', 'coffee-shop', 'en', 'contact', 'form.name.label', 'Your Name'),
  ('cof-en-cnt-032', 'coffee-shop', 'en', 'contact', 'form.name.placeholder', 'John Doe'),
  ('cof-en-cnt-033', 'coffee-shop', 'en', 'contact', 'form.email.label', 'Email'),
  ('cof-en-cnt-034', 'coffee-shop', 'en', 'contact', 'form.email.placeholder', 'your@email.com'),
  ('cof-en-cnt-035', 'coffee-shop', 'en', 'contact', 'form.subject.label', 'Subject'),
  ('cof-en-cnt-036', 'coffee-shop', 'en', 'contact', 'form.subject.placeholder.v1', 'Choose a subject'),
  ('cof-en-cnt-037', 'coffee-shop', 'en', 'contact', 'form.subject.placeholder.v2', 'Partnership Inquiry'),
  ('cof-en-cnt-038', 'coffee-shop', 'en', 'contact', 'form.message.label', 'Message'),
  ('cof-en-cnt-039', 'coffee-shop', 'en', 'contact', 'form.message.placeholder', 'Tell us how we can help...'),
  ('cof-en-cnt-040', 'coffee-shop', 'en', 'contact', 'form.submit.v1', 'Send'),
  ('cof-en-cnt-041', 'coffee-shop', 'en', 'contact', 'form.submit.v2', 'Send Message'),
  ('cof-en-cnt-042', 'coffee-shop', 'en', 'contact', 'form.success.title', 'Thank You!'),
  ('cof-en-cnt-043', 'coffee-shop', 'en', 'contact', 'form.success.message', 'We have received your message and will reply soon.'),
  ('cof-en-cnt-044', 'coffee-shop', 'en', 'contact', 'map.description', 'An interactive Google Map showing the location of our coffee shop');
