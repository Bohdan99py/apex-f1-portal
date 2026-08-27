-- Register niche-kitchen-remodeling in settings.modules.
-- Apply to settings.db (library + each consumer).
-- enabled defaults to 0 in library; consumers turn it on with their own sql-local override.
INSERT OR REPLACE INTO modules (id, name, db_filename, enabled, sort_order, description)
VALUES (
  'mod-kit',
  'kitchen-remodeling',
  'modules/niche-kitchen-remodeling.db',
  0,
  520,
  'Kitchen remodeling / renovation niche'
);
