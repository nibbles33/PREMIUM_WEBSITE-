import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import PersonalProductRoute from "@/components/pilot/product/PersonalProductRoute";

export const metadata: Metadata = buildPageMetadata({
  title: "Travel Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Travel insurance guidance for Windsor-Essex travellers — emergency medical, trip cancellation, and travel-related risks explained by an independent broker.",
  path: "/travel-insurance/",
});

export default function TravelInsurancePage() {
  return <PersonalProductRoute slug="travel-insurance" />;
}
