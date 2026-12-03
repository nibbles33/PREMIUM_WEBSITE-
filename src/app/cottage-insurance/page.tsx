import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import PersonalProductRoute from "@/components/pilot/product/PersonalProductRoute";

export const metadata: Metadata = buildPageMetadata({
  title: "Cottage Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Cottage and seasonal property insurance for Windsor-Essex — secondary homes, vacancy, water proximity, and winterization through a broker.",
  path: "/cottage-insurance/",
});

export default function CottageInsurancePage() {
  return <PersonalProductRoute slug="cottage-insurance" />;
}
