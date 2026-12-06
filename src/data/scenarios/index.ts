import batch1 from "./batch1.json";
import batch2 from "./batch2.json";
import batch3 from "./batch3.json";
import batch4 from "./batch4.json";
import batch5 from "./batch5.json";
import batch6 from "./batch6.json";
import batch7 from "./batch7.json";
import batch8 from "./batch8.json";
import batch9 from "./batch9.json";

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
  },
} as ScenarioFile;

export const scenarioEyebrow = data.eyebrow;
export const scenarioSubtitle = data.subtitle;
export const scenarioFinePrint = data.finePrint;
export const scenarioCta = data.cta;

export function scenariosFor(slug: string): ScenarioPage | null {
  return data.pages[slug] ?? null;
}
