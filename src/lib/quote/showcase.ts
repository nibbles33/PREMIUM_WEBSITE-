import {
  CATEGORY_FROM_TYPE,
  CATEGORY_LABELS,
  type QuoteCategory,
  type QuoteUrlParams,
} from "./types";

/**
 * Visual identity for the quote showroom.
 * The quote engine still only accepts auto, home, business, commercial auto, and farm.
 * Life, group benefits, and travel stay specialist inquiries — they are not submitted
 * through the property-and-casualty quote flow.
 */

export type ShowcaseProduct = {
  id: QuoteCategory;
  label: string;
  index: string;
  kicker: string;
  headline: string;
  lede: string;
  image: string;
  alt: string;
  /** object-position for wide desktop crops */
  desktopPosition: string;
  /** object-position for tall mobile crops */
  mobilePosition: string;
};

export type SpecialistKind = "life" | "group" | "travel";

export type SpecialistRoute = {
  kind: SpecialistKind;
  kicker: string;
  headline: string;
  lede: string;
  image: string;
  alt: string;
  desktopPosition: string;
  mobilePosition: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
};

export type QuoteSessionSeed = {
  category: QuoteCategory | null;
  urlParams: QuoteUrlParams;
  specialist: SpecialistRoute | null;
};

const PHONE_DISPLAY = "226-782-6000";

export const QUOTE_PHONE_DISPLAY = PHONE_DISPLAY;
export const QUOTE_PHONE_HREF = "tel:+12267826000";

export const SHOWCASE_PRODUCTS: readonly ShowcaseProduct[] = [
  {
    id: "auto",
    label: CATEGORY_LABELS.auto,
    index: "01",
    kicker: "Personal auto",
    headline: "Confidence, in motion.",
    lede: "Cars, SUVs, pickups, and vans — quoted with a broker, not a call centre.",
    image: "/images/photography/personal/auto-insurance.webp",
    alt: "SUV driving through a quiet suburban neighbourhood",
    desktopPosition: "72% 62%",
    mobilePosition: "78% 48%",
  },
  {
    id: "home",
    label: CATEGORY_LABELS.home,
    index: "02",
    kicker: "Home",
    headline: "Where the day begins.",
    lede: "Home, condo, tenant, and landlord coverage for the place you actually live.",
    image: "/images/photography/personal/home-insurance.webp",
    alt: "Family walking from their car toward their suburban home with groceries",
    desktopPosition: "68% 42%",
    mobilePosition: "74% 36%",
  },
  {
    id: "business",
    label: CATEGORY_LABELS.business,
    index: "03",
    kicker: "Business",
    headline: "Ambition, properly insured.",
    lede: "From a one-person practice to a floor that does not sit still.",
    image: "/images/photography/commercial/commercial-insurance.webp",
    alt: "Diverse business owners reviewing plans in a modern commercial workspace",
    desktopPosition: "64% 46%",
    mobilePosition: "58% 32%",
  },
  {
    id: "commercialAuto",
    label: CATEGORY_LABELS.commercialAuto,
    index: "04",
    kicker: "Commercial auto",
    headline: "Built for the haul.",
    lede: "Vans, trucks, and the routes your customers count on.",
    image: "/images/photography/commercial/trucking-insurance.webp",
    alt: "Semi-trailer truck on a rural highway",
    desktopPosition: "48% 58%",
    mobilePosition: "42% 46%",
  },
  {
    id: "farm",
    label: CATEGORY_LABELS.farm,
    index: "05",
    kicker: "Farm",
    headline: "The long light over the field.",
    lede: "Farm operations, equipment, and the season you cannot pause.",
    image: "/images/photography/commercial/agriculture.webp",
    alt: "Cornfield, red barn with grain silos, and tractor working a field at golden hour",
    desktopPosition: "46% 58%",
    mobilePosition: "42% 40%",
  },
] as const;

export const OPENING_PRODUCT_ID: QuoteCategory = "auto";

export const CHOOSER_COPY = {
  kicker: "Get a quote",
  headline: "What are you protecting?",
  lede: "Choose a line. The room changes with it.",
} as const;

/** Verified homepage authority facts. Do not add statistics. */
export const SHOWCASE_TRUST = {
  affiliation:
    "RIBO-licensed independent brokerage. A division of Oracle RMS. Windsor-Essex.",
  authority: "2,700+ clients · 31+ years combined experience",
  homeAuthority: "2,400+ homes covered through Premium",
  afterSubmit:
    "A licensed broker reviews what you send and follows up. Nothing is bound online.",
  privacyHref: "/privacy-policy/",
} as const;

export const SHOWCASE_CARRIERS = [
  {
    name: "Intact Insurance",
    src: "/images/carriers/carrier-intact.jpg",
    alt: "Intact Insurance logo",
  },
  {
    name: "Aviva",
    src: "/images/carriers/carrier-aviva.jpg",
    alt: "Aviva logo",
  },
  {
    name: "Wawanesa Insurance",
    src: "/images/carriers/carrier-wawanesa.jpg",
    alt: "Wawanesa Insurance logo",
  },
  {
    name: "Northbridge Insurance",
    src: "/images/carriers/carrier-northbridge.jpg",
    alt: "Northbridge Insurance logo",
  },
  {
    name: "Chubb",
    src: "/images/carriers/carrier-chubb.jpg",
    alt: "Chubb logo",
  },
  {
    name: "CAA Insurance",
    src: "/images/carriers/carrier-caa.png",
    alt: "CAA Insurance Company logo",
  },
] as const;

const LIFE_SPECIALIST: SpecialistRoute = {
  kind: "life",
  kicker: "Life insurance",
  headline: "A conversation, not a form.",
  lede: "Life and disability advice comes from licensed life professionals through Oracle. Premium coordinates the introduction. It is separate from this property and casualty quote.",
  image: "/images/photography/personal/life-insurance.webp",
  alt: "Family gathered together on a sofa at home",
  desktopPosition: "62% 48%",
  mobilePosition: "68% 36%",
  primaryHref: "/contact/?inquiry=life",
  primaryLabel: "Start a life inquiry",
  secondaryHref: "/life-insurance/",
  secondaryLabel: "Read about life insurance",
};

const GROUP_SPECIALIST: SpecialistRoute = {
  kind: "group",
  kicker: "Group benefits",
  headline: "Benefits, arranged properly.",
  lede: "Group life, disability, health, dental, and vision are coordinated for employers and associations. They are not part of the property and casualty quote.",
  image: "/images/photography/personal/group-benefits.webp",
  alt: "Colleagues in conversation in a bright modern workplace",
  desktopPosition: "70% 46%",
  mobilePosition: "72% 34%",
  primaryHref: "/contact/?intent=broker",
  primaryLabel: "Talk to a broker",
  secondaryHref: "/group-benefits/",
  secondaryLabel: "View group benefits",
};

const TRAVEL_SPECIALIST: SpecialistRoute = {
  kind: "travel",
  kicker: "Travel",
  headline: "Before you leave.",
  lede: "Travel coverage depends on destination, health, and trip cost. There is no online travel quote — a broker walks through it with you.",
  image: "/images/photography/personal/travel-insurance.webp",
  alt: "Traveller with luggage walking through an airport toward a departure gate",
  desktopPosition: "42% 50%",
  mobilePosition: "38% 42%",
  primaryHref: "/contact/?intent=broker",
  primaryLabel: "Talk to a broker about travel",
  secondaryHref: "/travel-insurance/",
  secondaryLabel: "Read about travel insurance",
};

const SPECIALIST_BY_PRODUCT: Record<string, SpecialistRoute> = {
  "life-insurance": LIFE_SPECIALIST,
  "term-life-insurance": LIFE_SPECIALIST,
  "whole-life-insurance": LIFE_SPECIALIST,
  "universal-life-insurance": LIFE_SPECIALIST,
  "disability-insurance": LIFE_SPECIALIST,
  "group-benefits": GROUP_SPECIALIST,
  "travel-insurance": TRAVEL_SPECIALIST,
};

export const SPECIALIST_LINKS = [
  {
    label: "Life insurance",
    href: LIFE_SPECIALIST.primaryHref,
    note: "Specialist inquiry",
  },
  {
    label: "Group benefits",
    href: "/group-benefits/",
    note: "Separate from this quote",
  },
  {
    label: "Travel",
    href: "/travel-insurance/",
    note: "Broker conversation",
  },
] as const;

function firstParam(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export function getShowcaseProduct(id: QuoteCategory): ShowcaseProduct {
  const product = SHOWCASE_PRODUCTS.find((item) => item.id === id);
  if (!product) return SHOWCASE_PRODUCTS[0];
  return product;
}

export function parseQuoteSearchParams(
  sp: Record<string, string | string[] | undefined>,
): QuoteSessionSeed {
  const type = firstParam(sp.type);
  const product = firstParam(sp.product);
  const category = type ? (CATEGORY_FROM_TYPE[type] ?? null) : null;
  const urlParams: QuoteUrlParams = {
    type,
    businessType: firstParam(sp.businessType),
    vehicleType: firstParam(sp.vehicleType),
    homeType: firstParam(sp.homeType),
    occupancy: firstParam(sp.occupancy),
    size: firstParam(sp.size),
    vehicleBodyType: firstParam(sp.vehicleBodyType),
  };
  const specialist =
    category || !product ? null : (SPECIALIST_BY_PRODUCT[product] ?? null);
  return { category, urlParams, specialist };
}
