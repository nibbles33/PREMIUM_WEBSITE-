"use client";

import PilotProductPage from "@/components/pilot/product/PilotProductPage";
import { getPilotPersonalConfig } from "@/data/pilot-personal-registry";

type PilotPersonalPageProps = {
  slug: string;
  heroPhotoSrc?: string;
  coveragePhotoSrc?: string;
};

export default function PilotPersonalPage({
  slug,
  heroPhotoSrc,
  coveragePhotoSrc,
}: PilotPersonalPageProps) {
  const config = getPilotPersonalConfig(slug);
  return (
    <PilotProductPage
      config={{ ...config, heroPhotoSrc, coveragePhotoSrc }}
    />
  );
}
