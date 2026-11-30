import { FAST_LANE_ENTRY, isFastLaneSubmission } from "./fastLane";
import type { LeadCategory, LeadPayload } from "./types";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ValidationResult =
  | { ok: true; data: NormalizedLead }
  | { ok: false; error: string; fieldErrors: Record<string, string> };

export type NormalizedLead = {
  category: LeadCategory;
  answers: Record<string, string>;
  name: string;
  phone: string;
  /** Null only for a Fast Lane callback that did not give an email. */
  email: string | null;
  preferredContactMethod: string;
};

const VALID_CATEGORIES: LeadCategory[] = [
  "auto",
  "home",
  "business",
  "commercialAuto",
  "farm",
  "review",
];

export function validateLeadPayload(body: unknown): ValidationResult {
  if (!body || typeof body !== "object") {
    return {
      ok: false,
      error: "Invalid request body.",
      fieldErrors: {},
    };
  }

  const raw = body as Partial<LeadPayload> & {
    answers?: Record<string, unknown>;
    entry?: unknown;
  };
  const fieldErrors: Record<string, string> = {};
  const fastLane = isFastLaneSubmission(raw);

  if (
    !raw.category ||
    !VALID_CATEGORIES.includes(raw.category as LeadCategory) ||
    (raw.category === "review" && !fastLane)
  ) {
    fieldErrors.category = "Invalid insurance category.";
  }

  const name = String(raw.name ?? raw.answers?.name ?? "").trim();
  const phone = String(raw.phone ?? raw.answers?.phone ?? "").trim();
  const emailText = String(raw.email ?? raw.answers?.email ?? "")
    .trim()
    .toLowerCase();
  const preferredContactMethod = String(
    raw.preferredContactMethod ?? raw.answers?.preferredContactMethod ?? "",
  ).trim();
  const phoneOnly = fastLane && preferredContactMethod === "phone";

  if (!name || name.length < 2) {
    fieldErrors.name = "Name is required.";
  }
  const digits = phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    fieldErrors.phone = "Enter a valid phone number.";
  }
  if (phoneOnly) {
    if (emailText && !EMAIL_RE.test(emailText)) {
      fieldErrors.email = "Enter a valid email address.";
    }
  } else if (!emailText || !EMAIL_RE.test(emailText)) {
    fieldErrors.email = "Enter a valid email address.";
  }
  if (!["phone", "email", "text"].includes(preferredContactMethod)) {
    fieldErrors.preferredContactMethod = "Select a preferred contact method.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Please fix the highlighted fields.",
      fieldErrors,
    };
  }

  const answers: Record<string, string> = {};
  if (raw.answers && typeof raw.answers === "object") {
    for (const [k, v] of Object.entries(raw.answers)) {
      if (typeof v === "string") answers[k] = v;
    }
  }
  // Ensure contact fields live on answers for broker email summary
  const email = emailText && EMAIL_RE.test(emailText) ? emailText : null;
  answers.name = name;
  answers.phone = phone;
  if (email) answers.email = email;
  answers.preferredContactMethod = preferredContactMethod;
  if (fastLane) answers.entry = FAST_LANE_ENTRY;

  return {
    ok: true,
    data: {
      category: raw.category as LeadCategory,
      answers,
      name,
      phone,
      email,
      preferredContactMethod,
    },
  };
}

/** True when honeypot was filled — treat as bot. */
export function isHoneypotTriggered(website: unknown): boolean {
  return typeof website === "string" && website.trim().length > 0;
}

const REQUEST_ID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/**
 * Client attempt id. Missing or malformed values are treated as absent so a
 * submission without one still saves exactly as it does today.
 */
export function readRequestId(body: unknown): string | null {
  if (!body || typeof body !== "object" || !("requestId" in body)) return null;
  const value = (body as { requestId?: unknown }).requestId;
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return REQUEST_ID_RE.test(trimmed) ? trimmed : null;
}
