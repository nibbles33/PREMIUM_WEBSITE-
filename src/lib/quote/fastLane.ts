import { CATEGORY_LABELS, type LeadCategory, type QuoteCategory } from "./types";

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

/** Production accepts Fast Lane only when this is exactly "true". Preview leaves it unset. */
export function fastLaneLiveEnabled(): boolean {
  return process.env.QUOTE_FAST_LANE_LIVE === "true";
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
