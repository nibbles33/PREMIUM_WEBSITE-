import type { Metadata } from "next";
import PilotAutoPage from "@/components/pilot/PilotAutoPage";
import ProductScenarios from "@/components/pilot/product/ProductScenarios";
import {
  resolveFullbleedHeroAsset,
  resolveImageSlot,
} from "@/lib/photography/resolve-image-slot";
import { buildPageMetadata } from "@/lib/seo";
import { publicPartnerCountRounded } from "@/data/partners";

export const metadata: Metadata = buildPageMetadata({
  title: "Car & Auto Insurance in Windsor, ON | Premium Insurance Brokers",
  description: `Compare car insurance in Windsor, LaSalle, Tecumseh and across Essex County with a local licensed broker. One call, ${publicPartnerCountRounded()}+ insurers, free quote.`,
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
