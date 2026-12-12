import Link from "next/link";
import type { LocalCommunitiesContent } from "@/data/local-communities";

type LocalCommunitiesSectionProps = {
  content: LocalCommunitiesContent;
};

/**
 * Plain, crawlable list of Windsor-Essex communities with one rating or
 * underwriting note each. Server-rendered text (no accordion) so every
 * community name is in the initial HTML.
 */
export default function LocalCommunitiesSection({
  content,
}: LocalCommunitiesSectionProps) {
  return (
    <section
      aria-labelledby="local-communities-heading"
      className="border-b border-border bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="local-communities-heading"
          className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
        >
          {content.heading}
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary sm:text-base">
          {content.intro}
        </p>
        <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {content.communities.map((community) => (
            <li key={community.slug} className="border-l-2 border-gold/40 pl-4">
              <h3 className="text-base font-semibold text-primary">
                {community.name}
              </h3>
              <p className="mt-1 text-[15px] leading-relaxed text-secondary">
                {community.note}
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-secondary sm:text-base">
          {content.closing}{" "}
          <Link
            href="/contact/?intent=broker"
            className="font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 hover:decoration-gold-dark"
          >
            Talk to a broker
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
