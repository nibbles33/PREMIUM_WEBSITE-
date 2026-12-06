import type { ConsiderationItem } from "@/components/LineInsurancePage";
import type { FaqItem } from "@/components/FaqAccordion";
import type { CoverageExplorerVisualConfig } from "@/types/coverage-explorer";

export type ProductCoverageItem = {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  detail: string;
  /** Richer detail panel title when set; falls back to `title`. */
  detailTitle?: string;
  /** Richer detail panel copy when set; falls back to `detail`. */
  detailDescription?: string;
  /** Hub orientation cards — link target when set (commercial hub only). */
  href?: string;
  /** Lucide display name. Resolved on the client so page data can stay on the server. */
  icon: string;
  visualEyebrow: string;
  visualCaption: string;
  visualSubcaption: string;
};

export type ProductBrokerStep = {
  id: string;
  label: string;
  detail: string;
};

export type ProductRelatedItem = {
  label: string;
  href: string;
  photoSlug: string;
};

export type ProductMiniatureAsset = {
  src: string;
  width: number;
  height: number;
  quality?: number;
  sizes?: string;
};

export type PilotProductPageLayout = "standard" | "commercial-hub";

export type ConsiderationsPresentation = "grid" | "expandable";

export type PilotProductPageConfig = {
  slug: string;
  layout?: PilotProductPageLayout;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  heroLead: string;
  heroSupporting?: string;
  /** Wraps one exact phrase inside `heroSupporting` in a crawlable internal link. */
  heroSupportingLink?: {
    phrase: string;
    href: string;
  };
  /** Remainder of a long intro, rendered under the hero. */
  introBelowHero?: string;
  /** Set by the server image-slot resolver when the owner file exists. */
  heroPhotoSrc?: string;
  /** Set when `public/images/heroes/<slug>.webp` exists. Turns on the full-bleed hero. */
  fullbleedHeroSrc?: string;
  /** Alt text stored with that hero file. */
  fullbleedHeroAlt?: string;
  /** Replaces the isometric coverage render when the owner file exists. */
  coveragePhotoSrc?: string;
  /** Owner auto photograph for related cards that used the repeated car photo. */
  relatedAutoPhotoSrc?: string;
  /**
   * When true, quote / broker / phone CTAs render directly under the H1
   * with heroLead preserved below. Used for commercial product heroes only.
   */
  heroCtasAfterHeadline?: boolean;
  photographySlug?: string;
  accentColor: string;
  quoteHref: string;
  quoteLabel: string;
  brokerHref?: string;
  secondaryCta?: { label: string; href: string };
  trustStatement: string;
  /** When false, hides the trust band below the hero. Default true. */
  showTrustBand?: boolean;
  considerations?: ConsiderationItem[];
  /** @default "grid" — static card grid for Practical Considerations. */
  considerationsPresentation?: ConsiderationsPresentation;
  coverageHeading: string;
  coverageIntro: string;
  coverageItems: ProductCoverageItem[];
  coverageExplorerLabel: string;
  miniature?: ProductMiniatureAsset | null;
  coverageExplorer?: CoverageExplorerVisualConfig | null;
  brokerSteps: ProductBrokerStep[];
  relatedHeading: string;
  relatedIntro: string;
  relatedProducts: ProductRelatedItem[];
  faqTitle: string;
  faqIntro: string;
  faqItems: FaqItem[];
  ctaEyebrow: string;
  ctaHeading: string;
  ctaSubhead: string;
  ctaQuoteLabel?: string;
  jsonLd: Record<string, unknown>;
};
