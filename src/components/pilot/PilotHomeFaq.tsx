import Link from "next/link";
import {
  CARRIER_FAQ_QUESTION,
  carrierNetworkSentence,
  publicPartnerCountRounded,
} from "@/data/partners";

/**
 * Homepage FAQ. The carrier sentence stays under the logo strip;
 * this section holds the question so it is not repeated there.
 * The matching FAQPage schema is emitted from homepageStructuredData.
 */
export default function PilotHomeFaq() {
  const count = publicPartnerCountRounded();
  const sentence = carrierNetworkSentence(count);

  return (
    <section
      className="border-t border-border bg-[#FAFAF8] py-14 sm:py-16 lg:py-20"
      aria-labelledby="pilot-home-faq-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2
          id="pilot-home-faq-heading"
          className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark"
        >
          Questions
        </h2>
        <h3 className="mt-3 text-[1.35rem] font-medium tracking-[-0.02em] text-charcoal sm:text-[1.6rem]">
          {CARRIER_FAQ_QUESTION}
        </h3>
        <p className="mt-3 text-[15px] leading-relaxed text-secondary sm:text-base">
          {sentence}{" "}
          <Link
            href="/partners/"
            className="font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 hover:text-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            See the full list on our Partners page.
          </Link>
        </p>
      </div>
    </section>
  );
}
