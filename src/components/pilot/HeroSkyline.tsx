import Image from "next/image";
import layout from "../../../public/images/hero-skyline/layout.json";

const GROUND_LINE = layout.groundLinePctFromTop;

const DIMENSIONS: Record<string, { width: number; height: number }> = {
  "building-a0.webp": { width: 209, height: 976 },
  "building-a1.webp": { width: 218, height: 828 },
  "building-a2.webp": { width: 293, height: 827 },
  "building-a3.webp": { width: 167, height: 539 },
  "building-a4.webp": { width: 117, height: 486 },
  "building-a5.webp": { width: 171, height: 459 },
  "building-a6.webp": { width: 204, height: 535 },
  "building-b0.webp": { width: 212, height: 1006 },
  "building-b1.webp": { width: 184, height: 702 },
  "building-b2.webp": { width: 134, height: 504 },
  "building-b3.webp": { width: 175, height: 501 },
  "building-b4.webp": { width: 140, height: 488 },
  "building-b5.webp": { width: 185, height: 638 },
  "building-b6.webp": { width: 139, height: 446 },
};

/**
 * Homepage skyline. Buildings rise once from behind the ground line.
 * Reduced motion and the mobile front row are handled in CSS so the
 * first paint and the settled frame share one DOM.
 */
export default function HeroSkyline() {
  return (
    <div className="skyline-scene pointer-events-none absolute inset-0" aria-hidden>
      <Image
        src="/images/hero-skyline/sky-plate.webp"
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-center"
      />
      <div
        className="skyline-clip"
        style={{ height: `${GROUND_LINE}%` }}
      >
        {layout.buildings.map((building) => {
          const size = DIMENSIONS[building.file];
          const heightPct = (building.heightPctOfHero / GROUND_LINE) * 100;
          const bottomPct = (-building.groundOffsetPct / GROUND_LINE) * 100;
          return (
            <span
              key={building.file}
              className={`skyline-building ${
                building.layer === "back" ? "skyline-building--back" : ""
              }`}
              style={{
                left: `${building.centerXPct}%`,
                height: `${heightPct}%`,
                bottom: `${bottomPct}%`,
                animationDelay: `${building.delayMs}ms`,
                filter: `brightness(${building.brightness}) blur(${building.blurPx}px)`,
              }}
            >
              <Image
                src={`/images/hero-skyline/${building.file}`}
                alt=""
                width={size.width}
                height={size.height}
                unoptimized
                className="h-full w-auto max-w-none"
              />
            </span>
          );
        })}
      </div>
      <div className="skyline-haze" />
      <div className="skyline-mobile-veil" />
    </div>
  );
}
