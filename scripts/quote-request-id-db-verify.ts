/**
 * Applies the request_id migration to a disposable database, checks duplicate
 * handling, then rolls the column back.
 *
 * Never point this at production. The script refuses the production Neon
 * project and drops only the quote_leads table in the database you pass.
 *
 *   DATABASE_URL=postgresql://localhost/quote_idempotency_test \
 *     npx tsx scripts/quote-request-id-db-verify.ts
 *
 * Email and CRM are not called. A returned insert counts as one notification.
 */
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { assertMigrationTarget } from "./quote-request-id-migration";

const databaseUrl = process.env.DATABASE_URL?.trim();
if (!databaseUrl) throw new Error("DATABASE_URL is required.");
assertMigrationTarget(databaseUrl);
const url: string = databaseUrl;

function psql(sql: string): string {
  return execFileSync("psql", [url, "-v", "ON_ERROR_STOP=1", "-At", "-c", sql], {
    encoding: "utf8",
  }).trim();
}

function psqlFile(file: string): void {
  execFileSync("psql", [url, "-v", "ON_ERROR_STOP=1", "-f", path.resolve(file)], {
    stdio: "inherit",
  });
}

function esc(value: string): string {
  return value.replace(/'/g, "''");
}

psql("DROP TABLE IF EXISTS quote_leads CASCADE;");
psql(`
  CREATE TABLE quote_leads (
    id TEXT PRIMARY KEY,
    category TEXT NOT NULL,
    answers JSONB NOT NULL DEFAULT '{}'::jsonb,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    preferred_contact_method TEXT NOT NULL,
    email_sent BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
`);
psql(`
  INSERT INTO quote_leads (
    id, category, answers, name, phone, email, preferred_contact_method, email_sent
  ) VALUES (
    'legacy-row', 'auto', '{}'::jsonb, 'Legacy User', '519-555-0199',
    'legacy@example.com', 'phone', FALSE
  );
`);

psqlFile("scripts/migrations/2026-11-30-quote-leads-request-id.sql");
assert.equal(
  psql("SELECT request_id IS NULL FROM quote_leads WHERE id = 'legacy-row';"),
  "t",
  "existing row must keep a null request id",
);

let notifications = 0;
let crmPushes = 0;

function insertWithRequestId(requestId: string): boolean {
  const id = randomUUID();
  const inserted = psql(`
    INSERT INTO quote_leads (
      id, category, answers, name, phone, email,
      preferred_contact_method, email_sent, request_id
    ) VALUES (
      '${id}', 'auto', '{"name":"Test User"}'::jsonb,
      'Test User', '519-555-0100', 'test@example.com', 'phone', FALSE,
      '${esc(requestId)}'
    )
    ON CONFLICT (request_id) DO NOTHING
    RETURNING id;
  `);
  const insertedId = inserted
    .split("\n")
    .find((line) => /^[0-9a-f-]{36}$/i.test(line));
  if (!insertedId) return false;
  notifications += 1;
  crmPushes += 1;
  return true;
}

function insertWithoutRequestId(label: string): void {
  psql(`
    INSERT INTO quote_leads (
      id, category, answers, name, phone, email, preferred_contact_method, email_sent
    ) VALUES (
      '${esc(label)}', 'home', '{}'::jsonb, 'Test User', '519-555-0100',
      'test@example.com', 'email', FALSE
    );
  `);
  notifications += 1;
  crmPushes += 1;
}

const firstId = randomUUID();
assert.equal(insertWithRequestId(firstId), true);
assert.equal(insertWithRequestId(firstId), false);
assert.equal(
  psql(`SELECT COUNT(*) FROM quote_leads WHERE request_id = '${firstId}';`),
  "1",
);
assert.equal(notifications, 1);
assert.equal(crmPushes, 1);

const secondId = randomUUID();
assert.equal(insertWithRequestId(secondId), true);
assert.equal(
  psql(`SELECT COUNT(*) FROM quote_leads WHERE request_id IN ('${firstId}', '${secondId}');`),
  "2",
);
assert.equal(notifications, 2);

const beforeMissing = Number(psql("SELECT COUNT(*) FROM quote_leads;"));
insertWithoutRequestId("missing-a");
insertWithoutRequestId("missing-b");
assert.equal(Number(psql("SELECT COUNT(*) FROM quote_leads;")), beforeMissing + 2);
assert.equal(
  psql("SELECT COUNT(*) FROM quote_leads WHERE phone = '519-555-0100' AND request_id IS NULL;"),
  "2",
);
assert.equal(notifications, 4);
assert.equal(crmPushes, 4);

psqlFile("scripts/migrations/2026-11-30-quote-leads-request-id.rollback.sql");
const columnGone = psql(`
  SELECT COUNT(*) FROM information_schema.columns
  WHERE table_name = 'quote_leads' AND column_name = 'request_id';
`);
assert.equal(columnGone, "0");
psql("DROP TABLE IF EXISTS quote_leads CASCADE;");

console.log("✓ request_id migration, duplicate handling, and rollback on the disposable database");
console.log("✓ email and CRM were counted locally and were not called");
