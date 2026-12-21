import type { Metadata } from "next";
import Header from "@/components/Header";
import PilotProductPage from "@/components/pilot/product/PilotProductPage";
import ProductHeroStatic from "@/components/pilot/product/ProductHeroStatic";
import ProductScenarios from "@/components/pilot/product/ProductScenarios";
import { getPilotCommercialConfig } from "@/data/pilot-commercial-registry";
import {
  resolveFullbleedHeroAsset,
  resolveImageSlot,
  resolvePageImageSlots,
} from "@/lib/photography/resolve-image-slot";
import { industryPages } from "@/data/commercial-industries";
import { getProductPage } from "@/data/product-pages";
import { buildPageMetadata } from "@/lib/seo";
import { guidesLinkingTo } from "@/data/guides";
import RelatedGuidesSection from "@/components/seo/RelatedGuidesSection";
import WindsorEssexBusinessSection from "@/components/seo/WindsorEssexBusinessSection";

const hubMetadata: Metadata = buildPageMetadata({
  title: "Commercial & Business Insurance in Windsor, ON | Premium Insurance Brokers",
  description:
    "Business insurance for Windsor-Essex companies: liability, property, commercial auto, trucking, contractors and more. A local licensed broker compares 40+ insurers for you.",
  path: "/commercial-insurance/",
});

const bondingMetadata: Metadata = buildPageMetadata({
  title: "Surety & Bonding Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Bid, performance, and payment bonds for Windsor-Essex contractors, plus licence and permit bonds. Learn how surety bonds work with a local broker.",
  path: "/bonding-insurance/",
});

const farmMetadata: Metadata = buildPageMetadata({
  title: "Farm Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Farm insurance for Windsor-Essex and Essex County operations — farm property, machinery, liability, and livestock through an independent broker.",
  path: "/farm-insurance/",
});

const greenhouseMetadata: Metadata = buildPageMetadata({
  title:
    "Greenhouse & Nursery Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Greenhouse and nursery insurance for Leamington, Essex County, and Windsor-Essex operations — structures, equipment, stock treatment, and liability through an independent broker.",
  path: "/greenhouse-agribusiness-insurance/",
});

const livestockMetadata: Metadata = buildPageMetadata({
  title:
    "Livestock & Animal Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Livestock and animal insurance questions for Windsor-Essex farms — named perils, scheduling, mortality limitations, and how animals fit a farm package review.",
  path: "/livestock-insurance/",
});

const farmEquipmentMetadata: Metadata = buildPageMetadata({
  title:
    "Farm Equipment Coverage in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Farm equipment and machinery coverage for Windsor-Essex operations — scheduled implements, transit considerations, and the line between field equipment and licensed road vehicles.",
  path: "/farm-equipment-insurance/",
});

function metadataForSlug(slug: string): Metadata {
  if (slug === "commercial-insurance") return hubMetadata;
  if (slug === "bonding-insurance") return bondingMetadata;
  if (slug === "farm-insurance") return farmMetadata;
  if (slug === "greenhouse-agribusiness-insurance") return greenhouseMetadata;
  if (slug === "livestock-insurance") return livestockMetadata;
  if (slug === "farm-equipment-insurance") return farmEquipmentMetadata;

  const industry = industryPages.find((page) => page.slug === slug);
  if (industry) {
    return buildPageMetadata({
      title: industry.metaTitle,
      description: industry.metaDescription,
      path: `/${slug}/`,
    });
  }

  const product = getProductPage(slug);
  if (product) {
    return buildPageMetadata({
      title: product.metaTitle,
      description: product.metaDescription,
      path: `/${slug}/`,
    });
  }

  throw new Error(`Unknown pilot commercial page slug: ${slug}`);
}

export function createPilotCommercialPageExports(slug: string) {
  const metadata = metadataForSlug(slug);

  function Page() {
    const slots = resolvePageImageSlots(slug);
    const relatedAutoPhotoSrc = resolveImageSlot("AU2") ?? undefined;
    // New pages can borrow a related page's full-bleed photo (photographySlug)
    // until their own public/images/heroes/<slug>.webp is added.
    const borrowedSlug = getProductPage(slug)?.photographySlug;
    const hero =
      resolveFullbleedHeroAsset(slug) ??
      (borrowedSlug && borrowedSlug !== slug
        ? resolveFullbleedHeroAsset(borrowedSlug)
        : null);
    const config = {
      ...getPilotCommercialConfig(slug),
      ...slots,
      relatedAutoPhotoSrc,
      fullbleedHeroSrc: hero?.src,
      fullbleedHeroAlt: hero?.alt,
    };
    return (
      <>
        <Header />
        <ProductHeroStatic config={config} />
        <PilotProductPage
          config={config}
          skipHero
          skipHeader
          afterHero={<ProductScenarios slug={slug} />}
          beforeFaq={
            <>
              {slug === "commercial-insurance" ? (
                <WindsorEssexBusinessSection />
              ) : null}
              <RelatedGuidesSection guides={guidesLinkingTo(`/${slug}/`)} />
            </>
          }
        />
      </>
    );
  }

  return { metadata, default: Page };
}
