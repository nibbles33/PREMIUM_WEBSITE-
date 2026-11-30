-- Rollback for scripts/migrations/2026-11-30-quote-leads-request-id.sql
-- Run once, yourself. This drops the request id index and column.
--
--   npx tsx scripts/quote-request-id-migration.ts --rollback

BEGIN;

DROP INDEX IF EXISTS quote_leads_request_id_uidx;

ALTER TABLE quote_leads
  DROP COLUMN IF EXISTS request_id;

COMMIT;
