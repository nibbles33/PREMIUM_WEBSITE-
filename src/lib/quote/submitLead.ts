import type { RateLimitResult, SaveLeadResult } from "./saveLead";
import type { NormalizedLead } from "./validate";

export type QuoteLeadStore = {
  findByRequestId: (requestId: string) => Promise<SaveLeadResult | null>;
  save: (
    data: NormalizedLead & { requestId: string | null },
  ) => Promise<SaveLeadResult>;
  markEmailSent: (id: string) => Promise<void>;
  rateLimit: (ip: string) => Promise<RateLimitResult>;
};

export type QuoteLeadDelivery = {
  notify: (lead: NormalizedLead, leadId: string) => Promise<boolean>;
  pushCrm: (lead: NormalizedLead, leadId: string) => Promise<void>;
};

export type QuoteSubmissionResponse = {
  status: number;
  body:
    | { ok: true; id: string; notified: boolean }
    | { ok: false; error: string };
};

async function saveLeadRecord(
  store: QuoteLeadStore,
  lead: NormalizedLead,
  requestId: string | null,
): Promise<SaveLeadResult> {
  try {
    return await store.save({ ...lead, requestId });
  } catch (err) {
    if (lead.email !== null || !isNotNullViolation(err)) throw err;
    warnEmailNotNullable();
    return await store.save({ ...lead, email: "", requestId });
  }
}

function savedResponse(saved: SaveLeadResult): QuoteSubmissionResponse {
  return {
    status: 200,
    body: { ok: true, id: saved.id, notified: saved.emailSent },
  };
}

/** Postgres undefined_column. Neon puts the SQLSTATE on `error.code`. */
function isUndefinedColumn(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  const code = (err as { code?: unknown }).code;
  return code === "42703";
}

function warnMissingRequestIdColumn() {
  console.warn(
    "[quote-submit] request_id column is missing (42703). Saving this lead with the legacy insert.",
  );
}

/** Postgres not_null_violation. */
function isNotNullViolation(err: unknown): boolean {
  if (!err || typeof err !== "object") return false;
  return (err as { code?: unknown }).code === "23502";
}

function warnEmailNotNullable() {
  console.warn(
    "[quote-submit] quote_leads.email is still NOT NULL (23502). Saving this lead with a blank email.",
  );
}

/**
 * Saves one quote. A repeated request id returns the original lead and does
 * not notify or push to the CRM again. A missing request id is a new lead.
 * If request_id is not on the table yet, the legacy insert still saves,
 * emails, and pushes this lead once. A phone-only Fast Lane lead is inserted
 * with a null email; if that column is still NOT NULL, one retry stores "".
 */
export async function completeQuoteSubmission(
  input: { lead: NormalizedLead; requestId: string | null; ip: string },
  store: QuoteLeadStore,
  delivery: QuoteLeadDelivery,
): Promise<QuoteSubmissionResponse> {
  let requestId = input.requestId;
  if (requestId) {
    try {
      const existing = await store.findByRequestId(requestId);
      if (existing) return savedResponse(existing);
    } catch (err) {
      if (!isUndefinedColumn(err)) throw err;
      warnMissingRequestIdColumn();
      requestId = null;
    }
  }

  let rate: Awaited<ReturnType<QuoteLeadStore["rateLimit"]>>;
  try {
    rate = await store.rateLimit(input.ip);
  } catch (err) {
    console.error("[quote-submit] Rate-limit check failed", err);
    return {
      status: 503,
      body: {
        ok: false,
        error:
          "Quote submissions are temporarily unavailable. Please call 226-782-6000.",
      },
    };
  }
  if (!rate.allowed) {
    return {
      status: 429,
      body: {
        ok: false,
        error: `Too many submissions from this connection. Please try again in about ${rate.retryAfterMinutes} minutes, or call 226-782-6000.`,
      },
    };
  }

  let saved: SaveLeadResult;
  try {
    saved = await saveLeadRecord(store, input.lead, requestId);
  } catch (err) {
    if (!requestId || !isUndefinedColumn(err)) throw err;
    warnMissingRequestIdColumn();
    saved = await saveLeadRecord(store, input.lead, null);
  }
  if (saved.duplicate) return savedResponse(saved);

  let notified = false;
  try {
    notified = await delivery.notify(input.lead, saved.id);
    if (notified) {
      try {
        await store.markEmailSent(saved.id);
      } catch (err) {
        console.error(
          "[quote-submit] Lead saved and emailed, but emailSent flag update failed",
          { leadId: saved.id, err },
        );
      }
    } else {
      console.error(
        "[quote-submit] Lead saved but broker email notification did not send",
        { leadId: saved.id, notified: false },
      );
    }
  } catch (err) {
    console.error(
      "[quote-submit] Notification threw unexpectedly — lead is saved",
      { leadId: saved.id, err },
    );
  }

  try {
    await delivery.pushCrm(input.lead, saved.id);
  } catch (err) {
    console.error("[quote-submit] CRM push failed (non-blocking)", err);
  }

  return { status: 200, body: { ok: true, id: saved.id, notified } };
}
