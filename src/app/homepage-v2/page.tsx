import Header from "@/components/Header";
import CommercialIndustryExplorer from "@/components/CommercialIndustryExplorer";
import PilotAuthorityStrip from "@/components/pilot/PilotAuthorityStrip";
import PilotBreadthUniverse from "@/components/pilot/PilotBreadthUniverse";
import PilotCarrierMarquee from "@/components/pilot/PilotCarrierMarquee";
import PilotFinalCta from "@/components/pilot/PilotFinalCta";
import PilotHomeFaq from "@/components/pilot/PilotHomeFaq";
import PilotGoogleReviews from "@/components/pilot/PilotGoogleReviews";
import PremiumHero from "@/components/PremiumHero";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PilotLocalProof from "@/components/pilot/PilotLocalProof";
import PilotPersonalFilmstrip from "@/components/pilot/PilotPersonalFilmstrip";
import PilotWhyPremium from "@/components/pilot/PilotWhyPremium";
import { fetchGooglePlaceRating } from "@/lib/google/places";
import { REVIEWS_OFFICE_FILENAME } from "@/data/photography/image-slots";
import {
  resolveImageSlot,
  resolvePublicImage,
} from "@/lib/photography/resolve-image-slot";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Premium Insurance | Homepage preview",
  robots: { index: false, follow: false },
};
export default async function PreviewPage() {
  if (
    process.env.NODE_ENV !== "development" &&
    process.env.VERCEL_ENV !== "preview"
  )
    notFound();
  const googleRating = await fetchGooglePlaceRating();
  const autoCarouselSrc = resolveImageSlot("AU2");
  const reviewsPhotoSrc = resolvePublicImage(REVIEWS_OFFICE_FILENAME);

  return (
    <>
      <Header />
      <main className="wow-scope">
        <PremiumHero />
        <PilotAuthorityStrip ratingResult={googleRating} />
        <PilotCarrierMarquee />
        <PilotPersonalFilmstrip autoCarouselSrc={autoCarouselSrc} />
        <CommercialIndustryExplorer surface="homepage" />
        <PilotWhyPremium />
        <PilotBreadthUniverse autoCarouselSrc={autoCarouselSrc} />
        <PilotGoogleReviews
          ratingResult={googleRating}
          photoSrc={reviewsPhotoSrc}
        />
        <PilotLocalProof />
        <PilotHomeFaq />
        <PilotFinalCta />
      </main>
    </>
  );
}
