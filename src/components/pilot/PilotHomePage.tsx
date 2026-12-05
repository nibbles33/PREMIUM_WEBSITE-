import Header from "@/components/Header";
import CommercialIndustryExplorer from "@/components/CommercialIndustryExplorer";
import PilotAuthorityStrip from "@/components/pilot/PilotAuthorityStrip";
import PilotBreadthUniverse from "@/components/pilot/PilotBreadthUniverse";
import PilotCarrierMarquee from "@/components/pilot/PilotCarrierMarquee";
import PilotFinalCta from "@/components/pilot/PilotFinalCta";
import PilotHomeFaq from "@/components/pilot/PilotHomeFaq";
import PilotGoogleReviews from "@/components/pilot/PilotGoogleReviews";
import PilotHomeHero from "@/components/pilot/PilotHomeHero";
import PilotLocalProof from "@/components/pilot/PilotLocalProof";
import PilotPersonalFilmstrip from "@/components/pilot/PilotPersonalFilmstrip";
import PilotWhyPremium from "@/components/pilot/PilotWhyPremium";
import { fetchGooglePlaceRating } from "@/lib/google/places";
import { REVIEWS_OFFICE_FILENAME } from "@/data/photography/image-slots";
import {
  resolveImageSlot,
  resolvePublicImage,
} from "@/lib/photography/resolve-image-slot";

/**
 * Homepage Authority Concept F — Revision 2 (Premium Actual).
 * Stronger editorial composition; preserves working rails/products.
 * Team directory intentionally omitted from homepage.
 */
export default async function PilotHomePage() {
  const googleRating = await fetchGooglePlaceRating();
  const homepageHeroSrc = resolveImageSlot("H1");
  const autoCarouselSrc = resolveImageSlot("AU2");
  const reviewsPhotoSrc = resolvePublicImage(REVIEWS_OFFICE_FILENAME);

  return (
    <>
      <Header />
      <main className="wow-scope">
        <PilotHomeHero heroSrc={homepageHeroSrc} />
        <PilotAuthorityStrip googleRating={googleRating} />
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
