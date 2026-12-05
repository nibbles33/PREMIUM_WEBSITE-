import { businessCoverageLinks, businessNavCategories } from "@/data/nav-business";
import { lifeInsuranceNavLinks } from "@/data/nav-life";
import { personalNavGroups } from "@/data/nav-personal";

export type ProductSearchLine = "Business" | "Personal" | "Life";

export type ProductSearchEntry = {
  name: string;
  href: string;
  line: ProductSearchLine;
  synonyms: string[];
};

const SYNONYMS: Record<string, string[]> = {
  "/roofing-contractors-insurance/": ["roofer", "roofers", "roofing"],
  "/landscaping-snow-removal-insurance/": [
    "snow plow",
    "snow plowing",
    "snowplow",
    "plowing",
    "snow removal",
  ],
  "/dump-truck-insurance/": ["dump truck", "dumptruck"],
  "/landlord-insurance/": ["rental property", "tenant in my house", "landlord"],
  "/home-sharing-insurance/": ["airbnb", "uber", "ride share", "rideshare"],
  "/auto-insurance/": ["car", "vehicle"],
  "/trucking-insurance/": ["truck", "fleet", "trucking"],
  "/commercial-auto-insurance/": ["truck", "fleet", "commercial auto"],
  "/contractors-insurance/": ["contractor", "contractors", "trades", "trade"],
  "/restaurant-insurance/": ["bar", "pub", "restaurant"],
  "/liquor-liability-insurance/": ["bar", "pub", "liquor"],
  "/fitness-gym-insurance/": ["gym", "fitness"],
  "/daycare-private-school-insurance/": ["daycare", "day care"],
  "/religious-organizations-insurance/": ["church", "mosque"],
  "/condominium-corporation-insurance/": ["condo board", "condominium corporation"],
  "/medical-dental-insurance/": ["dentist", "clinic", "dental"],
  "/cyber-insurance/": ["e-commerce", "ecommerce", "data breach", "cyber"],
};

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function levenshtein(a: string, b: string): number {
  if (Math.abs(a.length - b.length) > 2) return 3;
  const row = Array.from({ length: a.length + 1 }, (_, index) => index);
  for (let j = 1; j <= b.length; j += 1) {
    let previous = row[0];
    row[0] = j;
    for (let i = 1; i <= a.length; i += 1) {
      const current = row[i];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      row[i] = Math.min(previous + cost, row[i] + 1, row[i - 1] + 1);
      previous = current;
    }
  }
  return row[a.length];
}

function buildCatalog(): ProductSearchEntry[] {
  const seen = new Set<string>();
  const entries: ProductSearchEntry[] = [];
  const add = (name: string, href: string, line: ProductSearchLine) => {
    if (seen.has(href)) return;
    seen.add(href);
    entries.push({ name, href, line, synonyms: SYNONYMS[href] ?? [] });
  };

  for (const category of businessNavCategories) {
    for (const link of category.links) add(link.label, link.href, "Business");
  }
  for (const link of businessCoverageLinks) add(link.label, link.href, "Business");
  for (const group of personalNavGroups) {
    for (const link of group.links) add(link.label, link.href, "Personal");
  }
  for (const link of lifeInsuranceNavLinks) add(link.label, link.href, "Life");
  add("Commercial Insurance", "/commercial-insurance/", "Business");
  add("Personal Insurance", "/personal/", "Personal");
  add("Life Insurance", "/life-insurance/", "Life");
  return entries;
}

export const PRODUCT_SEARCH_CATALOG = buildCatalog();

function scoreTerm(term: string, query: string): number {
  if (!query || !term) return 0;
  if (term === query) return 100;
  if (term.startsWith(query)) return 86;
  if (term.includes(query)) return 78;
  if (query.length >= 5 && term.includes(query.slice(0, query.length - 1))) return 64;

  const queryWords = query.split(" ");
  if (queryWords.length > 1 && queryWords.every((word) => term.includes(word))) {
    return 82;
  }

  let best = 0;
  for (const word of term.split(" ")) {
    if (word.length < 4 || query.length < 4) continue;
    const distance = levenshtein(word, queryWords[0] ?? query);
    if (distance === 1) best = Math.max(best, 70);
    else if (distance === 2 && word.length >= 6) best = Math.max(best, 56);
  }
  return best;
}

export function searchProducts(query: string, limit = 8): ProductSearchEntry[] {
  const normalized = normalize(query);
  if (normalized.length < 2) return [];

  return PRODUCT_SEARCH_CATALOG.map((entry) => {
    const terms = [entry.name, ...entry.synonyms].map(normalize);
    const score = terms.reduce(
      (best, term) => Math.max(best, scoreTerm(term, normalized)),
      0,
    );
    return { entry, score };
  })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name),
    )
    .slice(0, limit)
    .map((item) => item.entry);
}
