import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import PersonalProductRoute from "@/components/pilot/product/PersonalProductRoute";

export const metadata: Metadata = buildPageMetadata({
  title: "Motorcycle Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Motorcycle insurance for Windsor-Essex riders — Ontario liability, physical damage, and seasonal use, explained by an independent brokerage.",
  path: "/motorcycle-insurance/",
});

export default function MotorcycleInsurancePage() {
  return <PersonalProductRoute slug="motorcycle-insurance" />;
}
