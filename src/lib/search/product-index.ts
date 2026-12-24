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
  "/auto-insurance/": ["car", "vehicle", "van"],
  "/trucking-insurance/": ["truck", "fleet", "trucking"],
  "/commercial-auto-insurance/": [
    "car",
    "vehicle",
    "van",
    "truck",
    "fleet",
    "commercial auto",
  ],
  "/contractors-insurance/": ["contractor", "contractors", "trades", "trade"],
  "/restaurant-insurance/": ["bar", "pub", "restaurant"],
  "/liquor-liability-insurance/": ["bar", "pub", "liquor"],
  "/fitness-gym-insurance/": ["gym", "fitness"],
  "/martial-arts-mma-insurance/": [
    "mma",
    "martial arts",
    "boxing",
    "bjj",
    "jiu jitsu",
    "karate",
    "taekwondo",
    "muay thai",
    "dojo",
  ],
  "/bar-pub-insurance/": ["bar", "pub", "tavern", "nightclub", "sports bar", "lounge"],
  "/catering-insurance/": ["catering", "caterer", "event food"],
  "/courier-delivery-insurance/": ["courier", "delivery", "last mile", "same day delivery"],
  "/vacant-building-insurance/": ["vacant", "vacant building", "unoccupied", "empty building"],
  "/contractors-equipment-insurance/": ["equipment", "excavator", "skid steer", "heavy equipment", "tools"],
  "/insulation-contractors-insurance/": ["insulation", "spray foam", "blown in insulation"],
  "/restoration-contractors-insurance/": ["restoration", "water damage", "mould remediation", "fire restoration"],
  "/tool-die-mould-insurance/": ["tool and die", "tool die", "mould maker", "mold maker", "machine shop", "cnc"],
  "/winery-brewery-distillery-insurance/": ["winery", "brewery", "distillery", "cidery", "craft beer", "vineyard"],
  "/cleaning-janitorial-insurance/": ["cleaning", "janitorial", "cleaners", "maid service", "commercial cleaning"],
  "/freight-broker-insurance/": ["freight broker", "logistics", "3pl", "freight forwarder", "cross border"],
  "/banquet-hall-insurance/": [
    "banquet",
    "banquet hall",
    "event venue",
    "wedding venue",
    "reception hall",
    "event hall",
  ],
  "/vending-machine-insurance/": ["vending", "vending machine", "micro market"],
  "/marketing-agency-insurance/": [
    "marketing",
    "advertising",
    "ad agency",
    "social media",
    "web design",
    "branding",
  ],
  "/dj-music-studio-insurance/": [
    "dj",
    "disc jockey",
    "music studio",
    "recording studio",
    "rehearsal space",
    "podcast studio",
  ],
  "/daycare-private-school-insurance/": ["daycare", "day care"],
  "/religious-organizations-insurance/": ["church", "mosque"],
  "/condominium-corporation-insurance/": ["condo board", "condominium corporation"],
  "/medical-dental-insurance/": ["dentist", "clinic", "dental"],
  "/cyber-insurance/": ["e-commerce", "ecommerce", "data breach", "cyber"],
  "/farm-insurance/": ["crop", "crops", "grain", "seed", "fertilizer", "farm"],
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

/**
 * Exact words rank above words that start with the query.
 * A query never matches the middle of a word, so "car" does not hit "daycare" or "cargo".
 * Prefix matches need at least 4 letters so "car" and "bar" stay exact-word only.
 */
function scoreAgainstWords(words: string[], query: string): number {
  let best = 0;
  words.forEach((word, index) => {
    if (word === query) {
      // A word at the start of the name outranks the same word later in the name.
      best = Math.max(best, index === 0 ? 100 : 94);
      return;
    }
    if (query.length >= 4 && word.startsWith(query)) {
      best = Math.max(best, 72);
      return;
    }
    if (query.length < 4 || word.length < 4) return;
    const distance = levenshtein(word, query);
    if (distance === 1) best = Math.max(best, 58);
    else if (distance === 2 && word.length >= 6 && query.length >= 6) {
      best = Math.max(best, 46);
    }
  });
  return best;
}

function scoreTerm(term: string, query: string): number {
  if (!query || !term) return 0;
  if (term === query) return 100;

  const words = term.split(" ").filter(Boolean);
  const queryWords = query.split(" ").filter(Boolean);
  if (queryWords.length === 0) return 0;
  if (queryWords.length === 1) return scoreAgainstWords(words, queryWords[0]);

  const used = new Set<number>();
  let weakest = 100;
  for (const piece of queryWords) {
    let matchIndex = -1;
    let matchScore = 0;
    words.forEach((word, index) => {
      if (used.has(index) || matchScore === 100) return;
      const score = scoreAgainstWords([word], piece);
      if (score > matchScore) {
        matchScore = score;
        matchIndex = index;
      }
    });
    if (matchIndex < 0) return 0;
    used.add(matchIndex);
    weakest = Math.min(weakest, matchScore);
  }
  return weakest;
}

export function searchProducts(query: string, limit = 8): ProductSearchEntry[] {
  const normalized = normalize(query);
  if (normalized.length < 2) return [];

  return PRODUCT_SEARCH_CATALOG.map((entry) => {
    const terms = [entry.name, ...entry.synonyms].map(normalize);
    let score = terms.reduce(
      (best, term) => Math.max(best, scoreTerm(term, normalized)),
      0,
    );
    const name = normalize(entry.name);
    if (
      name === `${normalized} insurance` ||
      name.startsWith(`${normalized} insurance `)
    ) {
      score = Math.max(score, 110);
    }
    return { entry, score };
  })
    .filter((item) => item.score > 0)
    .sort(
      (a, b) => b.score - a.score || a.entry.name.localeCompare(b.entry.name),
    )
    .slice(0, limit)
    .map((item) => item.entry);
}
