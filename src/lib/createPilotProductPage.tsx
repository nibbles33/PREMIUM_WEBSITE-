import type { Metadata } from "next";
import PilotProductPage from "@/components/pilot/product/PilotProductPage";
import {
  resolveFullbleedHeroAsset,
  resolveImageSlot,
  resolvePageImageSlots,
} from "@/lib/photography/resolve-image-slot";
import { buildPageMetadata } from "@/lib/seo";
import type { PilotProductPageConfig } from "@/types/pilot-product";

export function createPilotProductPageExports(config: PilotProductPageConfig) {
  const metadata: Metadata = buildPageMetadata({
    title: config.metaTitle,
    description: config.metaDescription,
    path: `/${config.slug}/`,
  });

  function Page() {
    const slots = resolvePageImageSlots(config.slug);
    const relatedAutoPhotoSrc = resolveImageSlot("AU2") ?? undefined;
    const hero = resolveFullbleedHeroAsset(config.slug);
    return (
      <PilotProductPage
        config={{
          ...config,
          ...slots,
          relatedAutoPhotoSrc,
          fullbleedHeroSrc: hero?.src,
          fullbleedHeroAlt: hero?.alt,
        }}
      />
    );
  }

  return { metadata, default: Page };
}
