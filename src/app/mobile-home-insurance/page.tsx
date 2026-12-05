import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import PersonalProductRoute from "@/components/pilot/product/PersonalProductRoute";

export const metadata: Metadata = buildPageMetadata({
  title: "Mobile & Manufactured Home Insurance in Windsor-Essex | Premium Insurance Brokers",
  description:
    "Mobile and manufactured home insurance for Windsor-Essex — dwelling, contents, liability, and tie-down considerations explained by an independent broker.",
  path: "/mobile-home-insurance/",
});

export default function MobileHomeInsurancePage() {
  return <PersonalProductRoute slug="mobile-home-insurance" />;
}
