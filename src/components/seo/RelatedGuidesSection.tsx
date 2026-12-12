import Link from "next/link";
import type { Guide } from "@/data/guides";

/** "Guides for this coverage" block on product pages — internal links to /guides/. */
export default function RelatedGuidesSection({ guides }: { guides: Guide[] }) {
  if (guides.length === 0) return null;
  return (
    <section
      aria-labelledby="related-guides-heading"
      className="border-b border-border bg-offwhite py-12 sm:py-14"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="related-guides-heading"
          className="text-2xl font-semibold tracking-tight text-primary"
        >
          Guides for this coverage
        </h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {guides.map((guide) => (
            <li key={guide.slug}>
              <Link
                href={`/guides/${guide.slug}/`}
                className="group flex h-full flex-col rounded-xl border border-border bg-white p-5 transition-colors hover:border-gold/50"
              >
                <span className="text-[16px] font-medium leading-snug text-charcoal group-hover:text-gold-dark">
                  {guide.title}
                </span>
                <span className="mt-3 text-sm font-medium text-gold-dark">
                  Read the guide →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
