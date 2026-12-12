import Header from "@/components/Header";
import PilotProductPage from "@/components/pilot/product/PilotProductPage";
import ProductHeroStatic from "@/components/pilot/product/ProductHeroStatic";
import ProductScenarios from "@/components/pilot/product/ProductScenarios";
import { getPilotPersonalConfig } from "@/data/pilot-personal-registry";
import { getLocalCommunities } from "@/data/local-communities";
import LocalCommunitiesSection from "@/components/seo/LocalCommunitiesSection";
import {
  resolveFullbleedHeroAsset,
  resolveImageSlot,
  resolvePageImageSlots,
} from "@/lib/photography/resolve-image-slot";

type PersonalProductRouteProps = {
  slug: string;
};

/** Server wrapper so image slots resolve before the client product page. */
export default function PersonalProductRoute({ slug }: PersonalProductRouteProps) {
  const slots = resolvePageImageSlots(slug);
  const hero = resolveFullbleedHeroAsset(slug);
  const config = {
    ...getPilotPersonalConfig(slug),
    ...slots,
    relatedAutoPhotoSrc: resolveImageSlot("AU2") ?? undefined,
    fullbleedHeroSrc: hero?.src,
    fullbleedHeroAlt: hero?.alt,
  };
  const communities = getLocalCommunities(slug);
  return (
    <>
      <Header />
      <ProductHeroStatic config={config} />
      <PilotProductPage
        config={config}
        skipHero
        skipHeader
        afterHero={<ProductScenarios slug={slug} />}
        beforeFaq={
          communities ? <LocalCommunitiesSection content={communities} /> : null
        }
      />
    </>
  );
}
