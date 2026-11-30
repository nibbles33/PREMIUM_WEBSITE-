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
  { id: "7-days", label: "Within 7 days" },
  { id: "30-days", label: "Within 30 days" },
  { id: "60-days", label: "Within 60 days" },
  { id: "90-days", label: "Within 90 days" },
  { id: "over-90", label: "More than 90 days" },
  { id: "unsure", label: "Not sure" },
] as const;

/**
 * Copy switch only. Defaults to the demonstration wording.
 * Turning this off does not enable uploads, submissions, CRM records, or email.
 * Fast Lane never calls the quote API in either state.
 * "We've received your request." is not in this table. That sentence is reserved
 * for QuoteConfirmation after a verified backend success.
 */
export const QUOTE_PREVIEW_MODE = true;

export const CONFIRM_STEPS = [
  {
    title: "We review your information.",
    detail: "A licensed broker reads what you chose to share.",
  },
  {
    title: "We explore suitable insurance options.",
    detail: "We compare what the insurers we work with can offer.",
  },
  {
    title: "You decide how to proceed.",
    detail: "Nothing is bound or changed without your approval.",
  },
] as const;

const CUSTOMER_COPY = {
  lede: "Tell us how to reach you. A policy file is optional.",
  ledeNotice: null,
  uploadHelper: "No documents handy? You can still request a callback.",
  submitNote: "Nothing is bound online.",
  fileLimit: "You can attach up to 3 files.",
  inviteNote: "Your answers so far stay in this browser either way.",
  confirmBadge: null,
  confirmSecondary: "Nothing is bound online.",
} as const;

const PREVIEW_COPY = {
  lede: "Tell us how to reach you. A policy file is optional.",
  ledeNotice: "This preview keeps everything in the browser and does not send it.",
  uploadHelper:
    "No documents handy? You can still continue. Files stay in this browser and are not uploaded.",
  submitNote:
    "Preview only. Choosing this button does not send your name, phone, or files.",
  fileLimit: "You can attach up to 3 files in this preview.",
  inviteNote:
    "Your answers so far stay in this browser either way. Demo only — nothing is uploaded in this preview.",
  confirmBadge: "Preview — not submitted",
  confirmSecondary:
    "This is a preview. Nothing was sent, and a broker has not received this request.",
} as const;

export function fastLaneCopy() {
  return QUOTE_PREVIEW_MODE ? PREVIEW_COPY : CUSTOMER_COPY;
}

/** Preview and the copy-off state both refuse to claim the request was received. */
export function fastLaneHeadline(firstName: string): string {
  return `Thanks, ${firstName}. You're all set.`;
}

export type QuoteStage = "opening" | "showroom" | "guided" | "fastlane" | "specialist";

/**
 * URL rules for /get-a-quote/:
 * - view=renewal always opens Renewal Fast Lane, including when type is set.
 * - A recognized type next to view=renewal preselects that category chip.
 *   vehicle → Auto, home → Home, business → Business,
 *   commercial-vehicles → Commercial Auto, farm → Farm.
 *   Any other type leaves Not sure.
 * - Without view=renewal, a recognized type opens that guided flow.
 * - view=showroom opens the showroom when no product type is present.
 * - product= life, group benefits, or travel opens the specialist handoff
 *   when type is absent. type wins over product.
 */
export function resolveQuoteStage(
  view: string | null,
  hasCategory: boolean,
  hasSpecialist: boolean,
): QuoteStage {
  if (view === "renewal") return "fastlane";
  if (hasCategory) return "guided";
  if (view === "showroom") return "showroom";
  if (hasSpecialist) return "specialist";
  return "opening";
}

/** 10 digits, or 11 digits beginning with 1. Displayed as 519-555-0100. */
export function formatPhone(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  const national =
    digits.length >= 11 && digits.startsWith("1") ? digits.slice(1, 11) : digits.slice(0, 10);
  const area = national.slice(0, 3);
  const prefix = national.slice(3, 6);
  const line = national.slice(6, 10);
  if (national.length <= 3) return area;
  if (national.length <= 6) return `${area}-${prefix}`;
  return `${area}-${prefix}-${line}`;
}

export function isValidPhone(raw: string): boolean {
  const digits = raw.replace(/\D/g, "");
  if (digits.length === 10) return true;
  return digits.length === 11 && digits.startsWith("1");
}

export function confirmationPhoto(category: FastLaneCategoryId) {
  if (
    category === "auto" ||
    category === "home" ||
    category === "business" ||
    category === "commercialAuto" ||
    category === "farm"
  ) {
    const product = getConceptProduct(category);
    return {
      src: product.image,
      alt: product.alt,
      desktop: product.desktopPosition,
      mobile: product.mobilePosition,
    };
  }
  return {
    src: OPENING_IMAGES.renewal.src,
    alt: OPENING_IMAGES.renewal.alt,
    desktop: OPENING_IMAGES.renewal.desktopPosition,
    mobile: OPENING_IMAGES.renewal.mobilePosition,
  };
}
