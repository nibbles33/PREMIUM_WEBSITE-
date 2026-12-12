import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import JsonLd from "@/components/seo/JsonLd";
import { GUIDES } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo";
import { collectionPageStructuredData } from "@/lib/seo/structured-data";

const TITLE = "Business Insurance Guides for Windsor-Essex | Premium Insurance Brokers";
const DESCRIPTION =
  "Plain-language guides for Windsor-Essex and Ontario business owners: trucking, commercial auto, contractor insurance, surety bonds and small business coverage.";

export const metadata: Metadata = buildPageMetadata({
  title: TITLE,
  description: DESCRIPTION,
  path: "/guides/",
});

const CATEGORIES = ["Small business", "Construction", "Trucking & fleets"] as const;

export default function GuidesIndexPage() {
  return (
    <>
      <JsonLd
        data={collectionPageStructuredData({
          name: TITLE,
          description: DESCRIPTION,
          path: "/guides/",
          crumbs: [
            { name: "Home", path: "/" },
            { name: "Guides", path: "/guides/" },
          ],
          itemListElement: GUIDES.map((guide) => ({
            name: guide.title,
            path: `/guides/${guide.slug}/`,
          })),
        })}
      />
      <Header />
      <main>
        <section className="border-b border-border bg-offwhite">
          <div className="mx-auto max-w-3xl px-4 py-14 text-center sm:px-6 sm:py-16">
            <h1 className="text-[2.25rem] font-medium leading-[1.08] tracking-[-0.02em] text-charcoal sm:text-5xl">
              Business insurance guides
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-secondary sm:text-base">
              Straight answers for Windsor-Essex and Ontario business owners,
              from the licensed brokers at Premium Insurance Brokers.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-14">
          {CATEGORIES.map((category) => {
            const guides = GUIDES.filter((guide) => guide.category === category);
            if (guides.length === 0) return null;
            return (
              <section key={category} className="mt-10 first:mt-0">
                <h2 className="text-[13px] font-medium uppercase tracking-[0.14em] text-gold-dark">
                  {category}
                </h2>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {guides.map((guide) => (
                    <li key={guide.slug}>
                      <Link
                        href={`/guides/${guide.slug}/`}
                        className="group flex h-full flex-col rounded-xl border border-border bg-white p-6 transition-colors hover:border-gold/50"
                      >
                        <h3 className="text-[17px] font-medium leading-snug text-charcoal group-hover:text-gold-dark">
                          {guide.title}
                        </h3>
                        <p className="mt-2 line-clamp-3 flex-1 text-[14px] leading-relaxed text-secondary">
                          {guide.summary}
                        </p>
                        <span className="mt-4 text-sm font-medium text-gold-dark">
                          Read the guide →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </main>
    </>
  );
}
