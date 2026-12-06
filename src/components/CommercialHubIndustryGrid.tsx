import Link from "next/link";
import {
  Briefcase,
  Building2,
  Car,
  Factory,
  HardHat,
  Landmark,
  Store,
  Truck,
  UtensilsCrossed,
  type LucideIcon,
} from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";

type IndustryCard = {
  label: string;
  href: string;
  description: string;
  icon: LucideIcon;
};

/**
 * One line each, copied from existing meta descriptions and homepage
 * commercial presentation. No new coverage claims.
 */
const INDUSTRY_CARDS: IndustryCard[] = [
  {
    label: "Commercial Auto / Fleet",
    href: "/commercial-auto-insurance/",
    icon: Car,
    description:
      "Commercial auto insurance for Windsor-Essex fleets and business vehicles.",
  },
  {
    label: "Trucking",
    href: "/trucking-insurance/",
    icon: Truck,
    description:
      "Ontario trucking insurance for motor carriers, owner-operators, and fleets.",
  },
  {
    label: "Contractors",
    href: "/contractors-insurance/",
    icon: HardHat,
    description:
      "General liability, tools, bonds, and project coverage for contractors and trades.",
  },
  {
    label: "Manufacturing",
    href: "/manufacturing-insurance/",
    icon: Factory,
    description:
      "Production facilities, warehousing, licensed cannabis production, and industrial coverage.",
  },
  {
    label: "Commercial Property",
    href: "/commercial-property-insurance/",
    icon: Building2,
    description:
      "Buildings, contents, tenant improvements, and business interruption.",
  },
  {
    label: "Restaurants",
    href: "/restaurant-insurance/",
    icon: UtensilsCrossed,
    description:
      "Restaurants, hotels, food trucks, liquor liability, and hospitality events.",
  },
  {
    label: "Professional Offices",
    href: "/professional-offices-insurance/",
    icon: Briefcase,
    description:
      "Offices, professional liability, cyber, crime, and employment practices coverage.",
  },
  {
    label: "Real Estate",
    href: "/real-estate-insurance/",
    icon: Landmark,
    description:
      "Real estate operations, commercial property, and property management.",
  },
  {
    label: "Builders & Developers",
    href: "/builders-developers-insurance/",
    icon: Building2,
    description:
      "Builder's risk, development liability, and project coverage.",
  },
  {
    label: "Retail",
    href: "/retail-insurance/",
    icon: Store,
    description:
      "Storefronts, grocery, convenience, and licensed cannabis retail operations.",
  },
  {
    label: "Food Truck / Trailer",
    href: "/food-truck-insurance/",
    icon: Truck,
    description:
      "General liability, commercial auto, equipment coverage, and product liability.",
  },
  {
    label: "Dump Truck",
    href: "/dump-truck-insurance/",
    icon: Truck,
    description:
      "Commercial auto liability, physical damage, and hauling exposures.",
  },
];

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
              Each card opens the page for that operation.
            </p>
          </div>
        </RevealOnScroll>

        <ul className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 lg:gap-5">
          {INDUSTRY_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col rounded-2xl border border-border bg-white px-4 py-5 shadow-[0_8px_24px_rgba(32,39,40,0.05)] transition-[border-color,box-shadow] hover:border-gold hover:shadow-[0_12px_28px_rgba(32,39,40,0.08)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:px-5"
                >
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F1E4] text-gold-dark">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="mt-4 text-[16px] font-medium text-charcoal">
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
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
