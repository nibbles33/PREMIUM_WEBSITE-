import { QUOTE_HELP_PHONE_DISPLAY } from "./submit";
import { CATEGORY_LABELS, type LeadCategory, type QuoteCategory } from "./types";

/** Live posts, preview confirms locally, and production without the flag asks for a call. */
export type FastLaneMode = "live" | "preview" | "unavailable";

export const FAST_LANE_CALL_LABEL = `Please call us at ${QUOTE_HELP_PHONE_DISPLAY} for a review`;

export const FAST_LANE_ENTRY = "fast-lane";
export const FAST_LANE_NOTE_LEAD =
  "Fast Lane — callback request (renewal review)";

const PRODUCT_CATEGORIES = new Set<QuoteCategory>([
  "auto",
  "home",
  "business",
  "commercialAuto",
  "farm",
]);

export function isFastLaneSubmission(body: unknown): boolean {
  if (!body || typeof body !== "object") return false;
  return (body as { entry?: unknown }).entry === FAST_LANE_ENTRY;
}

/**
 * Live only on a production deployment whose QUOTE_FAST_LANE_LIVE is exactly
 * "true". Every other deployment, including Preview with that variable set,
 * stays in the local demonstration. Production without the variable does not
 * demonstrate a confirmation.
 */
export function resolveFastLaneMode(env?: {
  vercelEnv?: string;
  fastLaneLive?: string;
}): FastLaneMode {
  const vercelEnv = env ? env.vercelEnv : process.env.VERCEL_ENV;
  const fastLaneLive = env ? env.fastLaneLive : process.env.QUOTE_FAST_LANE_LIVE;
  if (vercelEnv === "production" && fastLaneLive === "true") return "live";
  if (vercelEnv === "production") return "unavailable";
  return "preview";
}

export function fastLaneLiveEnabled(): boolean {
  return resolveFastLaneMode() === "live";
}

/** The client posts only in live mode. Preview confirms locally. */
export function fastLanePosts(mode: FastLaneMode): boolean {
  return mode === "live";
}

/**
 * The upload block is shown only for a live Fast Lane whose
 * FAST_LANE_UPLOAD_ENABLED is exactly "true".
 */
export function renewalUploadsEnabled(env?: {
  vercelEnv?: string;
  fastLaneLive?: string;
  uploadEnabled?: string;
}): boolean {
  const uploadEnabled = env
    ? env.uploadEnabled
    : process.env.FAST_LANE_UPLOAD_ENABLED;
  return resolveFastLaneMode(env) === "live" && uploadEnabled === "true";
}

/** Privacy copy goes live with uploads, and only on production. */
export function renewalDocumentsPrivacyVisible(env?: {
  vercelEnv?: string;
  uploadEnabled?: string;
}): boolean {
  const vercelEnv = env ? env.vercelEnv : process.env.VERCEL_ENV;
  const uploadEnabled = env
    ? env.uploadEnabled
    : process.env.FAST_LANE_UPLOAD_ENABLED;
  return vercelEnv === "production" && uploadEnabled === "true";
}

export function fastLaneLeadCategory(lineId: string): LeadCategory {
  return PRODUCT_CATEGORIES.has(lineId as QuoteCategory)
    ? (lineId as QuoteCategory)
    : "review";
}

export function fastLaneSubject(name: string, category: LeadCategory): string {
  const base = `New Fast Lane callback request — ${name}`;
  if (category === "review") return base;
  return `${base} — ${CATEGORY_LABELS[category]}`;
}

export function fastLaneCrmNote(answers: Record<string, string>): string {
  const preference =
    answers.preferredContactMethod === "email" ? "Email" : "Phone";
  return [
    FAST_LANE_NOTE_LEAD,
    "",
    `Line: ${answers.line || "Not sure"}`,
    `Renewal timeframe: ${answers.renewalTimeframe || "Not sure"}`,
    `Contact preference: ${preference}`,
  ].join("\n");
}

export function buildFastLaneAnswers(input: {
  name: string;
  phone: string;
  email: string;
  preference: "phone" | "email";
  lineLabel: string;
  renewalTimeframe: string;
}): Record<string, string> {
  const answers: Record<string, string> = {
    entry: FAST_LANE_ENTRY,
    line: input.lineLabel,
    renewalTimeframe: input.renewalTimeframe,
    name: input.name.trim(),
    phone: input.phone.trim(),
    preferredContactMethod: input.preference,
  };
  const email = input.preference === "email" ? input.email.trim() : "";
  if (email) answers.email = email;
  return answers;
}

export function isFastLaneLead(answers: Record<string, string>): boolean {
  return answers.entry === FAST_LANE_ENTRY;
}

/** Plain text for Fast Lane. Guided quotes stay JSON so the CRM can title them. */
export function crmNotesForLead(lead: {
  answers: Record<string, string>;
}): string {
  return isFastLaneLead(lead.answers)
    ? fastLaneCrmNote(lead.answers)
    : JSON.stringify(lead.answers ?? {});
}
