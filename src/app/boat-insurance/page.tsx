import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import PersonalProductRoute from "@/components/pilot/product/PersonalProductRoute";

export const metadata: Metadata = buildPageMetadata({
  title: "Boat Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Boat and watercraft insurance for Windsor-Essex — hull coverage, liability, equipment, and navigation territory explained by an independent broker.",
  path: "/boat-insurance/",
});

export default function BoatInsurancePage() {
  return <PersonalProductRoute slug="boat-insurance" />;
}
