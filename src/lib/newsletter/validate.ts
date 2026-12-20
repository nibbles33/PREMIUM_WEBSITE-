import { NEWSLETTER_CONSENT_TEXT } from "./consent";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REQUEST_ID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export type NewsletterSignup = {
  firstName: string | null;
  email: string;
  requestId: string;
  consentText: string;
  pageUrl: string;
};

export function isNewsletterHoneypotTriggered(value: unknown): boolean {
  return typeof value === "string" && value.trim().length > 0;
}

export function validateNewsletterPayload(body: unknown):
  | { ok: true; data: NewsletterSignup }
  | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Invalid request body." };
  }

  const raw = body as Record<string, unknown>;
  const email =
    typeof raw.email === "string" ? raw.email.trim().toLowerCase() : "";
  const firstNameRaw =
    typeof raw.first_name === "string" ? raw.first_name.trim() : "";
  const requestId =
    typeof raw.request_id === "string" ? raw.request_id.trim() : "";
  const consent = raw.consent === true;
  const consentText =
    typeof raw.consent_text === "string" ? raw.consent_text.trim() : "";
  const pageUrl = typeof raw.page_url === "string" ? raw.page_url.trim() : "";

  if (!email || !EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (firstNameRaw.length > 80) {
    return { ok: false, error: "Enter a shorter first name." };
  }
  if (!REQUEST_ID_RE.test(requestId)) {
    return { ok: false, error: "Invalid request." };
  }
  if (!consent || consentText !== NEWSLETTER_CONSENT_TEXT) {
    return { ok: false, error: "Confirm that you want the newsletter." };
  }
  if (!pageUrl || pageUrl.length > 500) {
    return { ok: false, error: "Invalid request." };
  }

  return {
    ok: true,
    data: {
      firstName: firstNameRaw || null,
      email,
      requestId,
      consentText: NEWSLETTER_CONSENT_TEXT,
      pageUrl,
    },
  };
}
