export type NavChild = {
  label: string;
  href: string;
  group?: string;
  description?: string;
};

export type NavItemKind =
  | "link"
  | "personal"
  | "business"
  | "life-insurance"
  | "about"
  | "resources";

export type NavItem = {
  kind: NavItemKind;
  label: string;
  href: string;
  children?: NavChild[];
};

/** Primary header navigation — dropdown behaviour implemented in Header. */
export const navItems: NavItem[] = [
  { kind: "business", label: "Business", href: "/commercial-insurance/" },
  { kind: "personal", label: "Personal", href: "/personal/" },
  { kind: "life-insurance", label: "Life & Benefits", href: "/life-insurance/" },
  { kind: "about", label: "About", href: "/about/" },
];

export const aboutNavLinks: NavChild[] = [
  { label: "Our Story", href: "/about/" },
  { label: "Meet the Team", href: "/team/" },
  { label: "Our Insurance Partners", href: "/partners/" },
  { label: "Careers", href: "/careers/" },
  { label: "Insights & Articles", href: "/resources/" },
  { label: "Newsletter", href: "/newsletter/" },
  { label: "Contact", href: "/contact/" },
];
