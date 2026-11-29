import type { Metadata } from "next";
import Header from "@/components/Header";
import SignatureQuote from "@/components/quote/signature/SignatureQuote";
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

export default async function GetAQuotePage({
  searchParams,
}: GetAQuotePageProps) {
  const seed = parseQuoteSearchParams(await searchParams);

  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <SignatureQuote seed={seed} />
      </main>
    </>
  );
}
