import { Resend } from "resend";
import {
  getResendFrom,
  getResendFromEmail,
  isUsingResendSandboxSender,
} from "@/lib/email/resendConfig";
import { fastLaneSubject, isFastLaneLead } from "./fastLane";
import type { NormalizedLead } from "./validate";
import { CATEGORY_LABELS } from "./types";

const DEFAULT_NOTIFY_TO = "info@premiumib.com";

function getQuoteNotifyTo(): string {
  return process.env.QUOTE_NOTIFY_TO?.trim() || DEFAULT_NOTIFY_TO;
}

function formatAnswers(answers: Record<string, string>): string {
  const skip = new Set([
    "name",
    "phone",
    "email",
    "preferredContactMethod",
  ]);
  const lines: string[] = [];
  for (const [key, value] of Object.entries(answers)) {
    if (skip.has(key) || !value) continue;
    lines.push(`• ${key}: ${value}`);
  }
  return lines.length ? lines.join("\n") : "• (no additional answers)";
}

export function quoteNotificationSubject(lead: NormalizedLead): string {
  const categoryLabel =
    lead.category === "review" ? "Insurance review" : CATEGORY_LABELS[lead.category];
  return isFastLaneLead(lead.answers)
    ? fastLaneSubject(lead.name, lead.category)
    : `New ${categoryLabel} quote request — ${lead.name}`;
}

/** Omit reply-to when a phone-only callback has no email address. */
export function quoteReplyTo(lead: NormalizedLead): string | undefined {
  return lead.email || undefined;
}

/**
 * Sends broker notification via Resend. Returns true on success.
 * Missing API key → logs warning and returns false (caller must not fail the request).
 */
export function renewalDocumentsSubject(name: string): string {
  return `Documents received — ${name}`;
}

export function renewalDocumentsBody(count: number): string {
  return `${count} document(s) were uploaded for this Fast Lane request. Open the lead in Premium CRM to view them.`;
}

/** Second notice after documents are confirmed. No attachments and no file names. */
export async function sendRenewalDocumentsNotice(
  name: string,
  count: number,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const notifyTo = getQuoteNotifyTo();
  if (!apiKey) {
    console.warn(
      "[renewal-upload] RESEND_API_KEY is not set — skipping the document notice.",
    );
    return false;
  }
  if (count < 1) return false;
  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: getResendFrom("PremiumIB Quotes"),
      to: [notifyTo],
      subject: renewalDocumentsSubject(name),
      text: renewalDocumentsBody(count),
    });
    if (error) {
      console.error("[renewal-upload] document notice email failed");
      return false;
    }
    return true;
  } catch {
    console.error("[renewal-upload] document notice email failed");
    return false;
  }
}

export async function sendLeadNotification(
  lead: NormalizedLead,
  leadId: string,
): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = getResendFromEmail();
  const notifyTo = getQuoteNotifyTo();

  if (!apiKey) {
    console.warn(
      "[quote-submit] RESEND_API_KEY is not set — skipping email notification. Lead was saved.",
      { leadId, category: lead.category, notifyTo, fromEmail },
    );
    return false;
  }

  if (isUsingResendSandboxSender()) {
    console.warn(
      "[quote-submit] Using Resend sandbox FROM (onboarding@resend.dev). Delivery to production inboxes is unreliable until RESEND_FROM_EMAIL is a verified domain address.",
      { leadId, fromEmail, notifyTo },
    );
  }

  try {
    const resend = new Resend(apiKey);
    const fastLane = isFastLaneLead(lead.answers);
    const categoryLabel =
      lead.category === "review" ? "Insurance review" : CATEGORY_LABELS[lead.category];
    const subject = quoteNotificationSubject(lead);
    const heading = fastLane ? "New Fast Lane callback request" : `New quote lead (${categoryLabel})`;
    const text = [
      heading,
      ``,
      `Lead ID: ${leadId}`,
      `Name: ${lead.name}`,
      `Phone: ${lead.phone}`,
      `Email: ${lead.email || "Not provided"}`,
      `Preferred contact: ${lead.preferredContactMethod}`,
      ``,
      `Answers:`,
      formatAnswers(lead.answers),
      ``,
      `Submitted: ${new Date().toISOString()}`,
    ].join("\n");

    const replyTo = quoteReplyTo(lead);
    const { error } = await resend.emails.send({
      from: getResendFrom("PremiumIB Quotes"),
      to: [notifyTo],
      ...(replyTo ? { replyTo } : {}),
      subject,
      text,
    });

    if (error) {
      console.error("[quote-submit] Resend API error — lead remains saved", {
        leadId,
        notifyTo,
        fromEmail,
        error,
      });
      return false;
    }
    return true;
  } catch (err) {
    console.error("[quote-submit] Resend send failed — lead remains saved", {
      leadId,
      notifyTo,
      fromEmail,
      err,
    });
    return false;
  }
}
