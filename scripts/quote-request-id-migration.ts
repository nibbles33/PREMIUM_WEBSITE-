/**
 * Apply or roll back the quote_leads request_id migration.
 * This does not run on deploy or from the application.
 *
 *   DATABASE_URL=postgresql://... npx tsx scripts/quote-request-id-migration.ts --apply
 *   DATABASE_URL=postgresql://... npx tsx scripts/quote-request-id-migration.ts --rollback
 *
 * Refuses the production Neon project (old-forest-05095473 / premium-leads-db).
 */
import { execFileSync } from "node:child_process";
import path from "node:path";

const PRODUCTION_PROJECT = "old-forest-05095473";

export function assertMigrationTarget(url: string): void {
  if (url.includes(PRODUCTION_PROJECT)) {
    throw new Error(
      `Refusing to change the production Neon project ${PRODUCTION_PROJECT} (premium-leads-db).`,
    );
  }
}

function databaseUrl(): string {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    throw new Error("DATABASE_URL is required. This script does not choose a database for you.");
  }
  assertMigrationTarget(url);
  return url;
}

function targetLabel(url: string): string {
  const parsed = new URL(url);
  return `${parsed.hostname}${parsed.pathname}`;
}

function run(): void {
const mode = process.argv[2];
if (mode !== "--apply" && mode !== "--rollback") {
  throw new Error("Pass --apply or --rollback. Nothing runs without that flag.");
}

const url = databaseUrl();
const file =
  mode === "--apply"
    ? "scripts/migrations/2026-11-30-quote-leads-request-id.sql"
    : "scripts/migrations/2026-11-30-quote-leads-request-id.rollback.sql";

console.log(`${mode} on ${targetLabel(url)}`);
console.log(`SQL file: ${file}`);

execFileSync(
  "psql",
  [url, "-v", "ON_ERROR_STOP=1", "-f", path.resolve(file)],
  { stdio: "inherit" },
);

console.log(mode === "--apply" ? "Migration applied." : "Rollback applied.");
}

const entry = process.argv[1]?.replace(/\\/g, "/") ?? "";
if (entry.endsWith("quote-request-id-migration.ts")) {
  run();
}
