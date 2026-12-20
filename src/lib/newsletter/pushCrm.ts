import type { NewsletterSignup } from "./validate";

const CRM_URL =
  "https://ecoravqvdqtzzdmukweh.supabase.co/functions/v1/website-lead";

export type CrmPushResult =
  | { ok: true }
  | { ok: false; status: number };

export async function pushNewsletterSignupToCrm(
  signup: NewsletterSignup,
  consentedAt: string,
): Promise<CrmPushResult> {
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
  const websiteLeadSecret = process.env.WEBSITE_LEAD_SECRET;
  if (!supabaseAnonKey || !websiteLeadSecret) {
    console.error(
      "[newsletter-submit] CRM credentials are not set — refusing the newsletter push.",
    );
    return { ok: false, status: 503 };
  }

  const body: Record<string, string> = {
    signup_type: "newsletter",
    email: signup.email,
    request_id: signup.requestId,
    consent_text: signup.consentText,
    consented_at: consentedAt,
    page_url: signup.pageUrl,
  };
  if (signup.firstName) body.first_name = signup.firstName;

  let response: Response;
  try {
    response = await fetch(CRM_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${supabaseAnonKey}`,
        "x-website-secret": websiteLeadSecret,
      },
      body: JSON.stringify(body),
    });
  } catch (err) {
    console.error("[newsletter-submit] CRM push failed", err);
    return { ok: false, status: 502 };
  }

  let payload: unknown = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  const accepted =
    response.ok &&
    payload !== null &&
    typeof payload === "object" &&
    (payload as { ok?: unknown }).ok === true;

  if (!accepted) {
    console.error("[newsletter-submit] CRM push was not accepted", {
      status: response.status,
    });
    return { ok: false, status: response.status };
  }

  return { ok: true };
}
