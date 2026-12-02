import Image from "next/image";
import Link from "next/link";
import MarkedPhotoSlot from "@/components/pilot/MarkedPhotoSlot";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
  getPageHeroPhotography,
  getPhotographyBySlug,
  getPhotographySlugFromHref,
  photographyPlacements,
} from "@/data/photography";

type IndustryCard = {
  label: string;
  href: string;
  description: string;
};

/**
 * One line each, copied from existing meta descriptions and homepage
 * commercial presentation. No new coverage claims.
 */
const INDUSTRY_CARDS: IndustryCard[] = [
  {
    label: "Commercial Auto / Fleet",
    href: "/commercial-auto-insurance/",
    description:
      "Commercial auto insurance for Windsor-Essex fleets and business vehicles.",
  },
  {
    label: "Trucking",
    href: "/trucking-insurance/",
    description:
      "Ontario trucking insurance for motor carriers, owner-operators, and fleets.",
  },
  {
    label: "Contractors",
    href: "/contractors-insurance/",
    description:
      "General liability, tools, bonds, and project coverage for contractors and trades.",
  },
  {
    label: "Manufacturing",
    href: "/manufacturing-insurance/",
    description:
      "Production facilities, warehousing, licensed cannabis production, and industrial coverage.",
  },
  {
    label: "Commercial Property",
    href: "/commercial-property-insurance/",
    description:
      "Buildings, contents, tenant improvements, and business interruption.",
  },
  {
    label: "Restaurants",
    href: "/restaurant-insurance/",
    description:
      "Restaurants, hotels, food trucks, liquor liability, and hospitality events.",
  },
  {
    label: "Professional Offices",
    href: "/professional-offices-insurance/",
    description:
      "Offices, professional liability, cyber, crime, and employment practices coverage.",
  },
  {
    label: "Real Estate",
    href: "/real-estate-insurance/",
    description:
      "Real estate operations, commercial property, and property management.",
  },
  {
    label: "Builders & Developers",
    href: "/builders-developers-insurance/",
    description:
      "Builder's risk, development liability, and project coverage.",
  },
  {
    label: "Retail",
    href: "/retail-insurance/",
    description:
      "Storefronts, grocery, convenience, and licensed cannabis retail operations.",
  },
  {
    label: "Food Truck / Trailer",
    href: "/food-truck-insurance/",
    description:
      "General liability, commercial auto, equipment coverage, and product liability.",
  },
  {
    label: "Dump Truck",
    href: "/dump-truck-insurance/",
    description:
      "Commercial auto liability, physical damage, and hauling exposures.",
  },
];

const TEMPORARY_SRC = new Set(
  photographyPlacements
    .filter((placement) => placement.isTemporary)
    .map((placement) => placement.src),
);

function approvedPhoto(href: string) {
  const slug = getPhotographySlugFromHref(href);
  if (slug === "commercial-insurance" && !href.includes("commercial-insurance")) {
    return null;
  }
  const placement = getPhotographyBySlug(slug);
  if (
    !placement ||
    placement.isTemporary ||
    placement.awaitingAsset ||
    placement.confidence === "LOW" ||
    TEMPORARY_SRC.has(placement.src)
  ) {
    return null;
  }
  // Professional offices file is the temporary team photograph.
  if (slug === "professional-offices-insurance") return null;
  return getPageHeroPhotography(slug) ?? null;
}

export default function CommercialHubIndustryGrid() {
  return (
    <section
      className="border-b border-border bg-[#F7F1E4] py-14 sm:py-16 lg:py-20"
      aria-labelledby="commercial-hub-industry-grid-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <RevealOnScroll>
          <div className="max-w-2xl">
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark">
              Industries
            </p>
            <h2
              id="commercial-hub-industry-grid-heading"
              className="mt-3 text-2xl font-medium tracking-[-0.02em] text-charcoal sm:text-3xl"
            >
              Find your industry
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-secondary sm:text-base">
              Each card opens the page for that operation. Photos appear where
              an approved image is already on file.
            </p>
          </div>
        </RevealOnScroll>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {INDUSTRY_CARDS.map((card) => {
            const photo = approvedPhoto(card.href);
            return (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white shadow-[0_8px_24px_rgba(32,39,40,0.05)] transition-[border-color,box-shadow] hover:border-gold hover:shadow-[0_12px_28px_rgba(32,39,40,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <div className="relative aspect-[16/10] bg-[#E4DDD0]">
                    {photo ? (
                      <Image
                        src={photo.src}
                        alt={photo.alt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover"
                      />
                    ) : (
                      <MarkedPhotoSlot
                        label={`${card.label} photo coming soon`}
                      />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col px-4 py-4 sm:px-5">
                    <span className="text-[16px] font-medium text-charcoal">
                      {card.label}
                    </span>
                    <span className="mt-1.5 flex-1 text-[14px] leading-relaxed text-secondary">
                      {card.description}
                    </span>
                    <span className="mt-3 inline-flex min-h-11 items-center text-[14px] font-medium text-gold-dark">
                      View coverage
                      <span
                        aria-hidden
                        className="ml-1.5 transition-transform group-hover:translate-x-0.5"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
