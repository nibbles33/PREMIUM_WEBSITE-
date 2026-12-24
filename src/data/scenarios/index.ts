import batch1 from "./batch1.json";
import batch2 from "./batch2.json";
import batch3 from "./batch3.json";
import batch4 from "./batch4.json";
import batch5 from "./batch5.json";
import batch6 from "./batch6.json";
import batch7 from "./batch7.json";
import batch8 from "./batch8.json";
import batch9 from "./batch9.json";
import batch10 from "./batch10.json";
import batch11 from "./batch11.json";
import { SPECIALIST_PRODUCT_HREFS } from "@/lib/quote/entry";

export type Scenario = {
  icon: string;
  situation: string;
  whatHappens: string;
  coverage: string[];
  answer: string;
  watchOut: string | null;
};

export type ScenarioPage = {
  title: string;
  scenarios: Scenario[];
};

type ScenarioFile = {
  eyebrow: string;
  subtitle: string;
  finePrint: string;
  cta: string;
  pages: Record<string, ScenarioPage>;
};

const data = {
  ...batch1,
  pages: {
    ...batch1.pages,
    ...batch2.pages,
    ...batch3,
    ...batch4,
    ...batch5,
    ...batch6,
    ...batch7,
    ...batch8,
    ...batch9,
    ...batch10,
    ...batch11,
  },
} as ScenarioFile;

export const scenarioEyebrow = data.eyebrow;

const PERSONAL_SCENARIO_SLUGS = new Set([
  "home-insurance",
  "auto-insurance",
  "condo-insurance",
  "tenant-insurance",
  "landlord-insurance",
  "cottage-insurance",
  "boat-insurance",
  "motorcycle-insurance",
  "mobile-home-insurance",
  "personal-umbrella-insurance",
  "home-sharing-insurance",
  "group-home-auto-insurance",
  "travel-insurance",
]);

const LIFE_SCENARIO_SLUGS = new Set([
  "life-insurance",
  "term-life-insurance",
  "whole-life-insurance",
  "universal-life-insurance",
  "disability-insurance",
  "group-benefits",
]);

const PERSONAL_SUBTITLE =
  "Pick a situation. A broker matches the coverage to your situation.";
const LIFE_SUBTITLE =
  "Pick a situation. A licensed specialist can walk you through the options.";
const LIFE_CTA = "Start an inquiry";
const LIFE_FINE_PRINT =
  "Product availability and underwriting depend on the insurer. This isn't financial advice.";

export type ScenarioPresentation = {
  subtitle: string;
  cta: string;
  finePrint: string;
  href: string;
};

export function scenarioPresentation(slug: string): ScenarioPresentation {
  if (LIFE_SCENARIO_SLUGS.has(slug)) {
    return {
      subtitle: LIFE_SUBTITLE,
      cta: LIFE_CTA,
      finePrint: LIFE_FINE_PRINT,
      href: SPECIALIST_PRODUCT_HREFS[slug] ?? "/contact/?inquiry=life",
    };
  }
  if (PERSONAL_SCENARIO_SLUGS.has(slug)) {
    return {
      subtitle: PERSONAL_SUBTITLE,
      cta: data.cta,
      finePrint: data.finePrint,
      href: `/contact/?intent=broker&topic=${slug}`,
    };
  }
  return {
    subtitle: data.subtitle,
    cta: data.cta,
    finePrint: data.finePrint,
    href: `/contact/?intent=broker&topic=${slug}`,
  };
}

export function scenariosFor(slug: string): ScenarioPage | null {
  return data.pages[slug] ?? null;
}
