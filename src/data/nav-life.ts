export type NavLink = {
  label: string;
  href: string;
};

export const lifeInsuranceNavHub = {
  label: "Life & Benefits",
  href: "/life-insurance/",
};

export const lifeInsuranceNavLinks: NavLink[] = [
  { label: "Term Life", href: "/term-life-insurance/" },
  { label: "Whole Life", href: "/whole-life-insurance/" },
  { label: "Universal Life", href: "/universal-life-insurance/" },
  { label: "Disability", href: "/disability-insurance/" },
  { label: "Group Benefits", href: "/group-benefits/" },
  { label: "Travel Insurance", href: "/travel-insurance/" },
];
