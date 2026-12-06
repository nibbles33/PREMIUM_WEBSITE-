import {
  CATEGORY_FROM_TYPE,
  type QuoteCategory,
  type QuoteUrlParams,
} from "./types";

/** Life and disability inquiries. Group benefits and travel are broker conversations. */
export const SPECIALIST_PRODUCT_HREFS: Record<string, string> = {
  "life-insurance": "/contact/?inquiry=life",
  "term-life-insurance": "/contact/?inquiry=life",
  "whole-life-insurance": "/contact/?inquiry=life",
  "universal-life-insurance": "/contact/?inquiry=life",
  "disability-insurance": "/contact/?inquiry=life",
  "group-benefits": "/contact/?intent=broker",
  "travel-insurance": "/contact/?intent=broker",
};

export type QuoteEntryInput = QuoteUrlParams & {
  product?: string | null;
};

export type QuoteEntry =
  | { kind: "flow"; category: QuoteCategory; urlParams: QuoteUrlParams }
  | { kind: "specialist"; href: string }
  | { kind: "picker" };

function clean(value: string | null | undefined): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

/** type opens a quote line. Without a known type, specialist products leave the form. */
export function resolveQuoteEntry(input: QuoteEntryInput): QuoteEntry {
  const urlParams: QuoteUrlParams = {
    type: clean(input.type),
    businessType: clean(input.businessType),
    vehicleType: clean(input.vehicleType),
    homeType: clean(input.homeType),
    occupancy: clean(input.occupancy),
    size: clean(input.size),
    vehicleBodyType: clean(input.vehicleBodyType),
  };
  const category = urlParams.type
    ? (CATEGORY_FROM_TYPE[urlParams.type] ?? null)
    : null;
  if (category) {
    return { kind: "flow", category, urlParams };
  }
  const product = clean(input.product);
  if (product && SPECIALIST_PRODUCT_HREFS[product]) {
    return { kind: "specialist", href: SPECIALIST_PRODUCT_HREFS[product] };
  }
  return { kind: "picker" };
}
