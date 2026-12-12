import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { publicPartnerCountRounded } from "@/data/partners";
import PersonalProductRoute from "@/components/pilot/product/PersonalProductRoute";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Insurance in Windsor, ON | Premium Insurance Brokers",
  description: `Compare home insurance in Windsor and across Essex County. A local licensed broker shops ${publicPartnerCountRounded()}+ insurers and explains water and sewer backup options. Free quote.`,
  path: "/home-insurance/",
});

export default function HomeInsurancePage() {
  return <PersonalProductRoute slug="home-insurance" />;
}
