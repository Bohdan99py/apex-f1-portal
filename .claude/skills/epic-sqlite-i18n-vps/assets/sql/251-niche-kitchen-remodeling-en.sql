-- niche-kitchen-remodeling: EN seed
-- Hero, before/after, calculator, features, contact, footer.
INSERT OR REPLACE INTO translations(id,module,language,namespace,key,value) VALUES
  ('kit-en-her-001','kitchen-remodeling','en','hero','title.v1','Transform Your Kitchen Into a Masterpiece'),
  ('kit-en-her-002','kitchen-remodeling','en','hero','subtitle.v1','San Francisco''s premier design-build firm. We deliver bespoke kitchen renovations on time and within budget.'),
  ('kit-en-her-003','kitchen-remodeling','en','hero','cta.v1','Get Free Estimate'),

  ('kit-en-ba-001','kitchen-remodeling','en','before_after','title','See the Transformation'),
  ('kit-en-ba-002','kitchen-remodeling','en','before_after','subtitle','Drag the slider to see how we turn outdated spaces into modern luxury.'),
  ('kit-en-ba-003','kitchen-remodeling','en','before_after','before_alt','Outdated kitchen from the 90s'),
  ('kit-en-ba-004','kitchen-remodeling','en','before_after','after_alt','Modern luxury kitchen renovation'),

  ('kit-en-calc-001','kitchen-remodeling','en','calculator','title','Instant Renovation Quote'),
  ('kit-en-calc-002','kitchen-remodeling','en','calculator','subtitle','Get a preliminary estimate for your project in San Francisco & Bay Area.'),
  ('kit-en-calc-003','kitchen-remodeling','en','calculator','section.title','Estimate Your Investment'),
  ('kit-en-calc-004','kitchen-remodeling','en','calculator','section.subtitle','Use our interactive tool to get a ballpark figure for your kitchen remodel in the Bay Area.'),
  ('kit-en-calc-005','kitchen-remodeling','en','calculator','tier.essential.label','Essential'),
  ('kit-en-calc-006','kitchen-remodeling','en','calculator','tier.essential.desc','Cosmetic update, retaining layout.'),
  ('kit-en-calc-007','kitchen-remodeling','en','calculator','tier.custom.label','Custom'),
  ('kit-en-calc-008','kitchen-remodeling','en','calculator','tier.custom.desc','Full remodel, semi-custom cabinets, new layout.'),
  ('kit-en-calc-009','kitchen-remodeling','en','calculator','tier.luxury.label','Luxury'),
  ('kit-en-calc-010','kitchen-remodeling','en','calculator','tier.luxury.desc','High-end finishes, custom millwork, structural changes.'),

  ('kit-en-feat-001','kitchen-remodeling','en','features','licensed.title','Licensed & Insured'),
  ('kit-en-feat-002','kitchen-remodeling','en','features','licensed.desc','Fully bonded CA Gen. Contractor B-License.'),
  ('kit-en-feat-003','kitchen-remodeling','en','features','pricing.title','Fixed Pricing'),
  ('kit-en-feat-004','kitchen-remodeling','en','features','pricing.desc','No hidden fees. We stick to the agreed budget.'),
  ('kit-en-feat-005','kitchen-remodeling','en','features','timeline.title','4-Week Timeline'),
  ('kit-en-feat-006','kitchen-remodeling','en','features','timeline.desc','Efficient workflow to minimize disruption.'),

  ('kit-en-cnt-001','kitchen-remodeling','en','contact','title','Start Your Project'),
  ('kit-en-cnt-002','kitchen-remodeling','en','contact','subtitle','Tell us about your vision. We respond within 2 hours.'),
  ('kit-en-cnt-003','kitchen-remodeling','en','contact','phone.v1','+1 (415) 555-0123'),
  ('kit-en-cnt-004','kitchen-remodeling','en','contact','email.v1','hello@sf-kitchens.demo'),
  ('kit-en-cnt-005','kitchen-remodeling','en','contact','phone.label','Call Us 24/7'),
  ('kit-en-cnt-006','kitchen-remodeling','en','contact','email.label','Email'),
  ('kit-en-cnt-007','kitchen-remodeling','en','contact','form.title','Book Free Consultation'),
  ('kit-en-cnt-008','kitchen-remodeling','en','contact','form.request_title','Request Consultation'),
  ('kit-en-cnt-009','kitchen-remodeling','en','contact','form.name_placeholder','Your Name'),
  ('kit-en-cnt-010','kitchen-remodeling','en','contact','form.email_placeholder','Email Address'),
  ('kit-en-cnt-011','kitchen-remodeling','en','contact','form.budget_label','Estimated Budget'),
  ('kit-en-cnt-012','kitchen-remodeling','en','contact','form.message_placeholder','Tell us about your project...'),
  ('kit-en-cnt-013','kitchen-remodeling','en','contact','form.submit','Send Request'),
  ('kit-en-cnt-014','kitchen-remodeling','en','contact','form.submitting','Sending...'),
  ('kit-en-cnt-015','kitchen-remodeling','en','contact','form.success_title','Received!'),
  ('kit-en-cnt-016','kitchen-remodeling','en','contact','form.success_message','We will contact you shortly.'),

  ('kit-en-brand-001','kitchen-remodeling','en','brand','name.v1','SF.Kitchens'),
  ('kit-en-brand-002','kitchen-remodeling','en','brand','demo_company','Bob Construction'),

  ('kit-en-foot-001','kitchen-remodeling','en','footer','copyright','SF.Kitchens Demo. All rights reserved.'),
  ('kit-en-foot-002','kitchen-remodeling','en','footer','designed_by','Designed & Developed by');

-- Media for hero + before/after
INSERT OR REPLACE INTO media_metadata(id,module,language,media_type,media_key,src,alt,width,height,mime_type) VALUES
  ('kit-en-med-001','kitchen-remodeling','en','image','hero.bg','/images/demo/kitchen/hero-bg.webp','Luxury kitchen renovation hero',1920,1080,'image/webp'),
  ('kit-en-med-002','kitchen-remodeling','en','image','before_after.before','/images/demo/kitchen/before.webp','Outdated kitchen from the 90s',1024,1024,'image/webp'),
  ('kit-en-med-003','kitchen-remodeling','en','image','before_after.after','/images/demo/kitchen/after.webp','Modern luxury kitchen renovation',1024,1024,'image/webp');
