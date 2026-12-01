import { neon, type NeonQueryFunction } from "@neondatabase/serverless";
import { randomUUID } from "crypto";
import type { NormalizedLead } from "./validate";

let schemaReady: Promise<void> | null = null;

function getSql(): NeonQueryFunction<false, false> {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Provision Vercel Postgres (or Neon) and add DATABASE_URL to the environment.",
    );
  }
  return neon(url);
}

export async function ensureQuoteSchema(): Promise<void> {
  // request_id is intentionally absent. Add it only with
  // scripts/migrations/2026-11-30-quote-leads-request-id.sql.
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS quote_leads (
          id TEXT PRIMARY KEY,
          category TEXT NOT NULL,
          answers JSONB NOT NULL DEFAULT '{}'::jsonb,
          name TEXT NOT NULL,
          phone TEXT NOT NULL,
          email TEXT NOT NULL,
          preferred_contact_method TEXT NOT NULL,
          email_sent BOOLEAN NOT NULL DEFAULT FALSE,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS quote_rate_limits (
          id BIGSERIAL PRIMARY KEY,
          ip TEXT NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS quote_rate_limits_ip_created_idx
        ON quote_rate_limits (ip, created_at DESC)
      `;
    })().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  await schemaReady;
}

export type SaveLeadResult = {
  id: string;
  duplicate: boolean;
  emailSent: boolean;
};

export type SaveLeadInput = NormalizedLead & {
  requestId?: string | null;
};

function asEmailSent(value: unknown): boolean {
  return value === true;
}

/**
 * Isolated persistence entrypoint — safe to extend later (CRM push, etc.)
 * without touching the quote engine or UI.
 */
function entryFromAnswers(answers: unknown): string | null {
  let value = answers;
  if (typeof value === "string") {
    try {
      value = JSON.parse(value) as unknown;
    } catch {
      return null;
    }
  }
  if (!value || typeof value !== "object") return null;
  const entry = (value as { entry?: unknown }).entry;
  return typeof entry === "string" ? entry : null;
}

/** Lead row used to authorize a renewal upload. Does not create schema. */
export async function findQuoteLeadForUpload(requestId: string): Promise<{
  id: string;
  name: string;
  createdAt: number;
  entry: string | null;
} | null> {
  const sql = getSql();
  const rows = await sql`
    SELECT id, name, created_at, answers
    FROM quote_leads
    WHERE request_id = ${requestId}
    LIMIT 1
  `;
  const row = rows[0];
  if (!row) return null;
  const createdAt =
    row.created_at instanceof Date
      ? row.created_at.getTime()
      : Date.parse(String(row.created_at));
  return {
    id: String(row.id),
    name: String(row.name ?? ""),
    createdAt,
    entry: entryFromAnswers(row.answers),
  };
}

export async function findLeadByRequestId(
  requestId: string,
): Promise<SaveLeadResult | null> {
  const sql = getSql();
  const existing = await sql`
    SELECT id, email_sent
    FROM quote_leads
    WHERE request_id = ${requestId}
    LIMIT 1
  `;
  const row = existing[0];
  if (!row) return null;
  return {
    id: String(row.id),
    duplicate: true,
    emailSent: asEmailSent(row.email_sent),
  };
}

export async function saveLead(data: SaveLeadInput): Promise<SaveLeadResult> {
  await ensureQuoteSchema();
  const sql = getSql();
  const requestId = data.requestId?.trim() || null;

  if (!requestId) {
    const id = randomUUID();
    await sql`
      INSERT INTO quote_leads (
        id,
        category,
        answers,
        name,
        phone,
        email,
        preferred_contact_method,
        email_sent
      )
      VALUES (
        ${id},
        ${data.category},
        ${JSON.stringify(data.answers)},
        ${data.name},
        ${data.phone},
        ${data.email},
        ${data.preferredContactMethod},
        FALSE
      )
    `;
    return { id, duplicate: false, emailSent: false };
  }

  const id = randomUUID();
  const inserted = await sql`
    INSERT INTO quote_leads (
      id,
      category,
      answers,
      name,
      phone,
      email,
      preferred_contact_method,
      email_sent,
      request_id
    )
    VALUES (
      ${id},
      ${data.category},
      ${JSON.stringify(data.answers)},
      ${data.name},
      ${data.phone},
      ${data.email},
      ${data.preferredContactMethod},
      FALSE,
      ${requestId}
    )
    ON CONFLICT (request_id) DO NOTHING
    RETURNING id
  `;

  if (inserted.length > 0) {
    return { id, duplicate: false, emailSent: false };
  }

  const existing = await findLeadByRequestId(requestId);
  if (!existing) {
    throw new Error("Quote lead insert conflicted without an existing request_id.");
  }
  return existing;
}

export async function markLeadEmailSent(id: string): Promise<void> {
  const sql = getSql();
  await sql`
    UPDATE quote_leads
    SET email_sent = TRUE
    WHERE id = ${id}
  `;
}

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

export type RateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterMinutes: number };

export async function checkAndRecordRateLimit(
  ip: string,
): Promise<RateLimitResult> {
  await ensureQuoteSchema();
  const sql = getSql();
  const windowStart = new Date(Date.now() - RATE_LIMIT_WINDOW_MS).toISOString();

  const recent = await sql`
    SELECT COUNT(*)::int AS count
    FROM quote_rate_limits
    WHERE ip = ${ip}
      AND created_at >= ${windowStart}::timestamptz
  `;
  const count = Number(recent[0]?.count ?? 0);
  if (count >= RATE_LIMIT_MAX) {
    return { allowed: false, retryAfterMinutes: 10 };
  }

  await sql`
    INSERT INTO quote_rate_limits (ip) VALUES (${ip})
  `;
  return { allowed: true };
}
