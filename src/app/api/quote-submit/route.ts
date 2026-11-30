import { NextResponse } from "next/server";
import { sendLeadNotification } from "@/lib/quote/notify";
import {
  checkAndRecordRateLimit,
  findLeadByRequestId,
  markLeadEmailSent,
  saveLead,
} from "@/lib/quote/saveLead";
import {
  crmNotesForLead,
  fastLaneLiveEnabled,
  isFastLaneSubmission,
} from "@/lib/quote/fastLane";
import { completeQuoteSubmission } from "@/lib/quote/submitLead";
import type { NormalizedLead } from "@/lib/quote/validate";
import {
  isHoneypotTriggered,
  readRequestId,
  validateLeadPayload,
} from "@/lib/quote/validate";

export const runtime = "nodejs";

export async function pushLeadToCrm(
  lead: NormalizedLead,
  leadId: string,
  requestId?: string | null,
): Promise<void> {
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY;
  if (!supabaseAnonKey) {
    console.warn(
      "[quote-submit] SUPABASE_ANON_KEY is not set — skipping CRM push. Lead was saved.",
      { leadId },
    );
    return;
  }

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    Authorization: `Bearer ${supabaseAnonKey}`,
  };
  const websiteLeadSecret = process.env.WEBSITE_LEAD_SECRET;
  if (websiteLeadSecret) {
    headers["x-website-secret"] = websiteLeadSecret;
  } else {
    console.warn(
      "[quote-submit] WEBSITE_LEAD_SECRET is not set — sending the CRM push without x-website-secret.",
    );
  }

  const crmRequestId = readRequestId({ requestId });
  const crmResponse = await fetch(
    "https://ecoravqvdqtzzdmukweh.supabase.co/functions/v1/website-lead",
    {
      method: "POST",
      headers,
      body: JSON.stringify({
        name: lead.name,
        email: lead.email,
        phone: lead.phone,
        // Quote flow uses `category` (auto/home/business/…); map to CRM lead_type.
        lead_type: lead.category,
        source: "Website",
        notes: crmNotesForLead(lead),
        ...(crmRequestId ? { request_id: crmRequestId } : {}),
      }),
    },
  );
  if (!crmResponse.ok) {
    console.error("[quote-submit] CRM push returned non-OK status", {
      leadId,
      status: crmResponse.status,
    });
  }
}

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON body." },
      { status: 400 },
    );
  }

  const honeypot =
    body &&
    typeof body === "object" &&
    "website" in body &&
    (body as { website?: unknown }).website;

  // Honeypot: look successful to bots, discard silently
  if (isHoneypotTriggered(honeypot)) {
    console.warn("[quote-submit] Honeypot triggered — discarding submission.");
    return NextResponse.json({ ok: true });
  }

  if (isFastLaneSubmission(body) && !fastLaneLiveEnabled()) {
    console.warn(
      "[quote-submit] Fast Lane callback refused because this deployment is not accepting live callbacks.",
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't send your request. Please try again, or call 226-782-6000.",
      },
      { status: 503 },
    );
  }

  const validated = validateLeadPayload(body);
  if (!validated.ok) {
    return NextResponse.json(
      {
        ok: false,
        error: validated.error,
        fieldErrors: validated.fieldErrors,
      },
      { status: 400 },
    );
  }

  if (!process.env.DATABASE_URL) {
    console.error(
      "[quote-submit] DATABASE_URL is missing. Cannot persist lead. Provision Vercel Postgres / Neon and set DATABASE_URL.",
    );
    return NextResponse.json(
      {
        ok: false,
        error:
          "Quote submissions are temporarily unavailable. Please call 226-782-6000.",
      },
      { status: 503 },
    );
  }

  const ip = clientIp(request);
  const requestId = readRequestId(body);

  try {
    const result = await completeQuoteSubmission(
      { lead: validated.data, requestId, ip },
      {
        findByRequestId: findLeadByRequestId,
        save: saveLead,
        markEmailSent: markLeadEmailSent,
        rateLimit: checkAndRecordRateLimit,
      },
      {
        notify: sendLeadNotification,
        pushCrm: (lead, leadId) => pushLeadToCrm(lead, leadId, requestId),
      },
    );
    return NextResponse.json(result.body, { status: result.status });
  } catch (err) {
    console.error("[quote-submit] Failed to save lead", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "We couldn't save your request. Please try again or call 226-782-6000.",
      },
      { status: 500 },
    );
  }
}
