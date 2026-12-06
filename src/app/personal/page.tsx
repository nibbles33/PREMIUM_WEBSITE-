import type { Metadata } from "next";
import Header from "@/components/Header";
import PersonalInsurance from "@/components/PersonalInsurance";
import HubFullbleedHero from "@/components/pilot/product/HubFullbleedHero";
import TrustBar from "@/components/TrustBar";
import JsonLd from "@/components/seo/JsonLd";
import { PILOT_BROKER_HREF } from "@/data/pilot-product-shared";
import { buildPageMetadata } from "@/lib/seo";
import { webPageStructuredData } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Personal Insurance | Premium Insurance Brokers",
  description:
    "Explore personal insurance options in Windsor-Essex — auto, home, condo, tenant, specialty, and more through an independent local broker.",
  path: "/personal/",
});

const personalHubJsonLd = webPageStructuredData({
  name: "Personal Insurance | Premium Insurance Brokers",
  description:
    "Explore personal insurance options in Windsor-Essex — auto, home, condo, tenant, specialty, and more through an independent local broker.",
  path: "/personal/",
  crumbs: [
    { name: "Home", path: "/" },
    { name: "Personal", path: "/personal/" },
  ],
});

export default function PersonalHubPage() {
  return (
    <>
      <JsonLd data={personalHubJsonLd} />
      <Header />
      <main>
        <HubFullbleedHero
          slug="personal"
          headingId="personal-hub-hero-heading"
          headline="Coverage for what you drive, own, and protect"
          lead="Browse every personal line we help with in Windsor-Essex — then talk with a licensed broker about the fit for your situation."
          quoteHref="/get-a-quote/"
          quoteLabel="Get a Quote"
          brokerHref={PILOT_BROKER_HREF}
        />

        <PersonalInsurance />
        <TrustBar />
      </main>
    </>
  );
}
