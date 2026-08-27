-- ============================================================
-- 074-coffee-portfolio.sql
-- Coffee shop: portfolio site namespace
-- Source: portfolio/r001-r011 + r004-hero.ts (with ROI calculator)
-- Target: modules/niche-coffee-shop.db
-- ============================================================

-- ==================== COMMON ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-001', 'coffee-shop', 'en', 'portfolio', 'common.return_to_portfolio', 'Return to portfolio');

-- ==================== HEADER ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-010', 'coffee-shop', 'en', 'portfolio', 'header.brand', 'EpicMindArt'),
  ('cof-en-prt-011', 'coffee-shop', 'en', 'portfolio', 'header.tagline', 'Creating with soul!'),
  ('cof-en-prt-012', 'coffee-shop', 'en', 'portfolio', 'header.nav.hero', 'Home'),
  ('cof-en-prt-013', 'coffee-shop', 'en', 'portfolio', 'header.nav.works', 'Works'),
  ('cof-en-prt-014', 'coffee-shop', 'en', 'portfolio', 'header.nav.about', 'About Me'),
  ('cof-en-prt-015', 'coffee-shop', 'en', 'portfolio', 'header.nav.contact', 'Contact');

-- ==================== FOOTER ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-020', 'coffee-shop', 'en', 'portfolio', 'footer.brand.name', 'EpicMindArt'),
  ('cof-en-prt-021', 'coffee-shop', 'en', 'portfolio', 'footer.brand.description', 'Creating cozy and high-converting landing pages for coffee shops and cafes since 2025'),
  ('cof-en-prt-022', 'coffee-shop', 'en', 'portfolio', 'footer.nav.title', 'Navigation'),
  ('cof-en-prt-023', 'coffee-shop', 'en', 'portfolio', 'footer.nav.home', 'Home'),
  ('cof-en-prt-024', 'coffee-shop', 'en', 'portfolio', 'footer.nav.works', 'Works'),
  ('cof-en-prt-025', 'coffee-shop', 'en', 'portfolio', 'footer.nav.about', 'About me'),
  ('cof-en-prt-026', 'coffee-shop', 'en', 'portfolio', 'footer.nav.contact', 'Contact'),
  ('cof-en-prt-027', 'coffee-shop', 'en', 'portfolio', 'footer.services.title', 'Services'),
  ('cof-en-prt-028', 'coffee-shop', 'en', 'portfolio', 'footer.services.landing', 'Landing Pages'),
  ('cof-en-prt-029', 'coffee-shop', 'en', 'portfolio', 'footer.services.multipage', 'Multi-page Sites'),
  ('cof-en-prt-030', 'coffee-shop', 'en', 'portfolio', 'footer.services.ecommerce', 'E-commerce Stores'),
  ('cof-en-prt-031', 'coffee-shop', 'en', 'portfolio', 'footer.services.support', 'Support and Maintenance'),
  ('cof-en-prt-032', 'coffee-shop', 'en', 'portfolio', 'footer.legal.terms', 'Terms of Use'),
  ('cof-en-prt-033', 'coffee-shop', 'en', 'portfolio', 'footer.legal.privacy', 'Privacy Policy'),
  ('cof-en-prt-034', 'coffee-shop', 'en', 'portfolio', 'footer.legal.cookies', 'Cookie Policy'),
  ('cof-en-prt-035', 'coffee-shop', 'en', 'portfolio', 'footer.contact.title', 'Contact'),
  ('cof-en-prt-036', 'coffee-shop', 'en', 'portfolio', 'footer.contact.email', 'EpicMindArt@gmail.com'),
  ('cof-en-prt-037', 'coffee-shop', 'en', 'portfolio', 'footer.hours.title', 'Working Hours'),
  ('cof-en-prt-038', 'coffee-shop', 'en', 'portfolio', 'footer.hours.weekdays.label', 'Mon-Fri'),
  ('cof-en-prt-039', 'coffee-shop', 'en', 'portfolio', 'footer.hours.weekdays.time', '00:00 - 23:59'),
  ('cof-en-prt-040', 'coffee-shop', 'en', 'portfolio', 'footer.hours.saturday.label', 'Sat'),
  ('cof-en-prt-041', 'coffee-shop', 'en', 'portfolio', 'footer.hours.saturday.time', '00:00 - 23:59'),
  ('cof-en-prt-042', 'coffee-shop', 'en', 'portfolio', 'footer.hours.sunday.label', 'Sun'),
  ('cof-en-prt-043', 'coffee-shop', 'en', 'portfolio', 'footer.hours.sunday.time', '00:00 - 23:59'),
  ('cof-en-prt-044', 'coffee-shop', 'en', 'portfolio', 'footer.copyright', '© 2025 EpicMindArt. All rights reserved.'),
  ('cof-en-prt-045', 'coffee-shop', 'en', 'portfolio', 'footer.made_with', 'Made with');

-- ==================== HERO ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-050', 'coffee-shop', 'en', 'portfolio', 'hero.badge', 'Landing pages for coffee shops'),
  ('cof-en-prt-051', 'coffee-shop', 'en', 'portfolio', 'hero.title.line1', 'Creating'),
  ('cof-en-prt-052', 'coffee-shop', 'en', 'portfolio', 'hero.title.line2', 'websites'),
  ('cof-en-prt-053', 'coffee-shop', 'en', 'portfolio', 'hero.title.line3', 'that sell'),
  ('cof-en-prt-054', 'coffee-shop', 'en', 'portfolio', 'hero.words.websites', 'websites'),
  ('cof-en-prt-055', 'coffee-shop', 'en', 'portfolio', 'hero.words.experiences', 'experiences'),
  ('cof-en-prt-056', 'coffee-shop', 'en', 'portfolio', 'hero.words.stories', 'stories'),
  ('cof-en-prt-057', 'coffee-shop', 'en', 'portfolio', 'hero.subtitle', 'I specialize in creating cozy, high-converting landing pages for coffee shops and cafes. Every project is your brand''s story, told through design and technology.'),
  ('cof-en-prt-058', 'coffee-shop', 'en', 'portfolio', 'hero.stats.count_projects', '10+'),
  ('cof-en-prt-059', 'coffee-shop', 'en', 'portfolio', 'hero.stats.projects', 'projects'),
  ('cof-en-prt-060', 'coffee-shop', 'en', 'portfolio', 'hero.stats.count_exp', '2 years'),
  ('cof-en-prt-061', 'coffee-shop', 'en', 'portfolio', 'hero.stats.exp', 'of experience'),
  ('cof-en-prt-062', 'coffee-shop', 'en', 'portfolio', 'hero.stats.count_joy', '101%'),
  ('cof-en-prt-063', 'coffee-shop', 'en', 'portfolio', 'hero.stats.joy', 'of joy'),
  ('cof-en-prt-064', 'coffee-shop', 'en', 'portfolio', 'hero.cta.primary', 'Discuss the project'),
  ('cof-en-prt-065', 'coffee-shop', 'en', 'portfolio', 'hero.cta.secondary', 'View works'),
  ('cof-en-prt-066', 'coffee-shop', 'en', 'portfolio', 'hero.features.design.title', 'Unique Design'),
  ('cof-en-prt-067', 'coffee-shop', 'en', 'portfolio', 'hero.features.design.desc', 'I will create a unique design tailored to your brand and style.'),
  ('cof-en-prt-068', 'coffee-shop', 'en', 'portfolio', 'hero.features.tech.title', 'Modern Technologies'),
  ('cof-en-prt-069', 'coffee-shop', 'en', 'portfolio', 'hero.features.tech.desc', 'Next.js, React, and TypeScript for maximum speed.'),
  ('cof-en-prt-070', 'coffee-shop', 'en', 'portfolio', 'hero.features.support.title', '24/7 Reliability'),
  ('cof-en-prt-071', 'coffee-shop', 'en', 'portfolio', 'hero.features.support.desc', 'Modern technologies ensure incredible stability.'),
  ('cof-en-prt-072', 'coffee-shop', 'en', 'portfolio', 'hero.scroll', 'Scroll down'),
  -- Hero form
  ('cof-en-prt-073', 'coffee-shop', 'en', 'portfolio', 'hero.form.title', 'Let''s discuss your project?'),
  ('cof-en-prt-074', 'coffee-shop', 'en', 'portfolio', 'hero.form.subtitle', 'Submit a request, and I''ll get back to you as soon as possible.'),
  ('cof-en-prt-075', 'coffee-shop', 'en', 'portfolio', 'hero.form.name_placeholder', 'Enter your name...'),
  ('cof-en-prt-076', 'coffee-shop', 'en', 'portfolio', 'hero.form.email_placeholder', 'email@example.com'),
  ('cof-en-prt-077', 'coffee-shop', 'en', 'portfolio', 'hero.form.phone_placeholder', '+1 (555) 123-4567'),
  ('cof-en-prt-078', 'coffee-shop', 'en', 'portfolio', 'hero.form.message_placeholder', 'I want to create a website for my coffee shop...'),
  ('cof-en-prt-079', 'coffee-shop', 'en', 'portfolio', 'hero.form.submit', 'Submit Request'),
  ('cof-en-prt-080', 'coffee-shop', 'en', 'portfolio', 'hero.form.submitting', 'Submitting...'),
  ('cof-en-prt-081', 'coffee-shop', 'en', 'portfolio', 'hero.form.success.title', 'Request sent!'),
  ('cof-en-prt-082', 'coffee-shop', 'en', 'portfolio', 'hero.form.success.message', 'I will contact you shortly.'),
  -- ROI Calculator
  ('cof-en-prt-083', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.title', 'ROI Calculator'),
  ('cof-en-prt-084', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.subtitle', 'Calculate the profit from your new website'),
  ('cof-en-prt-085', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.tabs.calc', 'ROI Calculator'),
  ('cof-en-prt-086', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.tabs.contact', 'Contact Us'),
  ('cof-en-prt-087', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.types.landing', 'Landing Page'),
  ('cof-en-prt-088', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.types.multi', 'Multi-page'),
  ('cof-en-prt-089', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.cost_title', 'Development Cost'),
  ('cof-en-prt-090', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.support.label', 'Monthly Maintenance'),
  ('cof-en-prt-091', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.support.unit', '/ mo'),
  ('cof-en-prt-092', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.sliders.avg_check', 'Average Check'),
  ('cof-en-prt-093', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.sliders.visitors', 'Customers / day'),
  ('cof-en-prt-094', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.sliders.period', 'Calculation Period'),
  ('cof-en-prt-095', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.sliders.approx', '≈'),
  ('cof-en-prt-096', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.sliders.per_month', 'per month'),
  ('cof-en-prt-097', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.units.year', 'year'),
  ('cof-en-prt-098', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.units.years', 'years'),
  ('cof-en-prt-099', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.results.net_profit', 'Net Profit for'),
  ('cof-en-prt-100', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.results.sales_needed', 'Sales Needed'),
  ('cof-en-prt-101', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.results.sales_total', '(total)'),
  ('cof-en-prt-102', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.results.sales_site', '(website)'),
  ('cof-en-prt-103', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.results.payback', 'Payback Period'),
  ('cof-en-prt-104', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.results.less_month', '< 1 mo.'),
  ('cof-en-prt-105', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.results.months', 'mo.'),
  ('cof-en-prt-106', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.results.profit_desc', '(Total Revenue - Website Cost)'),
  ('cof-en-prt-107', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.tooltips.clients', 'This is the number of visitors who made a purchase (generated revenue) thanks to the website.'),
  ('cof-en-prt-108', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.tooltips.formula.label', 'Formula:'),
  ('cof-en-prt-109', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.tooltips.formula.income', 'Revenue'),
  ('cof-en-prt-110', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.tooltips.formula.income_desc', '(Clients × Check)'),
  ('cof-en-prt-111', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.tooltips.formula.expenses', 'Expenses'),
  ('cof-en-prt-112', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.tooltips.formula.dev', 'Dev Cost'),
  ('cof-en-prt-113', 'coffee-shop', 'en', 'portfolio', 'hero.calculator.tooltips.formula.support', '+ Support');

-- ==================== FEATURED WORKS ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-120', 'coffee-shop', 'en', 'portfolio', 'featured.badge', 'Featured Works'),
  ('cof-en-prt-121', 'coffee-shop', 'en', 'portfolio', 'featured.title', 'Recent Projects'),
  ('cof-en-prt-122', 'coffee-shop', 'en', 'portfolio', 'featured.subtitle', 'My best work from recent months'),
  ('cof-en-prt-123', 'coffee-shop', 'en', 'portfolio', 'featured.view_mode.desktop', 'Desktop'),
  ('cof-en-prt-124', 'coffee-shop', 'en', 'portfolio', 'featured.view_mode.mobile', 'Mobile');

-- ==================== ABOUT ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-130', 'coffee-shop', 'en', 'portfolio', 'about.badge', 'About Me'),
  ('cof-en-prt-131', 'coffee-shop', 'en', 'portfolio', 'about.title', 'I don''t just build websites'),
  ('cof-en-prt-132', 'coffee-shop', 'en', 'portfolio', 'about.subtitle', 'I create digital spaces that capture the atmosphere of your establishment'),
  ('cof-en-prt-133', 'coffee-shop', 'en', 'portfolio', 'about.story.title', 'My Story'),
  ('cof-en-prt-134', 'coffee-shop', 'en', 'portfolio', 'about.story.p1', 'The idea of creating websites for coffee shops was born from a love for coffee and web design. I noticed that many wonderful coffee shops have outdated or generic websites that don''t convey their true atmosphere.'),
  ('cof-en-prt-135', 'coffee-shop', 'en', 'portfolio', 'about.story.p2', 'My mission is to create websites that act as a 24/7 showcase for your business. I start every project by immersing myself in your atmosphere.'),
  ('cof-en-prt-136', 'coffee-shop', 'en', 'portfolio', 'about.story.p3', 'Today, I specialize exclusively in the coffee industry, which allows me to understand all the nuances and create truly effective solutions.'),
  ('cof-en-prt-137', 'coffee-shop', 'en', 'portfolio', 'about.stats.founded.value', '2025'),
  ('cof-en-prt-138', 'coffee-shop', 'en', 'portfolio', 'about.stats.founded.label', 'Founded'),
  ('cof-en-prt-139', 'coffee-shop', 'en', 'portfolio', 'about.stats.projects.value', '10+'),
  ('cof-en-prt-140', 'coffee-shop', 'en', 'portfolio', 'about.stats.projects.label', 'Completed Projects'),
  ('cof-en-prt-141', 'coffee-shop', 'en', 'portfolio', 'about.stats.clients.value', '2'),
  ('cof-en-prt-142', 'coffee-shop', 'en', 'portfolio', 'about.stats.clients.label', 'Years of experience'),
  ('cof-en-prt-143', 'coffee-shop', 'en', 'portfolio', 'about.stats.conversion.value', '101%'),
  ('cof-en-prt-144', 'coffee-shop', 'en', 'portfolio', 'about.stats.conversion.label', 'Joy from work'),
  ('cof-en-prt-145', 'coffee-shop', 'en', 'portfolio', 'about.values.title', 'My Values'),
  ('cof-en-prt-146', 'coffee-shop', 'en', 'portfolio', 'about.values.craft.title', 'Craft & Details'),
  ('cof-en-prt-147', 'coffee-shop', 'en', 'portfolio', 'about.values.craft.desc', 'Every pixel matters. I don''t just create templates, but unique works of art.'),
  ('cof-en-prt-148', 'coffee-shop', 'en', 'portfolio', 'about.values.performance.title', 'Performance'),
  ('cof-en-prt-149', 'coffee-shop', 'en', 'portfolio', 'about.values.performance.desc', 'A website must load instantly. I use only modern technologies.'),
  ('cof-en-prt-150', 'coffee-shop', 'en', 'portfolio', 'about.values.conversion.title', 'Conversion'),
  ('cof-en-prt-151', 'coffee-shop', 'en', 'portfolio', 'about.values.conversion.desc', 'Beauty must sell. Every element works towards your business goals.'),
  ('cof-en-prt-152', 'coffee-shop', 'en', 'portfolio', 'about.values.partnership.title', 'Partnership'),
  ('cof-en-prt-153', 'coffee-shop', 'en', 'portfolio', 'about.values.partnership.desc', 'I don''t just build a site and leave. I become part of your team.'),
  ('cof-en-prt-154', 'coffee-shop', 'en', 'portfolio', 'about.process.title', 'How I work.'),
  ('cof-en-prt-155', 'coffee-shop', 'en', 'portfolio', 'about.process.subtitle', 'A transparent process from idea to launch'),
  ('cof-en-prt-156', 'coffee-shop', 'en', 'portfolio', 'about.process.research.title', 'Research'),
  ('cof-en-prt-157', 'coffee-shop', 'en', 'portfolio', 'about.process.research.desc', 'I study your brand and target audience. I conduct interviews and analysis.'),
  ('cof-en-prt-158', 'coffee-shop', 'en', 'portfolio', 'about.process.design.title', 'Design'),
  ('cof-en-prt-159', 'coffee-shop', 'en', 'portfolio', 'about.process.design.desc', 'I create a unique concept and prototypes. I discuss every detail with you.'),
  ('cof-en-prt-160', 'coffee-shop', 'en', 'portfolio', 'about.process.development.title', 'Development'),
  ('cof-en-prt-161', 'coffee-shop', 'en', 'portfolio', 'about.process.development.desc', 'I turn the design into a live website with animations and perfect performance.'),
  ('cof-en-prt-162', 'coffee-shop', 'en', 'portfolio', 'about.process.launch.title', 'Launch & Support'),
  ('cof-en-prt-163', 'coffee-shop', 'en', 'portfolio', 'about.process.launch.desc', 'I test, launch, and continue to improve your site after release.'),
  ('cof-en-prt-164', 'coffee-shop', 'en', 'portfolio', 'about.gallery.title', 'My favorite coffee');

-- ==================== WORKS ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-170', 'coffee-shop', 'en', 'portfolio', 'works.badge', 'All Works'),
  ('cof-en-prt-171', 'coffee-shop', 'en', 'portfolio', 'works.title', 'Portfolio'),
  ('cof-en-prt-172', 'coffee-shop', 'en', 'portfolio', 'works.subtitle', 'More than 10 high-quality projects'),
  ('cof-en-prt-173', 'coffee-shop', 'en', 'portfolio', 'works.filter.all', 'All Projects'),
  ('cof-en-prt-174', 'coffee-shop', 'en', 'portfolio', 'works.filter.landing', 'Landing Pages'),
  ('cof-en-prt-175', 'coffee-shop', 'en', 'portfolio', 'works.filter.multipage', 'Multi-page'),
  ('cof-en-prt-176', 'coffee-shop', 'en', 'portfolio', 'works.filter.ecommerce', 'E-commerce'),
  ('cof-en-prt-177', 'coffee-shop', 'en', 'portfolio', 'works.filter.corporate', 'Corporate'),
  ('cof-en-prt-178', 'coffee-shop', 'en', 'portfolio', 'works.load_more', 'Load More'),
  ('cof-en-prt-179', 'coffee-shop', 'en', 'portfolio', 'works.no_more', 'No more projects'),
  ('cof-en-prt-180', 'coffee-shop', 'en', 'portfolio', 'works.visit_site', 'Visit Site');

-- ==================== CONTACT ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-185', 'coffee-shop', 'en', 'portfolio', 'contact.badge', 'Contact me'),
  ('cof-en-prt-186', 'coffee-shop', 'en', 'portfolio', 'contact.title', 'Ready to start a project?'),
  ('cof-en-prt-187', 'coffee-shop', 'en', 'portfolio', 'contact.subtitle', 'Leave a request or write to me directly'),
  ('cof-en-prt-188', 'coffee-shop', 'en', 'portfolio', 'contact.info.email.title', 'Email'),
  ('cof-en-prt-189', 'coffee-shop', 'en', 'portfolio', 'contact.info.email.value', 'EpicMindArt@gmail.com'),
  ('cof-en-prt-190', 'coffee-shop', 'en', 'portfolio', 'contact.form.title', 'Send a request'),
  ('cof-en-prt-191', 'coffee-shop', 'en', 'portfolio', 'contact.form.name_placeholder', 'Your name'),
  ('cof-en-prt-192', 'coffee-shop', 'en', 'portfolio', 'contact.form.email_placeholder', 'your@email.com'),
  ('cof-en-prt-193', 'coffee-shop', 'en', 'portfolio', 'contact.form.phone_placeholder', '+1 (555) 123-4567'),
  ('cof-en-prt-194', 'coffee-shop', 'en', 'portfolio', 'contact.form.message_placeholder', 'Tell me about your project...'),
  ('cof-en-prt-195', 'coffee-shop', 'en', 'portfolio', 'contact.form.budget.label', 'Project Budget'),
  ('cof-en-prt-196', 'coffee-shop', 'en', 'portfolio', 'contact.form.budget.small', 'Under $500'),
  ('cof-en-prt-197', 'coffee-shop', 'en', 'portfolio', 'contact.form.budget.medium', '$500 - $2,000'),
  ('cof-en-prt-198', 'coffee-shop', 'en', 'portfolio', 'contact.form.budget.large', '$2,000 - $5,000'),
  ('cof-en-prt-199', 'coffee-shop', 'en', 'portfolio', 'contact.form.budget.enterprise', '$5,000+'),
  ('cof-en-prt-200', 'coffee-shop', 'en', 'portfolio', 'contact.form.submit', 'Submit Request'),
  ('cof-en-prt-201', 'coffee-shop', 'en', 'portfolio', 'contact.form.submitting', 'Submitting...'),
  ('cof-en-prt-202', 'coffee-shop', 'en', 'portfolio', 'contact.form.success.title', 'Thank you for your request!'),
  ('cof-en-prt-203', 'coffee-shop', 'en', 'portfolio', 'contact.form.success.message', 'I will contact you within 2 hours during business hours.');

-- ==================== FAQ ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-210', 'coffee-shop', 'en', 'portfolio', 'faq.badge', 'Frequently Asked Questions'),
  ('cof-en-prt-211', 'coffee-shop', 'en', 'portfolio', 'faq.title', 'Answers to Your Questions'),
  ('cof-en-prt-212', 'coffee-shop', 'en', 'portfolio', 'faq.subtitle', 'Everything you wanted to know about creating a website for a coffee shop'),
  ('cof-en-prt-213', 'coffee-shop', 'en', 'portfolio', 'faq.items.timeline.q', 'How long does it take to create a website?'),
  ('cof-en-prt-214', 'coffee-shop', 'en', 'portfolio', 'faq.items.timeline.a', 'Thanks to modern technologies, I can shorten the time to 1-2 weeks. A multi-page site or a full-fledged e-commerce store takes 3-4 weeks. The exact timeline depends on the project''s complexity and the speed of your approvals.'),
  ('cof-en-prt-215', 'coffee-shop', 'en', 'portfolio', 'faq.items.cost.q', 'How much does development cost?'),
  ('cof-en-prt-216', 'coffee-shop', 'en', 'portfolio', 'faq.items.cost.a', 'The cost of a basic landing page is up to $500. A multi-page website is $500 – $1,500. An online store starts from $3,000. The final price is determined after the brief and depends on the number of pages, functionality, and design.'),
  ('cof-en-prt-217', 'coffee-shop', 'en', 'portfolio', 'faq.items.technologies.q', 'What technologies do you use?'),
  ('cof-en-prt-218', 'coffee-shop', 'en', 'portfolio', 'faq.items.technologies.a', 'I specialize in a modern stack: Next.js 15+, React 19, TypeScript, Tailwind CSS 4, Framer Motion. This ensures maximum website speed, SEO optimization, and ease of future maintenance.'),
  ('cof-en-prt-219', 'coffee-shop', 'en', 'portfolio', 'faq.items.maintenance.q', 'Is support needed after launch?'),
  ('cof-en-prt-220', 'coffee-shop', 'en', 'portfolio', 'faq.items.maintenance.a', 'For the first 4 weeks after launch, I provide free technical support and bug fixes. After that, I offer paid support packages starting at $30/month or work on a per-request basis. A discounted annual maintenance plan is also available.'),
  ('cof-en-prt-221', 'coffee-shop', 'en', 'portfolio', 'faq.items.content.q', 'Who creates the content for the site?'),
  ('cof-en-prt-222', 'coffee-shop', 'en', 'portfolio', 'faq.items.content.a', 'I can work with your materials or help with content creation. I usually populate the content using AI generation.'),
  ('cof-en-prt-223', 'coffee-shop', 'en', 'portfolio', 'faq.items.changes.q', 'Can changes be made during the process?'),
  ('cof-en-prt-224', 'coffee-shop', 'en', 'portfolio', 'faq.items.changes.a', 'Yes, I work iteratively and show intermediate results. Up to 3 rounds of revisions are included in the price. Additional changes are billed separately at $30/hour.'),
  ('cof-en-prt-225', 'coffee-shop', 'en', 'portfolio', 'faq.items.hosting.q', 'Where will the site be hosted?'),
  ('cof-en-prt-226', 'coffee-shop', 'en', 'portfolio', 'faq.items.hosting.a', 'I recommend the Vercel platform for Next.js projects. I can set it up on your hosting server or provide alternatives. The hosting fee IS ALREADY included in the $30 monthly maintenance package.'),
  ('cof-en-prt-227', 'coffee-shop', 'en', 'portfolio', 'faq.items.seo.q', 'Is SEO included in the development?'),
  ('cof-en-prt-228', 'coffee-shop', 'en', 'portfolio', 'faq.items.seo.a', 'Basic technical SEO optimization is included: correct structure, meta-tags, loading speed, mobile-friendliness. Promotion and content optimization are a separate service starting at $1000.'),
  ('cof-en-prt-229', 'coffee-shop', 'en', 'portfolio', 'faq.items.mobile.q', 'Will the site be mobile-friendly?'),
  ('cof-en-prt-230', 'coffee-shop', 'en', 'portfolio', 'faq.items.mobile.a', 'All my sites are developed with a mobile-first approach. I test on all popular devices and browsers. Over 60% of coffee shop visitors come from mobile devices.'),
  ('cof-en-prt-231', 'coffee-shop', 'en', 'portfolio', 'faq.items.payment.q', 'What are the payment terms?'),
  ('cof-en-prt-232', 'coffee-shop', 'en', 'portfolio', 'faq.items.payment.a', 'I work in three stages: 40% prepayment before starting, 30% after design approval, and 30% after launch. We accept payments via an official Payoneer invoice.'),
  ('cof-en-prt-233', 'coffee-shop', 'en', 'portfolio', 'faq.items.updates.q', 'How can I update the site myself?'),
  ('cof-en-prt-234', 'coffee-shop', 'en', 'portfolio', 'faq.items.updates.a', 'I set up a user-friendly and simple CMS (Sanity) with instructions. I train you or your team on how to use the system.'),
  ('cof-en-prt-235', 'coffee-shop', 'en', 'portfolio', 'faq.items.analytics.q', 'Do you set up analytics?'),
  ('cof-en-prt-236', 'coffee-shop', 'en', 'portfolio', 'faq.items.analytics.a', 'Yes, I set up the basic version of Google Analytics and other analytics systems for free. I can also set up advanced analytics and dashboards for an additional fee.'),
  ('cof-en-prt-237', 'coffee-shop', 'en', 'portfolio', 'faq.items.ecommerce.q', 'Can you add online ordering?'),
  ('cof-en-prt-238', 'coffee-shop', 'en', 'portfolio', 'faq.items.ecommerce.a', 'Of course! I integrate popular payment systems (Stripe, LiqPay, WayForPay), delivery systems, and order management. The integration cost starts at $500.'),
  ('cof-en-prt-239', 'coffee-shop', 'en', 'portfolio', 'faq.items.multilingual.q', 'Can the site be made in multiple languages?'),
  ('cof-en-prt-240', 'coffee-shop', 'en', 'portfolio', 'faq.items.multilingual.a', 'Yes, I use next-international for multilingual support. Each additional language adds $100 to the cost (translation not included).'),
  ('cof-en-prt-241', 'coffee-shop', 'en', 'portfolio', 'faq.items.branding.q', 'Do you help with branding?'),
  ('cof-en-prt-242', 'coffee-shop', 'en', 'portfolio', 'faq.items.branding.a', 'No, I do not handle brand design.'),
  ('cof-en-prt-243', 'coffee-shop', 'en', 'portfolio', 'faq.items.timeline_after.q', 'What happens after the launch?'),
  ('cof-en-prt-244', 'coffee-shop', 'en', 'portfolio', 'faq.items.timeline_after.a', 'You receive all source files, documentation, and access credentials. I monitor the site''s performance for the first 2 weeks.'),
  ('cof-en-prt-245', 'coffee-shop', 'en', 'portfolio', 'faq.items.portfolio.q', 'Can I see more of your work?'),
  ('cof-en-prt-246', 'coffee-shop', 'en', 'portfolio', 'faq.items.portfolio.a', 'Of course! I have over 10+ completed templates.'),
  ('cof-en-prt-247', 'coffee-shop', 'en', 'portfolio', 'faq.items.contract.q', 'Do you work with a contract?'),
  ('cof-en-prt-248', 'coffee-shop', 'en', 'portfolio', 'faq.items.contract.a', 'Absolutely! I only work under a contract with clear terms, deadlines, and responsibilities for both parties.'),
  ('cof-en-prt-249', 'coffee-shop', 'en', 'portfolio', 'faq.items.collaboration.q', 'Do you work with other developers?'),
  ('cof-en-prt-250', 'coffee-shop', 'en', 'portfolio', 'faq.items.collaboration.a', 'No, I work alone.'),
  ('cof-en-prt-251', 'coffee-shop', 'en', 'portfolio', 'faq.items.start.q', 'How do we get started?'),
  ('cof-en-prt-252', 'coffee-shop', 'en', 'portfolio', 'faq.items.start.a', 'Leave a request on the site or write to me directly. We will communicate, discuss the project, and prepare a proposal. After approval, we sign the contract and begin work.'),
  ('cof-en-prt-253', 'coffee-shop', 'en', 'portfolio', 'faq.cta.text', 'Didn''t find the answer to your question?'),
  ('cof-en-prt-254', 'coffee-shop', 'en', 'portfolio', 'faq.cta.button', 'Ask a question');

-- ==================== LEGAL ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-260', 'coffee-shop', 'en', 'portfolio', 'legal.tos.title', 'Terms of Use'),
  ('cof-en-prt-261', 'coffee-shop', 'en', 'portfolio', 'legal.tos.last_updated', 'Last updated: October 28, 2025'),
  ('cof-en-prt-262', 'coffee-shop', 'en', 'portfolio', 'legal.privacy.title', 'Privacy Policy'),
  ('cof-en-prt-263', 'coffee-shop', 'en', 'portfolio', 'legal.privacy.last_updated', 'Last updated: October 28, 2025');

-- ==================== ERROR 404 ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('cof-en-prt-270', 'coffee-shop', 'en', 'portfolio', 'error.title', 'Error 404'),
  ('cof-en-prt-271', 'coffee-shop', 'en', 'portfolio', 'error.subtitle', 'Page not found!'),
  ('cof-en-prt-272', 'coffee-shop', 'en', 'portfolio', 'error.button', 'Back to Home');
