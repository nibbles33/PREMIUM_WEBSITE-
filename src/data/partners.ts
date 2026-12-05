export type PartnerLogo = {
  name: string;
  src: string;
  alt: string;
};

export type PartnerGroup = {
  id: string;
  title: string;
  description?: string;
  partners: PartnerLogo[];
};

/**
 * Homepage carrier strip, in owner order.
 * Files in `public/images/carriers/strip/` are trimmed so the mark sits on
 * the band without a white card. Alt text is the carrier name only.
 */
export const homepageCarriers: PartnerLogo[] = [
  {
    name: "Intact Insurance",
    src: "/images/carriers/strip/intact.png",
    alt: "Intact Insurance",
  },
  { name: "Aviva", src: "/images/carriers/strip/aviva.png", alt: "Aviva" },
  {
    name: "Travelers",
    src: "/images/carriers/strip/travelers.png",
    alt: "Travelers",
  },
  { name: "Chubb", src: "/images/carriers/strip/chubb.png", alt: "Chubb" },
  {
    name: "Definity",
    src: "/images/carriers/strip/definity.png",
    alt: "Definity",
  },
  {
    name: "Wawanesa Insurance",
    src: "/images/carriers/strip/wawanesa.png",
    alt: "Wawanesa Insurance",
  },
  {
    name: "Northbridge Insurance",
    src: "/images/carriers/strip/northbridge.png",
    alt: "Northbridge Insurance",
  },
  {
    name: "CAA Insurance",
    src: "/images/carriers/strip/caa.png",
    alt: "CAA Insurance",
  },
  {
    name: "Gore Mutual",
    src: "/images/carriers/strip/gore.png",
    alt: "Gore Mutual",
  },
  {
    name: "Pembridge Insurance",
    src: "/images/carriers/strip/pembridge.png",
    alt: "Pembridge Insurance",
  },
  {
    name: "Echelon Insurance",
    src: "/images/carriers/strip/echelon.png",
    alt: "Echelon Insurance",
  },
  {
    name: "Unica Insurance",
    src: "/images/carriers/strip/unica.png",
    alt: "Unica Insurance",
  },
  {
    name: "SGI Canada",
    src: "/images/carriers/strip/sgi.png",
    alt: "SGI Canada",
  },
  { name: "Optimum", src: "/images/carriers/strip/optimum.png", alt: "Optimum" },
  {
    name: "Sovereign Insurance",
    src: "/images/carriers/strip/sovereign.png",
    alt: "Sovereign Insurance",
  },
  {
    name: "Coachman Insurance",
    src: "/images/carriers/strip/coachman.png",
    alt: "Coachman Insurance",
  },
  {
    name: "Apollo Insurance",
    src: "/images/carriers/strip/apollo.png",
    alt: "Apollo Insurance",
  },
];

/**
 * Full partner set as shown on premiumib.com/partners/.
 * Each entry was visually verified against that live page.
 */
export const allPartners: PartnerLogo[] = [
  {
    name: "CAA Insurance",
    src: "/images/partners/partner-caa.png",
    alt: "CAA Insurance Company logo",
  },
  {
    name: "Intact Insurance",
    src: "/images/partners/partner-intact.jpg",
    alt: "Intact Insurance logo",
  },
  {
    name: "SGI Canada",
    src: "/images/partners/partner-sgi.jpg",
    alt: "SGI Canada logo",
  },
  {
    name: "Wawanesa Insurance",
    src: "/images/partners/partner-wawanesa.jpg",
    alt: "Wawanesa Insurance logo",
  },
  {
    name: "Northbridge Insurance",
    src: "/images/partners/partner-northbridge.jpg",
    alt: "Northbridge Insurance logo",
  },
  {
    name: "Aviva",
    src: "/images/partners/partner-aviva.jpg",
    alt: "Aviva logo",
  },
  {
    name: "Chubb",
    src: "/images/partners/partner-chubb.jpg",
    alt: "Chubb logo",
  },
  {
    name: "Gore Mutual",
    src: "/images/partners/partner-gore.jpg",
    alt: "Gore Mutual logo",
  },
  {
    name: "Echelon Insurance",
    src: "/images/partners/partner-echelon.jpg",
    alt: "Echelon Insurance logo",
  },
  {
    name: "PemBridge Insurance Company",
    src: "/images/partners/partner-pembridge.jpg",
    alt: "PemBridge Insurance Company logo",
  },
  {
    name: "Travelers",
    src: "/images/partners/partner-travelers.jpg",
    alt: "Travelers logo",
  },
  {
    name: "Unica Insurance",
    src: "/images/partners/partner-unica.png",
    alt: "Unica Insurance logo",
  },
  {
    name: "PAFCO",
    src: "/images/partners/partner-pafco.png",
    alt: "PAFCO logo",
  },
  {
    name: "Coachman Insurance Company",
    src: "/images/partners/partner-coachman.png",
    alt: "Coachman Insurance Company logo",
  },
  {
    name: "JEVCO",
    src: "/images/partners/partner-jevco.png",
    alt: "JEVCO logo",
  },
  {
    name: "Optimum",
    src: "/images/partners/partner-optimum.png",
    alt: "Optimum logo",
  },
  {
    name: "Definity",
    src: "/images/partners/partner-definity.png",
    alt: "Definity logo",
  },
  {
    name: "Apollo Insurance",
    src: "/images/partners/partner-apollo.png",
    alt: "Apollo Insurance logo",
  },
  {
    name: "Sovereign Insurance",
    src: "/images/partners/partner-sovereign.png",
    alt: "Sovereign Insurance logo",
  },
  {
    name: "Ecclesiastical",
    src: "/images/partners/partner-ecclesiastical.png",
    alt: "Ecclesiastical logo",
  },
  {
    name: "Facility Association",
    src: "/images/partners/partner-facility-association.jpg",
    alt: "Facility Association logo",
  },
  {
    name: "Premier",
    src: "/images/partners/partner-premier.jpg",
    alt: "Premier logo",
  },
  {
    name: "Beazley",
    src: "/images/partners/partner-beazley.jpg",
    alt: "Beazley logo",
  },
  {
    name: "April Canada",
    src: "/images/partners/partner-april.jpg",
    alt: "April Canada logo",
  },
  {
    name: "Cansure",
    src: "/images/partners/partner-cansure.png",
    alt: "Cansure logo",
  },
  {
    name: "Burns & Wilcox Canada",
    src: "/images/partners/partner-burns-wilcox.png",
    alt: "Burns & Wilcox Canada logo",
  },
  {
    name: "Victor",
    src: "/images/partners/partner-victor.png",
    alt: "Victor logo",
  },
  {
    name: "Forward Insurance",
    src: "/images/partners/partner-forward.png",
    alt: "Forward Insurance logo",
  },
  {
    name: "Milnco Insurance",
    src: "/images/partners/partner-milnco.jpeg",
    alt: "Milnco Insurance logo",
  },
  {
    name: "GroupOne Insurance",
    src: "/images/partners/partner-groupone.jpg",
    alt: "GroupOne Insurance logo",
  },
  {
    name: "PAL Insurance Brokers Canada Ltd.",
    src: "/images/partners/partner-pal.jpg",
    alt: "PAL Insurance Brokers Canada Ltd. logo",
  },
  {
    name: "Coast Underwriters",
    src: "/images/partners/partner-coast-underwriters.png",
    alt: "Coast Underwriters logo",
  },
  {
    name: "AM Fredericks",
    src: "/images/partners/partner-am-fredericks.jpg",
    alt: "AM Fredericks logo",
  },
  {
    name: "ABEX",
    src: "/images/partners/partner-abex.png",
    alt: "ABEX logo",
  },
  {
    name: "CHES Special Risk Inc.",
    src: "/images/partners/partner-ches-special-risk.jpg",
    alt: "CHES Special Risk Inc. logo",
  },
  {
    name: "Special Risk Insurance Managers",
    src: "/images/partners/partner-special-risk.png",
    alt: "Special Risk Insurance Managers logo",
  },
  {
    name: "Totten Group Insurance",
    src: "/images/partners/partner-totten-group.jpg",
    alt: "Totten Group Insurance logo",
  },
  {
    name: "Lions Gate Underwriting",
    src: "/images/partners/partner-lions-gate.jpg",
    alt: "Lions Gate Underwriting logo",
  },
  {
    name: "Strategic Underwriting Managers Inc.",
    src: "/images/partners/partner-sum.png",
    alt: "Strategic Underwriting Managers Inc. logo",
  },
  {
    name: "South Western Insurance Group",
    src: "/images/partners/partner-swg.png",
    alt: "South Western Insurance Group logo",
  },
  {
    name: "Unique Risk Management",
    src: "/images/partners/partner-unique-risk.png",
    alt: "Unique Risk Management logo",
  },
];

const coreMarketNames = new Set(homepageCarriers.map((p) => p.name));

/** Partner count rounded down to the nearest 5, for public "40+" style claims. */
export function publicPartnerCountRounded(step = 5): number {
  const count = getPublicPartners().length;
  if (step <= 0) return count;
  return Math.floor(count / step) * step;
}

export function carrierNetworkSentence(count = publicPartnerCountRounded()): string {
  return `Premium compares coverage across ${count}+ insurers and specialty markets, including Intact, Aviva, Travelers, Chubb, Definity and Wawanesa.`;
}

export const CARRIER_FAQ_QUESTION =
  "Which insurance companies does Premium work with?";

export function carrierFaqAnswer(count = publicPartnerCountRounded()): string {
  return `${carrierNetworkSentence(count)} See the full list on our Partners page.`;
}

/**
 * Public Partners directory — one unified collection (no Core vs Markets split).
 * Deduplicates by partner name while preserving allPartners order.
 */
export function getPublicPartners(): PartnerLogo[] {
  const seen = new Set<string>();
  const partners: PartnerLogo[] = [];
  for (const partner of allPartners) {
    if (seen.has(partner.name)) continue;
    seen.add(partner.name);
    partners.push(partner);
  }
  return partners;
}

/**
 * @deprecated Prefer getPublicPartners() for visitor-facing UI.
 * Kept for any internal tooling that still needs the curated/marquee split.
 */
export function getPartnerGroups(): PartnerGroup[] {
  const core = allPartners.filter((p) => coreMarketNames.has(p.name));
  const additional = allPartners.filter((p) => !coreMarketNames.has(p.name));

  return [
    {
      id: "core-markets",
      title: "Core Markets",
      description:
        "Major personal and commercial insurers we regularly place business with across Ontario.",
      partners: core,
    },
    {
      id: "our-markets",
      title: "Our Markets",
      description:
        "Additional insurers, specialty underwriters, and program partners in our broker network.",
      partners: additional,
    },
  ];
}
