import { agricultureNavHub, agricultureNavLinks } from "@/data/nav-agriculture";
import { businessNavCategories, businessNavHub } from "@/data/nav-business";
import { lifeInsuranceNavHub, lifeInsuranceNavLinks } from "@/data/nav-life";
import { personalNavGroups, personalNavHub } from "@/data/nav-personal";
import { getPhotographyBySlug, photographyPlacements } from "@/data/photography";

export const HERO_EYEBROW = {
  farm: "FARM & AGRIBUSINESS · ONTARIO",
  life: "LIFE & BENEFITS · ONTARIO",
  personal: "PERSONAL INSURANCE · ONTARIO",
  commercial: "COMMERCIAL INSURANCE · ONTARIO",
} as const;

function hrefSlug(href: string): string {
  return href.replace(/^\/+|\/+$/g, "");
}

/** Farm products sit under Business in the menu, and the eyebrow is still farm. */
const FARM_SLUGS = new Set<string>([
  hrefSlug(agricultureNavHub.href),
  ...agricultureNavLinks.map((link) => hrefSlug(link.href)),
]);

const LIFE_SLUGS = new Set<string>([
  hrefSlug(lifeInsuranceNavHub.href),
  ...lifeInsuranceNavLinks.map((link) => hrefSlug(link.href)),
]);

const PERSONAL_SLUGS = new Set<string>([
  hrefSlug(personalNavHub.href),
  ...personalNavGroups.flatMap((group) => group.links.map((link) => hrefSlug(link.href))),
]);

const COMMERCIAL_SLUGS = new Set<string>([
  hrefSlug(businessNavHub.href),
  ...businessNavCategories.flatMap((category) =>
    category.links.map((link) => hrefSlug(link.href)),
  ),
]);

export function heroEyebrow(slug: string): string {
  if (FARM_SLUGS.has(slug)) return HERO_EYEBROW.farm;
  if (LIFE_SLUGS.has(slug)) return HERO_EYEBROW.life;
  if (PERSONAL_SLUGS.has(slug)) return HERO_EYEBROW.personal;
  if (COMMERCIAL_SLUGS.has(slug)) return HERO_EYEBROW.commercial;
  return HERO_EYEBROW.commercial;
}

const HUB_IMAGE_ALT: Record<string, string> = {
  personal:
    "Tree-lined residential street at sunset, with parked cars and brick houses",
};

export function heroImageAlt(slug: string, headline: string): string {
  const direct = getPhotographyBySlug(slug)?.alt?.trim();
  if (direct) return direct;
  const byRoute = photographyPlacements.find((placement) => placement.route === `/${slug}/`);
  const routed = byRoute?.alt?.trim();
  if (routed) return routed;
  return HUB_IMAGE_ALT[slug] || headline;
}
