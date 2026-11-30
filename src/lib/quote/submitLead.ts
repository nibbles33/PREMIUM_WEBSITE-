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

function savedResponse(saved: SaveLeadResult): QuoteSubmissionResponse {
  return {
    status: 200,
    body: { ok: true, id: saved.id, notified: saved.emailSent },
  };
}

/**
 * Saves one quote. A repeated request id returns the original lead and does
 * not notify or push to the CRM again. A missing request id is a new lead.
 */
export async function completeQuoteSubmission(
  input: { lead: NormalizedLead; requestId: string | null; ip: string },
  store: QuoteLeadStore,
  delivery: QuoteLeadDelivery,
): Promise<QuoteSubmissionResponse> {
  if (input.requestId) {
    const existing = await store.findByRequestId(input.requestId);
    if (existing) return savedResponse(existing);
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

  const saved = await store.save({
    ...input.lead,
    requestId: input.requestId,
  });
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
