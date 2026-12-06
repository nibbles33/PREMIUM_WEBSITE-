import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import RevealOnScroll from "@/components/RevealOnScroll";
import TrustBar from "@/components/TrustBar";
import HubFullbleedHero from "@/components/pilot/product/HubFullbleedHero";
import JsonLd from "@/components/seo/JsonLd";
import { agricultureHubCategories } from "@/data/agriculture";
import { PILOT_BROKER_HREF } from "@/data/pilot-product-shared";
import { buildPageMetadata } from "@/lib/seo";
import { webPageStructuredData } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Agriculture Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Agriculture insurance for Windsor-Essex and Essex County — farm packages, livestock, greenhouse and nursery, and farm equipment through an independent broker.",
  path: "/agriculture/",
});

const agricultureHubJsonLd = webPageStructuredData({
  name: "Agriculture Insurance | Premium Insurance Brokers",
  description:
    "Agriculture insurance for Windsor-Essex and Essex County — farm packages, livestock, greenhouse and nursery, and farm equipment through an independent broker.",
  path: "/agriculture/",
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Agriculture", path: "/agriculture/" },
  ],
});

export default function AgricultureHubPage() {
  return (
    <>
      <JsonLd data={agricultureHubJsonLd} />
      <Header />
      <main>
        <HubFullbleedHero
          slug="agriculture"
          headingId="agriculture-hub-hero-heading"
          headline="Coverage paths for Essex County farms and agribusiness"
          lead="Explore private farm packages, livestock and equipment scheduling, and greenhouse and nursery operations. Crop inputs and harvested crops in storage are reviewed on the Farm Insurance page. Premium does not offer standing-crop yield insurance."
          quoteHref="/get-a-quote?type=farm"
          quoteLabel="Get a Farm Quote"
          brokerHref={PILOT_BROKER_HREF}
        />

        <section
          className="border-b border-border bg-offwhite py-10 sm:py-12 lg:py-14"
          aria-labelledby="agriculture-categories-heading"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
            <RevealOnScroll>
              <div className="max-w-2xl">
                <h2
                  id="agriculture-categories-heading"
                  className="text-[1.55rem] font-medium tracking-[-0.025em] text-charcoal sm:text-[1.75rem]"
                >
                  Agriculture coverage categories
                </h2>
                <p className="mt-2 text-[15px] leading-relaxed text-secondary">
                  Start with the route that matches your operation. Crop inputs
                  and stored crops are part of the farm insurance conversation.
                </p>
              </div>
            </RevealOnScroll>

            <ul className="mt-8 grid gap-3 sm:mt-9 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
              {agricultureHubCategories.map((category) => {
                const Icon = category.icon;
                return (
                  <li key={category.href}>
                    <RevealOnScroll className="h-full">
                      <Link
                        href={category.href}
                        className="group flex h-full flex-col border border-border bg-white px-4 py-4 transition-[border-color,background-color,box-shadow,transform] duration-200 ease-out hover:-translate-y-0.5 hover:border-gold hover:shadow-[0_10px_28px_rgba(32,39,40,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-5 sm:py-5"
                      >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-[color-mix(in_srgb,#7A8B5C_14%,#FAFAF8)]">
                          <Icon
                            className="h-5 w-5 text-[#7A8B5C]"
                            strokeWidth={1.5}
                            aria-hidden
                          />
                        </span>
                        <span className="mt-3 block text-[15px] font-medium text-charcoal">
                          {category.label}
                        </span>
                        <span className="mt-2 block flex-1 text-[13px] leading-relaxed text-secondary">
                          {category.description}
                        </span>
                        <span className="mt-3 block text-[12px] font-medium text-gold-dark transition-transform duration-200 group-hover:translate-x-0.5">
                          Learn more →
                        </span>
                      </Link>
                    </RevealOnScroll>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section className="border-b border-border bg-white py-8 sm:py-9">
          <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
            <RevealOnScroll>
              <p className="text-[14px] leading-relaxed text-secondary sm:text-[15px]">
                For private farm, livestock, greenhouse, nursery, and equipment
                coverages we can place, talk with a licensed local broker.
                Crop inputs and stored crops are reviewed with farm insurance.
              </p>
              <div className="mt-5">
                <Link
                  href="/farm-insurance/#crop-inputs"
                  className="text-[13px] font-medium text-gold-dark transition-colors hover:text-charcoal"
                >
                  Crop inputs and stored crops →
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </section>

        <TrustBar />
      </main>
    </>
  );
}
