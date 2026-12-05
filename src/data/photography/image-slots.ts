/**
 * Owner image slots for the Dec 3 visual pass.
 *
 * Drop each file in `public/images/` using the filename below (WebP, 1600px
 * wide minimum, ratio as noted). This file is the only place a filename is
 * declared. Layout components read a resolved URL and do not name the file.
 *
 * TODO: until the file exists, pages keep their current photograph or
 * isometric "What's covered" render. Do not add a broken image.
 *
 * No filename was assigned for term life coverage or builders & developers
 * coverage. Those isometric renders stay until the owner names a file.
 * Commercial auto coverage uses the same rule: CA1 is the hero only.
 */

export type ImageSlotId =
  | "H1"
  | "CA1"
  | "PH1"
  | "AU1"
  | "AU2"
  | "HM1"
  | "HM2"
  | "CO1"
  | "LL1"
  | "RS1"
  | "MF1"
  | "WH1"
  | "RT1"
  | "GH1"
  | "FM1"
  | "BD1"
  | "PL1"
  | "MO1"
  | "BT1"
  | "CT1"
  | "AB1"
  | "TM1"
  | "CL1";

export type ImageSlot = {
  id: ImageSlotId;
  filename: string;
  usedOn: string;
  ratio: "16:10" | "4:3" | "16:9";
};

export const IMAGE_SLOTS: Record<ImageSlotId, ImageSlot> = {
  H1: {
    id: "H1",
    filename: "hero-commercial-windsor.webp",
    usedOn: "Homepage hero",
    ratio: "16:10",
  },
  CA1: {
    id: "CA1",
    filename: "commercial-auto-windsor.webp",
    usedOn: "Commercial auto hero",
    ratio: "4:3",
  },
  PH1: {
    id: "PH1",
    filename: "plumbing-hvac-tech.webp",
    usedOn: "Plumbing and HVAC hero",
    ratio: "4:3",
  },
  AU1: {
    id: "AU1",
    filename: "auto-windsor-drive.webp",
    usedOn: "Auto hero",
    ratio: "4:3",
  },
  AU2: {
    id: "AU2",
    filename: "auto-carousel-street.webp",
    usedOn: "Personal carousel",
    ratio: "4:3",
  },
  HM1: {
    id: "HM1",
    filename: "home-windsor-autumn.webp",
    usedOn: "Home hero",
    ratio: "4:3",
  },
  HM2: {
    id: "HM2",
    filename: "home-coverage-exterior.webp",
    usedOn: "Home coverage panel",
    ratio: "4:3",
  },
  CO1: {
    id: "CO1",
    filename: "condo-exterior.webp",
    usedOn: "Condo coverage",
    ratio: "4:3",
  },
  LL1: {
    id: "LL1",
    filename: "landlord-building-exterior.webp",
    usedOn: "Landlord coverage",
    ratio: "4:3",
  },
  RS1: {
    id: "RS1",
    filename: "restaurant-dining-room.webp",
    usedOn: "Restaurant coverage",
    ratio: "4:3",
  },
  MF1: {
    id: "MF1",
    filename: "manufacturing-plant-floor.webp",
    usedOn: "Manufacturing coverage",
    ratio: "4:3",
  },
  WH1: {
    id: "WH1",
    filename: "warehouse-racking-interior.webp",
    usedOn: "Warehousing coverage",
    ratio: "4:3",
  },
  RT1: {
    id: "RT1",
    filename: "retail-storefront.webp",
    usedOn: "Retail coverage",
    ratio: "4:3",
  },
  GH1: {
    id: "GH1",
    filename: "greenhouse-interior.webp",
    usedOn: "Greenhouse coverage",
    ratio: "4:3",
  },
  FM1: {
    id: "FM1",
    filename: "farm-barn-essex.webp",
    usedOn: "Farm coverage",
    ratio: "4:3",
  },
  BD1: {
    id: "BD1",
    filename: "surety-site-meeting.webp",
    usedOn: "Bonding coverage",
    ratio: "4:3",
  },
  PL1: {
    id: "PL1",
    filename: "pollution-site-remediation.webp",
    usedOn: "Pollution coverage",
    ratio: "4:3",
  },
  MO1: {
    id: "MO1",
    filename: "motorcycle-windsor-ride.webp",
    usedOn: "Motorcycle coverage",
    ratio: "4:3",
  },
  BT1: {
    id: "BT1",
    filename: "boat-lake-erie.webp",
    usedOn: "Boat coverage",
    ratio: "4:3",
  },
  CT1: {
    id: "CT1",
    filename: "cottage-exterior.webp",
    usedOn: "Cottage coverage",
    ratio: "4:3",
  },
  AB1: {
    id: "AB1",
    filename: "office-dougall-ave.webp",
    usedOn: "About page",
    ratio: "4:3",
  },
  TM1: {
    id: "TM1",
    filename: "team-office.webp",
    usedOn: "Team hero",
    ratio: "16:9",
  },
  CL1: {
    id: "CL1",
    filename: "claims-calm-local.webp",
    usedOn: "Claims",
    ratio: "16:9",
  },
};

/** Homepage reviews photograph. Not a coverage slot. */
export const REVIEWS_OFFICE_FILENAME = "reviews-office.webp";

/** Saved for a later placement. Do not render yet. */
export const SPARE_WORKSITE_FILENAME = "spare-worksite-arrival.webp";

export type PageImageSlotMapping = {
  hero?: ImageSlotId;
  coverage?: ImageSlotId;
};

/** Product routes whose hero or coverage panel swaps when the file exists. */
export const PAGE_IMAGE_SLOTS: Record<string, PageImageSlotMapping> = {
  "commercial-auto-insurance": { hero: "CA1" },
  "plumbing-hvac-insurance": { hero: "PH1" },
  "home-insurance": { hero: "HM1", coverage: "HM2" },
  "condo-insurance": { coverage: "CO1" },
  "landlord-insurance": { coverage: "LL1" },
  "restaurant-insurance": { coverage: "RS1" },
  "manufacturing-insurance": { coverage: "MF1" },
  "warehousing-insurance": { coverage: "WH1" },
  "retail-insurance": { coverage: "RT1" },
  "greenhouse-agribusiness-insurance": { coverage: "GH1" },
  "farm-insurance": { coverage: "FM1" },
  "bonding-insurance": { coverage: "BD1" },
  "pollution-liability-insurance": { coverage: "PL1" },
  "motorcycle-insurance": { coverage: "MO1" },
  "boat-insurance": { coverage: "BT1" },
  "cottage-insurance": { coverage: "CT1" },
};
