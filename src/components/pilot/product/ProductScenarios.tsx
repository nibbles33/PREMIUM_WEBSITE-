import { AlertTriangle } from "lucide-react";
import PremiumGoldCTA from "@/components/pilot/PremiumGoldCTA";
import ProductScenariosSwitch from "@/components/pilot/product/ProductScenariosSwitch";
import {
  scenarioEyebrow,
  scenarioPresentation,
  scenariosFor,
  type Scenario,
  type ScenarioPresentation,
} from "@/data/scenarios";

function ScenarioAnswer({
  scenario,
  presentation,
}: {
  scenario: Scenario;
  presentation: ScenarioPresentation;
}) {
  return (
    <div className="pilot-scenarios-card">
      <p className="pilot-scenarios-kicker">WHAT HAPPENS</p>
      <h3 className="pilot-scenarios-situation">{scenario.situation}</h3>
      <p className="pilot-scenarios-copy">{scenario.whatHappens}</p>
      <p className="pilot-scenarios-kicker">COVERAGE THAT MAY RESPOND</p>
      <ul className="pilot-scenarios-chips">
        {scenario.coverage.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <p className="pilot-scenarios-copy">{scenario.answer}</p>
      {scenario.watchOut ? (
        <div className="pilot-scenarios-watch">
          <AlertTriangle size={16} aria-hidden className="pilot-scenarios-watch-icon" />
          <p>
            <span className="pilot-scenarios-watch-label">Watch out: </span>
            {scenario.watchOut}
          </p>
        </div>
      ) : null}
      <PremiumGoldCTA href={presentation.href}>
        {presentation.cta}
      </PremiumGoldCTA>
      <p className="pilot-scenarios-fine">{presentation.finePrint}</p>
    </div>
  );
}

/** Renders only when this page has owner scenario copy. All answers are in the HTML. */
export default function ProductScenarios({ slug }: { slug: string }) {
  const page = scenariosFor(slug);
  if (!page) return null;

  const presentation = scenarioPresentation(slug);
  const tabs = page.scenarios.map((scenario, index) => ({
    id: `${slug}-${index + 1}`,
    icon: scenario.icon,
    situation: scenario.situation,
  }));

  return (
    <section className="pilot-scenarios" aria-labelledby={`scenarios-${slug}`}>
      <div className="pilot-scenarios-inner">
        <p className="pilot-scenarios-eyebrow">{scenarioEyebrow}</p>
        <h2 id={`scenarios-${slug}`} className="pilot-scenarios-title">
          {page.title}
        </h2>
        <p className="pilot-scenarios-subtitle">{presentation.subtitle}</p>
        <ProductScenariosSwitch tabs={tabs}>
          {page.scenarios.map((scenario, index) => (
            <ScenarioAnswer
              key={tabs[index].id}
              scenario={scenario}
              presentation={presentation}
            />
          ))}
        </ProductScenariosSwitch>
      </div>
    </section>
  );
}
