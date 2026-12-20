import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { randomUUID } from "crypto";
import type { NewsletterSignup } from "./validate";

let schemaReady: Promise<void> | null = null;

function getSql(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set.");
  }
  return neon(url);
}

export async function ensureNewsletterSchema(): Promise<void> {
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS newsletter_signups (
          id TEXT PRIMARY KEY,
          request_id TEXT NOT NULL UNIQUE,
          email TEXT NOT NULL,
          first_name TEXT,
          consent_text TEXT NOT NULL,
          consented_at TIMESTAMPTZ NOT NULL,
          page_url TEXT NOT NULL,
          crm_saved BOOLEAN NOT NULL DEFAULT FALSE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS newsletter_rate_limits (
          id BIGSERIAL PRIMARY KEY,
          ip TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS newsletter_rate_limits_ip_created_idx
        ON newsletter_rate_limits (ip, created_at DESC)
      `;
    })().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  await schemaReady;
}

export type SavedNewsletterSignup = {
  id: string;
  requestId: string;
  consentedAt: string;
  duplicate: boolean;
  crmSaved: boolean;
};

export async function findNewsletterSignupByRequestId(
  requestId: string,
): Promise<SavedNewsletterSignup | null> {
  await ensureNewsletterSchema();
  const sql = getSql();
  const rows = await sql`
    SELECT id, request_id, consented_at, crm_saved
    FROM newsletter_signups
    WHERE request_id = ${requestId}
    LIMIT 1
  `;
  const row = rows[0];
  if (!row) return null;
  return {
    id: String(row.id),
    requestId: String(row.request_id),
    consentedAt: new Date(String(row.consented_at)).toISOString(),
    duplicate: true,
    crmSaved: Boolean(row.crm_saved),
  };
}

export async function saveNewsletterSignup(
  data: NewsletterSignup,
  consentedAt: string,
): Promise<SavedNewsletterSignup> {
  await ensureNewsletterSchema();
  const existing = await findNewsletterSignupByRequestId(data.requestId);
  if (existing) return existing;

  const sql = getSql();
  const id = randomUUID();
  const inserted = await sql`
    INSERT INTO newsletter_signups (
      id, request_id, email, first_name, consent_text, consented_at, page_url, crm_saved
    )
    VALUES (
      ${id},
      ${data.requestId},
      ${data.email},
      ${data.firstName},
      ${data.consentText},
      ${consentedAt}::timestamptz,
      ${data.pageUrl},
      FALSE
    )
    ON CONFLICT (request_id) DO NOTHING
    RETURNING id, request_id, consented_at, crm_saved
  `;
  const row = inserted[0];
  if (row) {
    return {
      id: String(row.id),
      requestId: String(row.request_id),
      consentedAt: new Date(String(row.consented_at)).toISOString(),
      duplicate: false,
      crmSaved: Boolean(row.crm_saved),
    };
  }

  const raced = await findNewsletterSignupByRequestId(data.requestId);
  if (!raced) {
    throw new Error("Newsletter signup insert conflicted without an existing request_id.");
  }
  return raced;
}

export async function markNewsletterCrmSaved(id: string): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE newsletter_signups SET crm_saved = TRUE WHERE id = ${id}
  `;
}

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export type RateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterMinutes: number };

export async function checkAndRecordNewsletterRateLimit(
  ip: string,
): Promise<RateLimitResult> {
  await ensureNewsletterSchema();
  const sql = getSql();
  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();

  const recent = await sql`
    SELECT COUNT(*)::int AS count
    FROM newsletter_rate_limits
    WHERE ip = ${ip}
      AND created_at >= ${windowStart}::timestamptz
  `;
  const count = Number(recent[0]?.count ?? 0);
  if (count >= RATE_LIMIT_MAX) {
    return { allowed: false, retryAfterMinutes: 10 };
  }

  await sql`INSERT INTO newsletter_rate_limits (ip) VALUES (${ip})`;
  return { allowed: true };
}
