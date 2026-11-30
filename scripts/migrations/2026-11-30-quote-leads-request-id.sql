-- Quote lead request id
--
-- Run this once, yourself, against the database you mean to change.
-- Nothing in the application, ensureQuoteSchema, or a deploy applies it.
-- Existing rows keep request_id NULL. PostgreSQL unique indexes allow
-- many NULLs, so leads without a request id stay independent.
--
-- Apply:
--   psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f scripts/migrations/2026-11-30-quote-leads-request-id.sql
-- or:
--   npx tsx scripts/quote-request-id-migration.ts --apply
--
-- The runner refuses a URL that names the production Neon project
-- old-forest-05095473 (premium-leads-db).

BEGIN;

ALTER TABLE quote_leads
  ADD COLUMN request_id TEXT;

CREATE UNIQUE INDEX quote_leads_request_id_uidx
  ON quote_leads (request_id);

COMMIT;

-- Rollback (run as its own script, not together with the statements above):
--
-- BEGIN;
--
-- DROP INDEX IF EXISTS quote_leads_request_id_uidx;
--
-- ALTER TABLE quote_leads
--   DROP COLUMN IF EXISTS request_id;
--
-- COMMIT;
