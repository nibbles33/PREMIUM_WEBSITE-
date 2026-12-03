import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import PersonalProductRoute from "@/components/pilot/product/PersonalProductRoute";

export const metadata: Metadata = buildPageMetadata({
  title: "Home & Ride Sharing Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Home, car, and ride-sharing insurance guidance for Windsor-Essex — how personal policies interact with Airbnb, Turo, and platform use, explained by a broker.",
  path: "/home-sharing-insurance/",
});

export default function HomeSharingInsurancePage() {
  return <PersonalProductRoute slug="home-sharing-insurance" />;
}
