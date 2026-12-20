"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import {
  NEWSLETTER_CONSENT_TEXT,
  NEWSLETTER_ERROR_MESSAGE,
  NEWSLETTER_SUCCESS_MESSAGE,
} from "@/lib/newsletter/consent";

export default function NewsletterSignup() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [error, setError] = useState<string | null>(null);
  const honeypotId = useId();
  const consentId = useId();
  const submittingRef = useRef(false);
  const requestIdRef = useRef<string | null>(null);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingRef.current || !consent) return;
    submittingRef.current = true;
    setStatus("submitting");
    setError(null);

    if (!requestIdRef.current) {
      requestIdRef.current = crypto.randomUUID();
    }

    const fd = new FormData(event.currentTarget);

    try {
      const res = await fetch("/api/newsletter-submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: firstName,
          email,
          consent,
          consent_text: NEWSLETTER_CONSENT_TEXT,
          request_id: requestIdRef.current,
          page_url: window.location.href,
          website: fd.get("website"),
        }),
      });

      let data: { ok?: boolean } = {};
      try {
        data = await res.json();
      } catch {
        setStatus("error");
        setError(NEWSLETTER_ERROR_MESSAGE);
        return;
      }

      if (!res.ok || !data.ok) {
        setStatus("error");
        setError(NEWSLETTER_ERROR_MESSAGE);
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
      setError(NEWSLETTER_ERROR_MESSAGE);
    } finally {
      submittingRef.current = false;
    }
  };

  if (status === "success") {
    return (
      <div
        className="rounded-[14px] border border-gold/40 bg-gold/10 p-6 sm:p-8"
        role="status"
      >
        <p className="text-[15px] font-medium text-charcoal sm:text-base">
          {NEWSLETTER_SUCCESS_MESSAGE}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="pib-clarity-mask rounded-[14px] border border-border bg-white p-6 shadow-[0_10px_28px_rgba(32,39,40,0.06)] sm:p-8"
      data-clarity-mask="true"
      noValidate
    >
      <input
        id={honeypotId}
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden
      />
      <div className="grid gap-5">
        <label className="block">
          <span className="text-[13px] font-medium text-charcoal">
            First name <span className="font-normal text-secondary">(optional)</span>
          </span>
          <input
            type="text"
            name="first_name"
            autoComplete="given-name"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border bg-offwhite px-3 py-2.5 text-[15px] text-charcoal outline-none transition-colors focus:border-gold"
          />
        </label>
        <label className="block">
          <span className="text-[13px] font-medium text-charcoal">Email</span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border bg-offwhite px-3 py-2.5 text-[15px] text-charcoal outline-none transition-colors focus:border-gold"
          />
        </label>
        <label htmlFor={consentId} className="flex items-start gap-3">
          <input
            id={consentId}
            type="checkbox"
            name="consent"
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 accent-charcoal"
          />
          <span className="text-[14px] leading-relaxed text-charcoal">
            {NEWSLETTER_CONSENT_TEXT}
          </span>
        </label>
      </div>

      {error ? (
        <p
          className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
          role="alert"
        >
          {error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={!consent || status === "submitting" || email.trim().length === 0}
        className="btn-primary btn-primary-gradient mt-6 inline-flex h-12 min-w-[44px] items-center justify-center rounded-md px-6 text-sm font-medium text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal disabled:opacity-60"
      >
        {status === "submitting" ? "Subscribing…" : "Subscribe"}
      </button>
    </form>
  );
}
