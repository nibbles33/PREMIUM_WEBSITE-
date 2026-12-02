import Link from "next/link";
import {
  Factory,
  HardHat,
  Home,
  Truck,
  UserRound,
  UtensilsCrossed,
  Warehouse,
  type LucideIcon,
} from "lucide-react";

export type HomepageBreakItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type HomepageVisualBreakProps = {
  label: string;
  items: HomepageBreakItem[];
};

/** Icon row used as a visual pause between homepage sections. */
export default function HomepageVisualBreak({
  label,
  items,
}: HomepageVisualBreakProps) {
  return (
    <nav
      aria-label={label}
      className="border-y border-border bg-white"
    >
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-2 px-4 py-4 sm:grid-cols-3 sm:gap-3 sm:px-6 lg:px-8 xl:max-w-7xl">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                className="flex min-h-11 items-center gap-3 rounded-xl border border-border/80 bg-[#F7F1E4] px-4 py-2.5 text-[14px] font-medium text-charcoal transition-colors hover:border-gold hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <Icon className="h-5 w-5 shrink-0 text-gold-dark" aria-hidden />
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export const homepageBreakAfterCarriers: HomepageBreakItem[] = [
  { label: "Contractors", href: "/contractors-insurance/", icon: HardHat },
  { label: "Restaurants", href: "/restaurant-insurance/", icon: UtensilsCrossed },
  {
    label: "Commercial Property",
    href: "/commercial-property-insurance/",
    icon: Warehouse,
  },
];

export const homepageBreakAfterWhy: HomepageBreakItem[] = [
  { label: "Trucking", href: "/trucking-insurance/", icon: Truck },
  { label: "Manufacturing", href: "/manufacturing-insurance/", icon: Factory },
  { label: "Personal", href: "/personal/", icon: UserRound },
];

export const homepageBreakAfterAwards: HomepageBreakItem[] = [
  { label: "Contractors", href: "/contractors-insurance/", icon: HardHat },
  { label: "Home", href: "/home-insurance/", icon: Home },
  { label: "Personal", href: "/personal/", icon: UserRound },
];
