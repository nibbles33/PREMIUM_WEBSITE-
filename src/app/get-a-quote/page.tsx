import type { Metadata } from "next";
import Header from "@/components/Header";
import ConceptDQuote from "@/components/quote/concept-d/ConceptDQuote";
import { parseQuoteSearchParams } from "@/lib/quote/showcase";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Get a Quote | Premium Insurance Brokers",
  description:
    "Answer a few quick questions and a licensed Premium Insurance Brokers broker will follow up with options for you.",
  path: "/get-a-quote/",
});

export const dynamic = "force-dynamic";

type GetAQuotePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function firstParam(value: string | string[] | undefined): string | null {
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

export default async function GetAQuotePage({
  searchParams,
}: GetAQuotePageProps) {
  const params = await searchParams;
  const seed = parseQuoteSearchParams(params);
  const view = firstParam(params.view);

  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <ConceptDQuote seed={seed} view={view} />
      </main>
    </>
  );
}
