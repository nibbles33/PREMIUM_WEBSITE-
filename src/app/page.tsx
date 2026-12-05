import type { Metadata } from "next";
import PilotHomePage from "@/components/pilot/PilotHomePage";
import JsonLd from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo";
import { homepageStructuredData } from "@/lib/seo/structured-data";

export const metadata: Metadata = buildPageMetadata({
  title: "Insurance Brokers in Windsor & Across Ontario | Premium Insurance Brokers",
  description:
    "Windsor-based insurance brokers protecting businesses and families across Ontario. Compare 40+ insurers with a local, licensed broker.",
  path: "/",
  ogTitle: "Insurance Brokers in Windsor & Across Ontario | Premium Insurance Brokers",
  ogDescription:
    "Windsor-based insurance brokers protecting businesses and families across Ontario. Compare 40+ insurers with a local, licensed broker.",
});

export default function Home() {
  return (
    <>
      <JsonLd data={homepageStructuredData()} />
      <PilotHomePage />
    </>
  );
}
