"use client";

import PilotProductPage from "@/components/pilot/product/PilotProductPage";
import { getPilotCommercialConfig } from "@/data/pilot-commercial-registry";

type PilotCommercialPageProps = {
  slug: string;
  heroPhotoSrc?: string;
  coveragePhotoSrc?: string;
  relatedAutoPhotoSrc?: string;
  fullbleedHeroSrc?: string;
};

export default function PilotCommercialPage({
  slug,
  heroPhotoSrc,
  coveragePhotoSrc,
  relatedAutoPhotoSrc,
  fullbleedHeroSrc,
}: PilotCommercialPageProps) {
  const config = getPilotCommercialConfig(slug);
  return (
    <PilotProductPage
      config={{
        ...config,
        heroPhotoSrc,
        coveragePhotoSrc,
        relatedAutoPhotoSrc,
        fullbleedHeroSrc,
      }}
    />
  );
}
