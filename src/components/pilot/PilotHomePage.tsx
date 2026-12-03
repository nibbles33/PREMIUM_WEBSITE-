import Header from "@/components/Header";
import CommercialIndustryExplorer from "@/components/CommercialIndustryExplorer";
import HomepageVisualBreak, {
  homepageBreakAfterAwards,
  homepageBreakAfterCarriers,
  homepageBreakAfterWhy,
} from "@/components/pilot/HomepageVisualBreak";
import PilotAuthorityStrip from "@/components/pilot/PilotAuthorityStrip";
import PilotBreadthUniverse from "@/components/pilot/PilotBreadthUniverse";
import PilotCarrierMarquee from "@/components/pilot/PilotCarrierMarquee";
import PilotFinalCta from "@/components/pilot/PilotFinalCta";
import PilotGoogleReviews from "@/components/pilot/PilotGoogleReviews";
import PilotHomeHero from "@/components/pilot/PilotHomeHero";
import PilotLocalProof from "@/components/pilot/PilotLocalProof";
import PilotPersonalFilmstrip from "@/components/pilot/PilotPersonalFilmstrip";
import PilotWhyPremium from "@/components/pilot/PilotWhyPremium";
import PilotWindsorOracle from "@/components/pilot/PilotWindsorOracle";
import { fetchGooglePlaceRating } from "@/lib/google/places";
import { resolveImageSlot } from "@/lib/photography/resolve-image-slot";

/**
 * Homepage Authority Concept F — Revision 2 (Premium Actual).
 * Stronger editorial composition; preserves working rails/products.
 * Team directory intentionally omitted from homepage.
 */
export default async function PilotHomePage() {
  const googleRating = await fetchGooglePlaceRating();
  const homepageHeroSrc = resolveImageSlot("H1");
  const autoCarouselSrc = resolveImageSlot("AU2");

  return (
    <>
      <Header />
      <main>
        <PilotHomeHero heroSrc={homepageHeroSrc} />
        <PilotAuthorityStrip googleRating={googleRating} />
        <PilotCarrierMarquee />
        <HomepageVisualBreak
          label="Commercial lines"
          items={homepageBreakAfterCarriers}
        />
        <PilotPersonalFilmstrip autoCarouselSrc={autoCarouselSrc} />
        <CommercialIndustryExplorer surface="homepage" />
        <PilotWhyPremium />
        <HomepageVisualBreak
          label="More coverage"
          items={homepageBreakAfterWhy}
        />
        <PilotBreadthUniverse />
        <PilotGoogleReviews ratingResult={googleRating} />
        <PilotLocalProof />
        <HomepageVisualBreak
          label="Personal and commercial"
          items={homepageBreakAfterAwards}
        />
        <PilotWindsorOracle />
        <PilotFinalCta />
      </main>
    </>
  );
}
