"use client";

import Link from "next/link";

const PHONE_DISPLAY = "226-782-6000";
const PHONE_HREF = "tel:+12267826000";

/**
 * Shown only after QuoteFlowEngine records a successful submission.
 * No staff profiles and no promised callback window.
 */
export default function QuoteConfirmation() {
  return (
    <div data-quote-complete="true">
      <h1 className="text-[2rem] font-medium tracking-[-0.04em] text-charcoal sm:text-[2.4rem]">
        You&apos;re all set.
      </h1>
      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-secondary sm:text-base">
        We&apos;ve received your information. A licensed Premium Insurance
        Brokers broker will review it and follow up with you. Nothing is bound
        online.
      </p>
      <ol className="mt-6 list-none space-y-0 p-0">
        <li className="grid grid-cols-[auto_1fr] gap-3 border-t border-border py-3">
          <span className="font-semibold text-gold-dark">01</span>
          <span>
            <strong className="block font-medium text-charcoal">
              We review your information.
            </strong>
            <span className="text-[14px] text-secondary">
              A licensed broker reads your answers.
            </span>
          </span>
        </li>
        <li className="grid grid-cols-[auto_1fr] gap-3 border-t border-border py-3">
          <span className="font-semibold text-gold-dark">02</span>
          <span>
            <strong className="block font-medium text-charcoal">
              We explore suitable insurance options.
            </strong>
            <span className="text-[14px] text-secondary">
              We compare what the insurers we work with can offer.
            </span>
          </span>
        </li>
        <li className="grid grid-cols-[auto_1fr] gap-3 border-t border-border py-3">
          <span className="font-semibold text-gold-dark">03</span>
          <span>
            <strong className="block font-medium text-charcoal">
              You decide how to proceed.
            </strong>
            <span className="text-[14px] text-secondary">
              Nothing is bound or changed without your approval.
            </span>
          </span>
        </li>
      </ol>
      <div className="mt-4 flex items-center justify-between gap-4 rounded-2xl bg-charcoal px-4 py-4 text-white">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold">
            Questions in the meantime?
          </p>
          <a href={PHONE_HREF} className="text-2xl font-medium tracking-tight">
            {PHONE_DISPLAY}
          </a>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Link
          href="/get-a-quote/"
          className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-border px-4 text-sm font-semibold"
        >
          Request another quote
        </Link>
        <Link
          href="/"
          className="inline-flex h-11 flex-1 items-center justify-center rounded-full border border-border px-4 text-sm font-semibold"
        >
          Return to homepage
        </Link>
      </div>
      <p className="mt-4 text-[14px] leading-relaxed text-secondary">
        Already a client and need to make a claim?{" "}
        <Link href="/claims/" className="font-medium text-gold-dark underline-offset-4 hover:underline">
          Visit our Claims page
        </Link>
        .
      </p>
    </div>
  );
}
