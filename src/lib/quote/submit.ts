import type { QuoteAnswers, QuoteCategory } from "./types";

export const QUOTE_HELP_PHONE_DISPLAY = "226-782-6000";
export const QUOTE_HELP_PHONE_HREF = "tel:+12267826000";
export const QUOTE_SUBMIT_TIMEOUT_MS = 20_000;

export type QuoteSubmitPayload = {
  category: QuoteCategory | "review";
  answers: QuoteAnswers;
  honeypot: string;
  requestId: string;
  entry?: "fast-lane";
};

export type QuoteSubmitResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

export type QuoteFailureKind =
  | "timeout"
  | "network"
  | "server"
  | "rate"
  | "invalid";

export function quoteFailureMessage(kind: QuoteFailureKind): string {
  if (kind === "rate") {
    return `Too many requests right now. Please wait a few minutes and try again, or call ${QUOTE_HELP_PHONE_DISPLAY}.`;
  }
  if (kind === "invalid") {
    return `Please check your answers and try again, or call ${QUOTE_HELP_PHONE_DISPLAY}.`;
  }
  return `We couldn't send your request. Please try again, or call ${QUOTE_HELP_PHONE_DISPLAY}.`;
}

/** One id per attempt. A retry reuses it. A changed answer starts a new attempt. */
export function createSubmissionAttempt(
  newId: () => string = () => crypto.randomUUID(),
) {
  let inFlight = false;
  let requestId: string | null = null;

  return {
    get inFlight() {
      return inFlight;
    },
    begin(): string | null {
      if (inFlight) return null;
      inFlight = true;
      if (!requestId) requestId = newId();
      return requestId;
    },
    end(success: boolean) {
      inFlight = false;
      if (success) requestId = null;
    },
    noteEdit() {
      if (!inFlight) requestId = null;
    },
  };
}

export function submissionKeepsAnswers(result: QuoteSubmitResult): boolean {
  return !result.ok;
}

function safeFieldErrors(
  value: unknown,
): Record<string, string> | undefined {
  if (!value || typeof value !== "object") return undefined;
  const out: Record<string, string> = {};
  for (const [key, message] of Object.entries(value)) {
    if (typeof message !== "string") continue;
    const text = message.trim();
    if (!text || text.length > 160) continue;
    out[key] = text;
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

/**
 * POST one quote attempt. Confirmation is only for `{ ok: true }`.
 * Server error text is not shown — it can include internals.
 */
export async function postQuoteSubmission(
  payload: QuoteSubmitPayload,
  options?: {
    fetchImpl?: typeof fetch;
    timeoutMs?: number;
  },
): Promise<QuoteSubmitResult> {
  const fetchImpl = options?.fetchImpl ?? fetch;
  const timeoutMs = options?.timeoutMs ?? QUOTE_SUBMIT_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const res = await fetchImpl("/api/quote-submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        category: payload.category,
        answers: payload.answers,
        name: payload.answers.name,
        phone: payload.answers.phone,
        email: payload.answers.email,
        preferredContactMethod: payload.answers.preferredContactMethod,
        website: payload.honeypot,
        requestId: payload.requestId,
        ...(payload.entry ? { entry: payload.entry } : {}),
      }),
    });

    let data: {
      ok?: boolean;
      fieldErrors?: unknown;
    } = {};
    try {
      data = (await res.json()) as typeof data;
    } catch {
      if (res.status === 429) return { ok: false, error: quoteFailureMessage("rate") };
      return { ok: false, error: quoteFailureMessage("server") };
    }

    if (res.ok && data.ok === true) return { ok: true };

    if (res.status === 429) {
      return { ok: false, error: quoteFailureMessage("rate") };
    }
    if (res.status === 400) {
      return {
        ok: false,
        error: quoteFailureMessage("invalid"),
        fieldErrors: safeFieldErrors(data.fieldErrors),
      };
    }
    return { ok: false, error: quoteFailureMessage("server") };
  } catch (err) {
    const aborted =
      (err instanceof DOMException && err.name === "AbortError") ||
      (err instanceof Error && err.name === "AbortError");
    return {
      ok: false,
      error: quoteFailureMessage(aborted ? "timeout" : "network"),
    };
  } finally {
    clearTimeout(timer);
  }
}
