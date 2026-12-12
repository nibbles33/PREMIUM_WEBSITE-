import Link from "next/link";
import { homepageFaqItems } from "@/data/homepage-faq";

/**
 * Homepage FAQ. Questions and answers come from homepageFaqItems so the
 * visible text and the FAQPage schema (homepageStructuredData) always match.
 * Answers are plain, crawlable text (no accordion).
 */
export default function PilotHomeFaq() {
  const items = homepageFaqItems();

  return (
    <section
      className="wow-charcoal border-t border-white/10 py-14 sm:py-16 lg:py-20"
      aria-labelledby="pilot-home-faq-heading"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2
          id="pilot-home-faq-heading"
          className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold"
        >
          Questions
        </h2>
        <dl className="mt-3 divide-y divide-white/10">
          {items.map((item) => (
            <div key={item.question} className="py-6 first:pt-3 last:pb-0">
              <dt className="text-[1.2rem] font-medium tracking-[-0.02em] text-white sm:text-[1.4rem]">
                {item.question}
              </dt>
              <dd className="mt-3 text-[15px] leading-relaxed text-white/85 sm:text-base">
                {item.answer}
                {item.link ? (
                  <>
                    {" "}
                    <Link
                      href={item.link.href}
                      className="font-medium text-gold underline decoration-gold/40 underline-offset-2 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                    >
                      {item.link.label}
                    </Link>
                  </>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
