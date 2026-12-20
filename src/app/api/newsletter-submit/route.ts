import { NextResponse } from "next/server";
import { NEWSLETTER_ERROR_MESSAGE } from "@/lib/newsletter/consent";
import { pushNewsletterSignupToCrm } from "@/lib/newsletter/pushCrm";
import {
  checkAndRecordNewsletterRateLimit,
  findNewsletterSignupByRequestId,
  markNewsletterCrmSaved,
  saveNewsletterSignup,
} from "@/lib/newsletter/saveSignup";
import {
  isNewsletterHoneypotTriggered,
  validateNewsletterPayload,
} from "@/lib/newsletter/validate";

export const runtime = "nodejs";

function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function errorResponse(status: number) {
  return NextResponse.json(
    { ok: false, error: NEWSLETTER_ERROR_MESSAGE },
    { status },
  );
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return errorResponse(400);
  }

  const honeypot =
    body && typeof body === "object" && "website" in body
      ? (body as { website?: unknown }).website
      : "";

  if (isNewsletterHoneypotTriggered(honeypot)) {
    console.warn("[newsletter-submit] Honeypot triggered — discarding submission.");
    return NextResponse.json({ ok: true });
  }

  const validated = validateNewsletterPayload(body);
  if (!validated.ok) {
    return errorResponse(400);
  }

  if (!process.env.DATABASE_URL) {
    console.error("[newsletter-submit] DATABASE_URL is missing. Cannot persist signup.");
    return errorResponse(503);
  }

  const ip = clientIp(request);

  try {
    const existing = await findNewsletterSignupByRequestId(validated.data.requestId);
    if (existing?.crmSaved) {
      return NextResponse.json({ ok: true });
    }

    if (!existing) {
      const rate = await checkAndRecordNewsletterRateLimit(ip);
      if (!rate.allowed) {
        return errorResponse(429);
      }
    }

    const consentedAt = existing?.consentedAt ?? new Date().toISOString();
    const saved = existing ?? (await saveNewsletterSignup(validated.data, consentedAt));

    if (saved.crmSaved) {
      return NextResponse.json({ ok: true });
    }

    const crm = await pushNewsletterSignupToCrm(validated.data, saved.consentedAt);
    if (!crm.ok) {
      const status = crm.status === 401 || crm.status === 400 ? crm.status : 502;
      return errorResponse(status);
    }

    try {
      await markNewsletterCrmSaved(saved.id);
    } catch (err) {
      console.error("[newsletter-submit] CRM accepted the signup, but the saved flag failed", {
        id: saved.id,
        err,
      });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[newsletter-submit] Failed to save signup", err);
    return errorResponse(500);
  }
}
