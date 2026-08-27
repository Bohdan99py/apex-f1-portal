-- ============================================================
-- 100-niche-saas-software.sql
-- Niche: SaaS / Software — specific translations
-- Target: modules/niche-saas-software.db
-- Language: EN only (Gemini adds RU and others)
-- ============================================================

CREATE TABLE IF NOT EXISTS translations (
  id TEXT PRIMARY KEY, module TEXT NOT NULL, language TEXT NOT NULL,
  namespace TEXT NOT NULL, key TEXT NOT NULL, value TEXT NOT NULL,
  context TEXT DEFAULT NULL, max_length INTEGER DEFAULT NULL,
  UNIQUE(module, language, namespace, key)
);
CREATE TABLE IF NOT EXISTS media_metadata (
  id TEXT PRIMARY KEY, module TEXT NOT NULL, language TEXT NOT NULL,
  media_type TEXT NOT NULL, media_key TEXT NOT NULL,
  src TEXT DEFAULT '', alt TEXT DEFAULT '', title TEXT DEFAULT '',
  caption TEXT DEFAULT '', description TEXT DEFAULT '',
  width INTEGER DEFAULT NULL, height INTEGER DEFAULT NULL,
  mime_type TEXT DEFAULT '', extra_json TEXT DEFAULT '{}',
  UNIQUE(module, language, media_key)
);
CREATE TABLE IF NOT EXISTS seo_metadata (
  id TEXT PRIMARY KEY, module TEXT NOT NULL, language TEXT NOT NULL,
  page_key TEXT NOT NULL, title TEXT DEFAULT '', description TEXT DEFAULT '',
  og_title TEXT DEFAULT '', og_description TEXT DEFAULT '', og_image TEXT DEFAULT '',
  canonical_path TEXT DEFAULT '', structured_data_json TEXT DEFAULT '{}',
  UNIQUE(module, language, page_key)
);
CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY, module TEXT NOT NULL, slug TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en', name TEXT NOT NULL DEFAULT '',
  description TEXT DEFAULT '', category TEXT DEFAULT '',
  price REAL DEFAULT 0, currency TEXT DEFAULT 'USD',
  sort_order INTEGER DEFAULT 0, active INTEGER NOT NULL DEFAULT 1,
  extra_json TEXT DEFAULT '{}', UNIQUE(module, slug, language)
);
CREATE INDEX IF NOT EXISTS idx_tr_lookup ON translations(module, language, namespace);
CREATE INDEX IF NOT EXISTS idx_tr_key ON translations(key);
CREATE INDEX IF NOT EXISTS idx_media_lookup ON media_metadata(module, language, media_type);
CREATE INDEX IF NOT EXISTS idx_seo_lookup ON seo_metadata(module, language);
CREATE INDEX IF NOT EXISTS idx_products_lookup ON products(module, language, category);
CREATE INDEX IF NOT EXISTS idx_products_slug ON products(slug);

-- ==================== TRIAL & ONBOARDING ====================
INSERT OR REPLACE INTO translations (id, module, language, namespace, key, value) VALUES
  ('saas-en-001', 'saas-software', 'en', 'saas', 'trial.badge', 'Free Trial'),
  ('saas-en-002', 'saas-software', 'en', 'saas', 'trial.days_left', '{n} days left in your trial'),
  ('saas-en-003', 'saas-software', 'en', 'saas', 'trial.expired', 'Your trial has expired'),
  ('saas-en-004', 'saas-software', 'en', 'saas', 'trial.upgrade_now', 'Upgrade Now'),
  ('saas-en-005', 'saas-software', 'en', 'saas', 'trial.start_free', 'Start Free Trial'),
  ('saas-en-006', 'saas-software', 'en', 'saas', 'trial.no_credit_card', 'No credit card required'),
  ('saas-en-007', 'saas-software', 'en', 'saas', 'trial.cancel_anytime', 'Cancel anytime'),
  ('saas-en-008', 'saas-software', 'en', 'saas', 'onboarding.welcome', 'Welcome to {app_name}!'),
  ('saas-en-009', 'saas-software', 'en', 'saas', 'onboarding.get_started', 'Get Started'),
  ('saas-en-010', 'saas-software', 'en', 'saas', 'onboarding.step_of', 'Step {current} of {total}'),
  ('saas-en-011', 'saas-software', 'en', 'saas', 'onboarding.complete_setup', 'Complete Setup'),
  ('saas-en-012', 'saas-software', 'en', 'saas', 'onboarding.skip', 'Skip for now'),
  ('saas-en-013', 'saas-software', 'en', 'saas', 'onboarding.setup_complete', 'Setup complete!'),

-- ==================== BILLING & SUBSCRIPTION ====================
  ('saas-en-020', 'saas-software', 'en', 'saas', 'billing.title', 'Billing & Subscription'),
  ('saas-en-021', 'saas-software', 'en', 'saas', 'billing.current_plan', 'Current Plan'),
  ('saas-en-022', 'saas-software', 'en', 'saas', 'billing.upgrade_plan', 'Upgrade Plan'),
  ('saas-en-023', 'saas-software', 'en', 'saas', 'billing.downgrade_plan', 'Downgrade Plan'),
  ('saas-en-024', 'saas-software', 'en', 'saas', 'billing.cancel_subscription', 'Cancel Subscription'),
  ('saas-en-025', 'saas-software', 'en', 'saas', 'billing.reactivate', 'Reactivate Subscription'),
  ('saas-en-026', 'saas-software', 'en', 'saas', 'billing.next_billing_date', 'Next billing date'),
  ('saas-en-027', 'saas-software', 'en', 'saas', 'billing.billing_cycle.monthly', 'Monthly'),
  ('saas-en-028', 'saas-software', 'en', 'saas', 'billing.billing_cycle.annual', 'Annual'),
  ('saas-en-029', 'saas-software', 'en', 'saas', 'billing.billing_cycle.save_percent', 'Save {percent}%'),
  ('saas-en-030', 'saas-software', 'en', 'saas', 'billing.payment_method', 'Payment Method'),
  ('saas-en-031', 'saas-software', 'en', 'saas', 'billing.add_payment_method', 'Add Payment Method'),
  ('saas-en-032', 'saas-software', 'en', 'saas', 'billing.update_payment', 'Update Payment Method'),
  ('saas-en-033', 'saas-software', 'en', 'saas', 'billing.invoice_history', 'Invoice History'),
  ('saas-en-034', 'saas-software', 'en', 'saas', 'billing.download_invoice', 'Download Invoice'),
  ('saas-en-035', 'saas-software', 'en', 'saas', 'billing.seats', 'Seats'),
  ('saas-en-036', 'saas-software', 'en', 'saas', 'billing.seats_used', '{used} of {total} seats used'),
  ('saas-en-037', 'saas-software', 'en', 'saas', 'billing.add_seats', 'Add Seats'),

-- ==================== PLANS ====================
  ('saas-en-040', 'saas-software', 'en', 'saas', 'plan.free', 'Free'),
  ('saas-en-041', 'saas-software', 'en', 'saas', 'plan.starter', 'Starter'),
  ('saas-en-042', 'saas-software', 'en', 'saas', 'plan.pro', 'Pro'),
  ('saas-en-043', 'saas-software', 'en', 'saas', 'plan.business', 'Business'),
  ('saas-en-044', 'saas-software', 'en', 'saas', 'plan.enterprise', 'Enterprise'),
  ('saas-en-045', 'saas-software', 'en', 'saas', 'plan.most_popular', 'Most Popular'),
  ('saas-en-046', 'saas-software', 'en', 'saas', 'plan.recommended', 'Recommended'),
  ('saas-en-047', 'saas-software', 'en', 'saas', 'plan.per_month', '/ month'),
  ('saas-en-048', 'saas-software', 'en', 'saas', 'plan.per_year', '/ year'),
  ('saas-en-049', 'saas-software', 'en', 'saas', 'plan.per_user', '/ user'),
  ('saas-en-050', 'saas-software', 'en', 'saas', 'plan.contact_sales', 'Contact Sales'),
  ('saas-en-051', 'saas-software', 'en', 'saas', 'plan.custom_pricing', 'Custom Pricing'),
  ('saas-en-052', 'saas-software', 'en', 'saas', 'plan.includes', 'Everything in {plan}, plus:'),
  ('saas-en-053', 'saas-software', 'en', 'saas', 'plan.unlimited', 'Unlimited'),

-- ==================== API & DEVELOPER ====================
  ('saas-en-060', 'saas-software', 'en', 'saas', 'api.title', 'API'),
  ('saas-en-061', 'saas-software', 'en', 'saas', 'api.keys', 'API Keys'),
  ('saas-en-062', 'saas-software', 'en', 'saas', 'api.create_key', 'Create API Key'),
  ('saas-en-063', 'saas-software', 'en', 'saas', 'api.revoke_key', 'Revoke Key'),
  ('saas-en-064', 'saas-software', 'en', 'saas', 'api.key_name', 'Key Name'),
  ('saas-en-065', 'saas-software', 'en', 'saas', 'api.key_created', 'API key created. Copy it now — it won''t be shown again.'),
  ('saas-en-066', 'saas-software', 'en', 'saas', 'api.last_used', 'Last used'),
  ('saas-en-067', 'saas-software', 'en', 'saas', 'api.never_used', 'Never used'),
  ('saas-en-068', 'saas-software', 'en', 'saas', 'api.rate_limit', 'Rate Limit'),
  ('saas-en-069', 'saas-software', 'en', 'saas', 'api.docs', 'API Documentation'),

-- ==================== WEBHOOKS ====================
  ('saas-en-070', 'saas-software', 'en', 'saas', 'webhooks.title', 'Webhooks'),
  ('saas-en-071', 'saas-software', 'en', 'saas', 'webhooks.add', 'Add Webhook'),
  ('saas-en-072', 'saas-software', 'en', 'saas', 'webhooks.endpoint_url', 'Endpoint URL'),
  ('saas-en-073', 'saas-software', 'en', 'saas', 'webhooks.events', 'Events to Send'),
  ('saas-en-074', 'saas-software', 'en', 'saas', 'webhooks.secret', 'Signing Secret'),
  ('saas-en-075', 'saas-software', 'en', 'saas', 'webhooks.test', 'Send Test Event'),
  ('saas-en-076', 'saas-software', 'en', 'saas', 'webhooks.delivery_log', 'Delivery Log'),
  ('saas-en-077', 'saas-software', 'en', 'saas', 'webhooks.status.active', 'Active'),
  ('saas-en-078', 'saas-software', 'en', 'saas', 'webhooks.status.failed', 'Failed'),

-- ==================== TEAM & MEMBERS ====================
  ('saas-en-080', 'saas-software', 'en', 'saas', 'team.title', 'Team'),
  ('saas-en-081', 'saas-software', 'en', 'saas', 'team.members', 'Members'),
  ('saas-en-082', 'saas-software', 'en', 'saas', 'team.invite_member', 'Invite Member'),
  ('saas-en-083', 'saas-software', 'en', 'saas', 'team.invite_sent', 'Invitation sent to {email}'),
  ('saas-en-084', 'saas-software', 'en', 'saas', 'team.remove_member', 'Remove Member'),
  ('saas-en-085', 'saas-software', 'en', 'saas', 'team.role.owner', 'Owner'),
  ('saas-en-086', 'saas-software', 'en', 'saas', 'team.role.admin', 'Admin'),
  ('saas-en-087', 'saas-software', 'en', 'saas', 'team.role.member', 'Member'),
  ('saas-en-088', 'saas-software', 'en', 'saas', 'team.role.viewer', 'Viewer'),
  ('saas-en-089', 'saas-software', 'en', 'saas', 'team.change_role', 'Change Role'),
  ('saas-en-090', 'saas-software', 'en', 'saas', 'team.pending_invite', 'Pending'),
  ('saas-en-091', 'saas-software', 'en', 'saas', 'team.resend_invite', 'Resend Invite'),

-- ==================== DASHBOARD & USAGE ====================
  ('saas-en-092', 'saas-software', 'en', 'saas', 'dashboard.title', 'Dashboard'),
  ('saas-en-093', 'saas-software', 'en', 'saas', 'dashboard.overview', 'Overview'),
  ('saas-en-094', 'saas-software', 'en', 'saas', 'dashboard.usage', 'Usage'),
  ('saas-en-095', 'saas-software', 'en', 'saas', 'dashboard.usage_of', '{used} of {limit} {unit} used'),
  ('saas-en-096', 'saas-software', 'en', 'saas', 'dashboard.limit_reached', 'Limit reached. Upgrade to continue.'),
  ('saas-en-097', 'saas-software', 'en', 'saas', 'dashboard.analytics', 'Analytics'),
  ('saas-en-098', 'saas-software', 'en', 'saas', 'dashboard.activity', 'Recent Activity'),
  ('saas-en-099', 'saas-software', 'en', 'saas', 'dashboard.no_activity', 'No recent activity'),

-- ==================== INTEGRATIONS ====================
  ('saas-en-100', 'saas-software', 'en', 'saas', 'integrations.title', 'Integrations'),
  ('saas-en-101', 'saas-software', 'en', 'saas', 'integrations.connect', 'Connect'),
  ('saas-en-102', 'saas-software', 'en', 'saas', 'integrations.disconnect', 'Disconnect'),
  ('saas-en-103', 'saas-software', 'en', 'saas', 'integrations.connected', 'Connected'),
  ('saas-en-104', 'saas-software', 'en', 'saas', 'integrations.browse', 'Browse Integrations'),
  ('saas-en-105', 'saas-software', 'en', 'saas', 'integrations.coming_soon', 'Coming Soon'),

-- ==================== CHANGELOG & UPDATES ====================
  ('saas-en-106', 'saas-software', 'en', 'saas', 'changelog.title', 'Changelog'),
  ('saas-en-107', 'saas-software', 'en', 'saas', 'changelog.new', 'New'),
  ('saas-en-108', 'saas-software', 'en', 'saas', 'changelog.improved', 'Improved'),
  ('saas-en-109', 'saas-software', 'en', 'saas', 'changelog.fixed', 'Fixed'),
  ('saas-en-110', 'saas-software', 'en', 'saas', 'changelog.deprecated', 'Deprecated'),
  ('saas-en-111', 'saas-software', 'en', 'saas', 'roadmap.title', 'Roadmap'),
  ('saas-en-112', 'saas-software', 'en', 'saas', 'roadmap.vote', 'Vote'),
  ('saas-en-113', 'saas-software', 'en', 'saas', 'roadmap.request_feature', 'Request a Feature'),

-- ==================== SUPPORT & TIERS ====================
  ('saas-en-114', 'saas-software', 'en', 'saas', 'support.title', 'Support'),
  ('saas-en-115', 'saas-software', 'en', 'saas', 'support.tier.community', 'Community Support'),
  ('saas-en-116', 'saas-software', 'en', 'saas', 'support.tier.email', 'Email Support'),
  ('saas-en-117', 'saas-software', 'en', 'saas', 'support.tier.priority', 'Priority Support'),
  ('saas-en-118', 'saas-software', 'en', 'saas', 'support.tier.dedicated', 'Dedicated Account Manager'),
  ('saas-en-119', 'saas-software', 'en', 'saas', 'support.open_ticket', 'Open a Ticket'),
  ('saas-en-120', 'saas-software', 'en', 'saas', 'support.knowledge_base', 'Knowledge Base'),
  ('saas-en-121', 'saas-software', 'en', 'saas', 'support.response_time', 'Response time: {time}');
