import type { Metadata } from "next";
import PilotAutoPage from "@/components/pilot/PilotAutoPage";
import ProductScenarios from "@/components/pilot/product/ProductScenarios";
import {
  resolveFullbleedHeroAsset,
  resolveImageSlot,
} from "@/lib/photography/resolve-image-slot";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Car & Auto Insurance in Windsor | Premium Insurance Brokers",
  description:
    "Windsor car and auto insurance from an independent Ontario broker. Liability, DCPD, accident benefits, and optional collision and comprehensive.",
  path: "/auto-insurance/",
});

export default function AutoInsurancePage() {
  const hero = resolveFullbleedHeroAsset("auto-insurance");
  return (
    <PilotAutoPage
      heroSrc={hero?.src ?? resolveImageSlot("AU1")}
      heroAlt={hero?.alt}
      afterHero={<ProductScenarios slug="auto-insurance" />}
    />
  );
}
