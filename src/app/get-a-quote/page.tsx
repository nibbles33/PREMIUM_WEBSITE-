import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Header from "@/components/Header";
import ConceptDQuote from "@/components/quote/concept-d/ConceptDQuote";
import { resolveQuoteEntry } from "@/lib/quote/entry";
import { renewalUploadsEnabled, resolveFastLaneMode } from "@/lib/quote/fastLane";
import { parseQuoteSearchParams } from "@/lib/quote/showcase";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Get a Quote | Premium Insurance Brokers",
  description:
    "Answer a few quick questions and a licensed Premium Insurance Brokers broker will follow up with options for you.",
  path: "/get-a-quote/",
});

export const dynamic = "force-dynamic";

function firstParam(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export default async function GetAQuotePage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const entry = resolveQuoteEntry({
    type: firstParam(params.type),
    product: firstParam(params.product),
    businessType: firstParam(params.businessType),
    vehicleType: firstParam(params.vehicleType),
    homeType: firstParam(params.homeType),
    occupancy: firstParam(params.occupancy),
    size: firstParam(params.size),
    vehicleBodyType: firstParam(params.vehicleBodyType),
  });
  if (entry.kind === "specialist") redirect(entry.href);

  const seed = parseQuoteSearchParams(params);
  const view = firstParam(params.view);

  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <ConceptDQuote
          seed={seed}
          view={view}
          fastLaneMode={resolveFastLaneMode()}
          uploadsEnabled={renewalUploadsEnabled()}
        />
      </main>
    </>
  );
}
