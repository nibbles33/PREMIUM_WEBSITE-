"use client";

import CommercialHubCategorySection from "@/components/CommercialHubCategorySection";
import CommercialHubIndustryGrid from "@/components/CommercialHubIndustryGrid";
import Header from "@/components/Header";
import ProductBrokerStory from "@/components/pilot/product/ProductBrokerStory";
import ProductConsiderations from "@/components/pilot/product/ProductConsiderations";
import ProductCoverageExplorer from "@/components/pilot/product/ProductCoverageExplorer";
import ProductFinalCta from "@/components/pilot/product/ProductFinalCta";
import ProductHero from "@/components/pilot/product/ProductHero";
import ProductRelatedProducts from "@/components/pilot/product/ProductRelatedProducts";
import PremiumProductFAQ from "@/components/pilot/auto/PremiumProductFAQ";
import RevealOnScroll from "@/components/RevealOnScroll";
import { presentHeroCopy } from "@/lib/wow/hero-lead";
import type { PilotProductPageConfig } from "@/types/pilot-product";
import type { ReactNode } from "react";

const WOW_SLUGS = new Set([
  "commercial-auto-insurance",
  "contractors-insurance",
  "restaurant-insurance",
]);

type PilotProductPageProps = {
  config: PilotProductPageConfig;
  /** The server route already painted the hero, so this client tree must not render a second one. */
  skipHero?: boolean;
  /** Header is rendered by the server route, ahead of the static hero. */
  skipHeader?: boolean;
  /** Server-rendered block placed directly after the hero and before What's covered. */
  afterHero?: ReactNode;
  /** Optional server-rendered section placed directly above the FAQ. */
  beforeFaq?: ReactNode;
};

export default function PilotProductPage({
  config: source,
  skipHero = false,
  skipHeader = false,
  afterHero = null,
  beforeFaq = null,
}: PilotProductPageProps) {
  const copy = presentHeroCopy(source);
  const config = { ...source, ...copy };
  const isCommercialHub = config.layout === "commercial-hub";
  const hasCoverage = config.coverageItems.length > 0;
  const wow = WOW_SLUGS.has(config.slug);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(config.jsonLd) }}
      />
      {skipHeader ? null : <Header />}
      <main className={wow ? "wow-scope" : undefined}>
        {skipHero ? null : <ProductHero config={config} />}
        {afterHero}

        {config.introBelowHero ? (
          <section className="border-b border-border bg-white py-8 sm:py-10">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-4xl">
              <RevealOnScroll>
                <p className="text-[15px] leading-relaxed text-secondary sm:text-base">
                  {config.introBelowHero}
                </p>
              </RevealOnScroll>
            </div>
          </section>
        ) : null}

        {config.slug === "farm-insurance" ? (
          <section className="farm-crop-inputs border-b border-border bg-white py-10 sm:py-12">
            <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:max-w-4xl">
              <h2
                id="crop-inputs"
                className="text-[1.55rem] font-medium tracking-[-0.025em] text-charcoal sm:text-[1.75rem]"
              >
                Crop inputs and stored crops
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-secondary sm:text-base">
                Many farm packages can protect crop inputs — seed, fertilizer and
                chemicals — and harvested crops in storage, as part of your farm
                insurance program. These options don&apos;t cover standing-crop yield
                loss. Ask a broker which insurers and limits fit your operation.
              </p>
            </div>
          </section>
        ) : null}

        {config.showTrustBand !== false && config.trustStatement ? (
          <section className="border-b border-border bg-white py-6 sm:py-8">
            <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:max-w-4xl">
              <RevealOnScroll>
                <p className="text-[15px] leading-relaxed text-secondary sm:text-base lg:text-[1.0625rem]">
                  {config.trustStatement}
                </p>
              </RevealOnScroll>
            </div>
          </section>
        ) : null}

        {isCommercialHub ? (
          <>
            {config.coverageItems.length > 0 ? (
              <CommercialHubCategorySection
                intro={
                  config.coverageIntro ||
                  "Most businesses review a handful of coverage categories first — then add industry-specific and specialty lines where operations require them. None of the categories below are automatic in every policy."
                }
                categories={config.coverageItems}
              />
            ) : null}
            <CommercialHubIndustryGrid />
          </>
        ) : null}
        {!isCommercialHub && hasCoverage ? (
          <ProductCoverageExplorer
            config={{
              slug: config.slug,
              coverageHeading: config.coverageHeading,
              coverageIntro: config.coverageIntro,
              coverageItems: config.coverageItems,
              coverageExplorerLabel: config.coverageExplorerLabel,
              accentColor: config.accentColor,
              quoteHref: config.quoteHref,
              quoteLabel: config.quoteLabel,
            }}
          />
        ) : null}
        {config.considerations && config.considerations.length > 0 ? (
          <ProductConsiderations
            items={config.considerations}
            variant={config.considerationsPresentation ?? "grid"}
          />
        ) : null}
        <ProductBrokerStory steps={config.brokerSteps} />
        {config.relatedProducts.length > 0 ? (
          <ProductRelatedProducts
            heading={config.relatedHeading}
            intro={config.relatedIntro}
            products={config.relatedProducts}
            fromSlug={config.slug}
            autoPhotoSrc={config.relatedAutoPhotoSrc}
          />
        ) : null}
        {beforeFaq}
        {config.faqItems.length > 0 ? (
          <PremiumProductFAQ
            title={config.faqTitle}
            intro={config.faqIntro}
            items={config.faqItems}
          />
        ) : null}
        <ProductFinalCta
          slug={config.slug}
          eyebrow={config.ctaEyebrow}
          heading={config.ctaHeading}
          subhead={config.ctaSubhead}
          quoteHref={config.quoteHref}
          quoteLabel={config.ctaQuoteLabel ?? config.quoteLabel}
          brokerHref={config.brokerHref ?? "/contact/?intent=broker"}
          secondaryCta={config.secondaryCta}
        />
      </main>
    </>
  );
}
