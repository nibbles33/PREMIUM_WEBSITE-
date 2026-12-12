import { homepageFaqItems } from "@/data/homepage-faq";
import { openingHoursSpecification } from "@/data/business-hours";
import { ESSEX_COUNTY_COMMUNITY_NAMES } from "@/data/local-communities";
import { HOMEPAGE_AUTHORITY } from "@/data/homepage-authority";
import { SITE_ORIGIN } from "@/lib/seo";
import { businessNavCategories } from "@/data/nav-business";
import { agricultureNavLinks } from "@/data/nav-agriculture";
import { personalNavGroups } from "@/data/nav-personal";
import type { FaqItem } from "@/components/FaqAccordion";

/** Verified brokerage identity for structured data — matches customer-facing NAP. */
export const BROKERAGE_NAME = "Premium Insurance Brokers";
export const BROKERAGE_PHONE_E164 = "+1-226-782-6000";
export const BROKERAGE_PHONE_DISPLAY = "226-782-6000";
export const BROKERAGE_STREET = "3063 Dougall Ave";
export const BROKERAGE_LOCALITY = "Windsor";
export const BROKERAGE_REGION = "ON";
export const BROKERAGE_POSTAL = "N9E 1S3";
export const BROKERAGE_COUNTRY = "CA";
export const PARENT_ORG_NAME = "Oracle RMS";

const SOCIAL_PROFILES = [
  "https://www.facebook.com/premiumibwindsor",
  "https://www.instagram.com/premiuminsurancebrokers",
] as const;

/** Google Maps listing for the verified Google Business Profile (by Place ID). */
const GOOGLE_MAPS_URL = `https://www.google.com/maps/place/?q=place_id:${HOMEPAGE_AUTHORITY.google.placeId}`;

/** Region plus each Windsor-Essex community, as schema.org places. */
function serviceAreas() {
  return [
    { "@type": "AdministrativeArea", name: "Windsor-Essex" },
    ...ESSEX_COUNTY_COMMUNITY_NAMES.map((name) => ({
      "@type": "City",
      name: `${name}, Ontario`,
    })),
    { "@type": "AdministrativeArea", name: "Ontario" },
  ];
}

export type BreadcrumbCrumb = {
  name: string;
  path: string;
};

function absoluteUrl(path: string): string {
  if (path === "/") return `${SITE_ORIGIN}/`;
  const normalized = path.endsWith("/") ? path : `${path}/`;
  return `${SITE_ORIGIN}${normalized}`;
}

/** LocalBusiness representing Premium as an insurance brokerage (not InsuranceAgency). */
export function brokerageLocalBusiness() {
  return {
    "@type": "LocalBusiness",
    "@id": `${SITE_ORIGIN}/#brokerage`,
    name: BROKERAGE_NAME,
    description:
      "Independent insurance brokerage serving Windsor-Essex, Ontario — personal, commercial, and specialty coverage through licensed local brokers.",
    url: absoluteUrl("/"),
    telephone: BROKERAGE_PHONE_E164,
    address: {
      "@type": "PostalAddress",
      streetAddress: BROKERAGE_STREET,
      addressLocality: BROKERAGE_LOCALITY,
      addressRegion: BROKERAGE_REGION,
      postalCode: BROKERAGE_POSTAL,
      addressCountry: BROKERAGE_COUNTRY,
    },
    areaServed: serviceAreas(),
    openingHoursSpecification: openingHoursSpecification(),
    hasMap: GOOGLE_MAPS_URL,
    parentOrganization: {
      "@type": "Organization",
      name: PARENT_ORG_NAME,
    },
    sameAs: [...SOCIAL_PROFILES],
  };
}

/**
 * Compact provider node for Service schema — same LocalBusiness identity,
 * without repeating full NAP when nested under Service.provider.
 */
export function brokerageProvider() {
  return {
    "@type": "LocalBusiness",
    "@id": `${SITE_ORIGIN}/#brokerage`,
    name: BROKERAGE_NAME,
    telephone: BROKERAGE_PHONE_E164,
    address: {
      "@type": "PostalAddress",
      streetAddress: BROKERAGE_STREET,
      addressLocality: BROKERAGE_LOCALITY,
      addressRegion: BROKERAGE_REGION,
      postalCode: BROKERAGE_POSTAL,
      addressCountry: BROKERAGE_COUNTRY,
    },
    url: absoluteUrl("/"),
    parentOrganization: {
      "@type": "Organization",
      name: PARENT_ORG_NAME,
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_ORIGIN}/#website`,
    name: BROKERAGE_NAME,
    url: absoluteUrl("/"),
    publisher: { "@id": `${SITE_ORIGIN}/#brokerage` },
    inLanguage: "en-CA",
  };
}

export function homepageStructuredData() {
  const faq = faqPageSchema(
    homepageFaqItems().map(({ question, answer }) => ({ question, answer })),
  );
  return {
    "@context": "https://schema.org",
    "@graph": [
      brokerageLocalBusiness(),
      websiteSchema(),
      ...(faq ? [faq] : []),
    ],
  };
}

export function breadcrumbList(crumbs: BreadcrumbCrumb[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export function faqPageSchema(items: FaqItem[]) {
  const valid = items.filter(
    (item) => item.question?.trim() && item.answer?.trim(),
  );
  if (valid.length === 0) return null;

  return {
    "@type": "FAQPage",
    mainEntity: valid.map((item) => ({
      "@type": "Question",
      name: item.question.trim(),
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer.trim(),
      },
    })),
  };
}

type NavKind = "personal" | "commercial" | "agriculture" | "other";

function findPersonalLabel(slugPath: string): string | null {
  for (const group of personalNavGroups) {
    for (const link of group.links) {
      if (link.href === slugPath) return link.label;
    }
  }
  return null;
}

function findCommercialCluster(
  slugPath: string,
): { clusterTitle: string; label: string } | null {
  for (const cluster of businessNavCategories) {
    for (const link of cluster.links) {
      if (link.href === slugPath) {
        return { clusterTitle: cluster.title, label: link.label };
      }
    }
  }
  return null;
}

function findAgricultureLabel(slugPath: string): string | null {
  for (const link of agricultureNavLinks) {
    if (link.href === slugPath) return link.label;
  }
  return null;
}

/**
 * Build breadcrumb crumbs from real IA (nav hubs + mega-menu clusters).
 * Returns null when hierarchy is ambiguous (no fake breadcrumbs).
 */
export function breadcrumbsForProductSlug(
  slug: string,
  serviceName: string,
  kind: NavKind,
): BreadcrumbCrumb[] | null {
  const path = `/${slug}/`;

  if (kind === "personal") {
    const label = findPersonalLabel(path) ?? serviceName;
    return [
      { name: "Home", path: "/" },
      { name: "Personal", path: "/personal/" },
      { name: label, path },
    ];
  }

  if (kind === "commercial") {
    if (slug === "commercial-insurance") {
      return [
        { name: "Home", path: "/" },
        { name: "Business", path: "/commercial-insurance/" },
      ];
    }

    // Real IA is hub → product (cluster titles are nav groupings, not pages).
    const hit = findCommercialCluster(path);
    const label = hit?.label ?? serviceName;
    return [
      { name: "Home", path: "/" },
      { name: "Business", path: "/commercial-insurance/" },
      { name: label, path },
    ];
  }

  if (kind === "agriculture") {
    if (slug === "agriculture") {
      return [
        { name: "Home", path: "/" },
        { name: "Agriculture", path: "/agriculture/" },
      ];
    }

    const label = findAgricultureLabel(path) ?? serviceName;
    return [
      { name: "Home", path: "/" },
      { name: "Agriculture", path: "/agriculture/" },
      { name: label, path },
    ];
  }

  return null;
}

/** Dual service area for commercial pages that serve Windsor-Essex and Ontario. */
export const AREA_SERVED_WINDSOR_ESSEX_AND_ONTARIO = [
  { "@type": "AdministrativeArea", name: "Windsor-Essex" },
  { "@type": "AdministrativeArea", name: "Ontario" },
] as const;

export const AREA_SERVED_WINDSOR_ESSEX = {
  "@type": "AdministrativeArea",
  name: "Windsor-Essex",
} as const;

export function serviceStructuredData(input: {
  serviceName: string;
  description: string;
  slug: string;
  kind: NavKind;
  faqItems?: FaqItem[];
}) {
  const areaServed =
    input.kind === "commercial"
      ? [...AREA_SERVED_WINDSOR_ESSEX_AND_ONTARIO]
      : input.kind === "agriculture"
        ? [...AREA_SERVED_WINDSOR_ESSEX_AND_ONTARIO]
        : AREA_SERVED_WINDSOR_ESSEX;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "Service",
      name: input.serviceName,
      description: input.description,
      provider: brokerageProvider(),
      areaServed,
      serviceType: input.serviceName,
      url: absoluteUrl(`/${input.slug}/`),
    },
  ];

  const crumbs = breadcrumbsForProductSlug(
    input.slug,
    input.serviceName,
    input.kind,
  );
  if (crumbs) {
    graph.push(breadcrumbList(crumbs));
  }

  if (input.faqItems?.length) {
    const faq = faqPageSchema(input.faqItems);
    if (faq) graph.push(faq);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function contactPageStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Premium Insurance Brokers",
    url: absoluteUrl("/contact/"),
    mainEntity: { "@id": `${SITE_ORIGIN}/#brokerage` },
    about: brokerageLocalBusiness(),
  };
}

export function webPageStructuredData(input: {
  name: string;
  description: string;
  path: string;
  crumbs?: BreadcrumbCrumb[];
  faqItems?: FaqItem[];
}) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      name: input.name,
      description: input.description,
      url: absoluteUrl(input.path),
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      about: { "@id": `${SITE_ORIGIN}/#brokerage` },
    },
  ];
  if (input.crumbs?.length) {
    graph.push(breadcrumbList(input.crumbs));
  }
  if (input.faqItems?.length) {
    const faq = faqPageSchema(input.faqItems);
    if (faq) graph.push(faq);
  }
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

export function collectionPageStructuredData(input: {
  name: string;
  description: string;
  path: string;
  crumbs?: BreadcrumbCrumb[];
  itemListElement?: { name: string; path: string }[];
}) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "CollectionPage",
      name: input.name,
      description: input.description,
      url: absoluteUrl(input.path),
      isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      about: { "@id": `${SITE_ORIGIN}/#brokerage` },
    },
  ];
  if (input.crumbs?.length) {
    graph.push(breadcrumbList(input.crumbs));
  }
  if (input.itemListElement?.length) {
    graph.push({
      "@type": "ItemList",
      itemListElement: input.itemListElement.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    });
  }
  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

/** Article + breadcrumb + FAQ graph for a commercial insurance guide. */
export function guideStructuredData(input: {
  slug: string;
  title: string;
  description: string;
  datePublished: string;
  dateModified: string;
  faqs: FaqItem[];
}) {
  const path = `/guides/${input.slug}/`;
  const faq = faqPageSchema(input.faqs);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "@id": `${absoluteUrl(path)}#article`,
        headline: input.title,
        description: input.description,
        url: absoluteUrl(path),
        mainEntityOfPage: absoluteUrl(path),
        datePublished: input.datePublished,
        dateModified: input.dateModified,
        inLanguage: "en-CA",
        author: { "@id": `${SITE_ORIGIN}/#brokerage` },
        publisher: { "@id": `${SITE_ORIGIN}/#brokerage` },
        isPartOf: { "@id": `${SITE_ORIGIN}/#website` },
      },
      brokerageLocalBusiness(),
      breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Guides", path: "/guides/" },
        { name: input.title, path },
      ]),
      ...(faq ? [faq] : []),
    ],
  };
}
