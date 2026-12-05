import PilotPersonalPage from "@/components/pilot/product/PilotPersonalPage";
import {
  resolveFullbleedHero,
  resolveImageSlot,
  resolvePageImageSlots,
} from "@/lib/photography/resolve-image-slot";

type PersonalProductRouteProps = {
  slug: string;
};

/** Server wrapper so image slots resolve before the client product page. */
export default function PersonalProductRoute({ slug }: PersonalProductRouteProps) {
  const slots = resolvePageImageSlots(slug);
  return (
    <PilotPersonalPage
      slug={slug}
      {...slots}
      relatedAutoPhotoSrc={resolveImageSlot("AU2") ?? undefined}
      fullbleedHeroSrc={resolveFullbleedHero(slug) ?? undefined}
    />
  );
}
