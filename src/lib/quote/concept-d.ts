import type { QuoteCategory } from "./types";

/**
 * Concept D photography. These files are the approved WebPs.
 * Product masters are 1586×992 (farm 1585×992). Opening panels are 1122×1402.
 * They are displayed as supplied — not upscaled or recompressed.
 */

export type ConceptProduct = {
  id: QuoteCategory;
  index: string;
  name: string;
  kicker: string;
  headline: string;
  lede: string;
  life: string;
  detail: string;
  image: string;
  alt: string;
  desktopPosition: string;
  mobilePosition: string;
};

export const CONCEPT_PRODUCTS: readonly ConceptProduct[] = [
  {
    id: "auto",
    index: "01",
    name: "Auto",
    kicker: "Personal auto",
    headline: "Confidence, in motion.",
    lede: "Cars, SUVs, pickups and vans — quoted with a broker, not a call centre.",
    life: "New car? Better coverage?",
    detail: "Just bought · New driver · Renewal coming up",
    image: "/images/quote/quote-auto.webp",
    alt: "A dark SUV driving a winding autumn road",
    desktopPosition: "68% 58%",
    mobilePosition: "72% 52%",
  },
  {
    id: "home",
    index: "02",
    name: "Home & Property",
    kicker: "Home",
    headline: "Where the day begins.",
    lede: "Home, condo, tenant, and landlord coverage for the place you actually live.",
    life: "Protect the place you call home.",
    detail: "Homeowner · Condo · Tenant · Landlord",
    image: "/images/quote/quote-home.webp",
    alt: "A brick and stone house with a lit entrance and a broad lawn",
    desktopPosition: "72% 42%",
    mobilePosition: "64% 38%",
  },
  {
    id: "business",
    index: "03",
    name: "Business",
    kicker: "Business",
    headline: "Ambition, properly insured.",
    lede: "From a one-person practice to a floor that does not sit still.",
    life: "Starting, growing or protecting your business.",
    detail: "Owners, shops, and commercial operations",
    image: "/images/quote/quote-business.webp",
    alt: "Two people reviewing drawings on a workbench inside a commercial facility",
    desktopPosition: "58% 46%",
    mobilePosition: "52% 40%",
  },
  {
    id: "commercialAuto",
    index: "04",
    name: "Commercial Auto",
    kicker: "Commercial auto",
    headline: "Built for the haul.",
    lede: "Vans, trucks, and the routes your customers count on.",
    life: "Keep your business moving.",
    detail: "Work vans · Trucks · Fleets",
    image: "/images/quote/quote-commercial-auto.webp",
    alt: "A dark tractor-trailer on an open highway at sunset",
    desktopPosition: "64% 48%",
    mobilePosition: "70% 46%",
  },
  {
    id: "farm",
    index: "05",
    name: "Farm",
    kicker: "Farm",
    headline: "The long light over the field.",
    lede: "Farm operations, equipment, and the season you cannot pause.",
    life: "Protect generations of hard work.",
    detail: "Land, equipment, and the working season",
    image: "/images/quote/quote-farm.webp",
    alt: "A tractor working a field at sunset, with a barn and silos behind it",
    desktopPosition: "62% 46%",
    mobilePosition: "68% 42%",
  },
] as const;

export function getConceptProduct(id: QuoteCategory): ConceptProduct {
  return CONCEPT_PRODUCTS.find((item) => item.id === id) ?? CONCEPT_PRODUCTS[0];
}

export const OPENING_IMAGES = {
  renewal: {
    src: "/images/quote/quote-opening-renewal.webp",
    alt: "A stone house at dusk with warm light in the windows",
    desktopPosition: "50% 46%",
    mobilePosition: "54% 38%",
  },
  fresh: {
    src: "/images/quote/quote-opening-new.webp",
    alt: "A silver SUV on a country road at sunset",
    desktopPosition: "50% 64%",
    mobilePosition: "48% 58%",
  },
} as const;

/** Answers that mean the visitor already has a policy. "new" is starting fresh. */
export const INSURED_FAST_LANE = new Set(["switching", "renewing"]);

export const FAST_LANE_CATEGORIES = [
  { id: "unsure", label: "Not sure" },
  { id: "multiple", label: "Multiple policies" },
  { id: "auto", label: "Auto" },
  { id: "home", label: "Home" },
  { id: "business", label: "Business" },
  { id: "commercialAuto", label: "Commercial Auto" },
  { id: "farm", label: "Farm" },
] as const;

export type FastLaneCategoryId = (typeof FAST_LANE_CATEGORIES)[number]["id"];

export const FAST_LANE_WINDOWS = [
  { id: "unsure", label: "Not sure" },
  { id: "this-month", label: "This month" },
  { id: "30-days", label: "Within 30 days" },
  { id: "1-3-months", label: "1–3 months" },
] as const;

export const NEUTRAL_CONFIRMATION = {
  headline: "Thanks.",
  lede: "This preview did not choose a single product photograph.",
};
