import Link from "next/link";

const LINK_CLASS =
  "font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 hover:decoration-gold-dark";

const SECTORS = [
  {
    name: "Manufacturing and auto-sector suppliers",
    note: "Property, equipment breakdown, product liability and business interruption for plants and machine shops across Windsor, Tecumseh and Lakeshore.",
    href: "/manufacturing-insurance/",
    label: "Manufacturing insurance",
  },
  {
    name: "Trucking and cross-border logistics",
    note: "Ontario carriers running into Michigan and beyond need insurers that file with U.S. regulators and write cargo for the freight they haul.",
    href: "/trucking-insurance/",
    label: "Trucking insurance",
  },
  {
    name: "Greenhouses and agribusiness",
    note: "Structures, heating systems, crops in production and liability for operations around Leamington and Kingsville.",
    href: "/greenhouse-agribusiness-insurance/",
    label: "Greenhouse insurance",
  },
  {
    name: "Contractors and the building trades",
    note: "General liability, tools, commercial auto, certificates of insurance and surety bonds for trades and builders across the county.",
    href: "/contractors-insurance/",
    label: "Contractors insurance",
  },
  {
    name: "Restaurants, retail and hospitality",
    note: "Property, liability, liquor liability and equipment breakdown for restaurants, shops and hotels.",
    href: "/restaurant-insurance/",
    label: "Restaurant insurance",
  },
  {
    name: "Professional offices and real estate",
    note: "Professional liability, cyber and property for offices, plus landlord and property management programs.",
    href: "/professional-liability-insurance/",
    label: "Professional liability insurance",
  },
] as const;

/**
 * Commercial hub section: the Windsor-Essex industries Premium insures,
 * each linking to its industry page, plus a pointer to the guides.
 */
export default function WindsorEssexBusinessSection() {
  return (
    <section
      aria-labelledby="windsor-essex-business-heading"
      className="border-b border-border bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2
          id="windsor-essex-business-heading"
          className="text-2xl font-semibold tracking-tight text-primary sm:text-3xl"
        >
          Business insurance for Windsor-Essex industries
        </h2>
        <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-secondary sm:text-base">
          Premium is a Windsor commercial insurance broker working with
          businesses across Windsor, LaSalle, Tecumseh, Lakeshore, Amherstburg,
          Essex, Kingsville and Leamington, and with carriers and companies
          across Ontario. These are the industries we insure most.
        </p>
        <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
          {SECTORS.map((sector) => (
            <li key={sector.href} className="border-l-2 border-gold/40 pl-4">
              <h3 className="text-base font-semibold text-primary">
                {sector.name}
              </h3>
              <p className="mt-1 text-[15px] leading-relaxed text-secondary">
                {sector.note}{" "}
                <Link href={sector.href} className={LINK_CLASS}>
                  {sector.label}
                </Link>
              </p>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-[15px] leading-relaxed text-secondary sm:text-base">
          New to business insurance? Start with our{" "}
          <Link
            href="/guides/small-business-insurance-windsor-essex/"
            className={LINK_CLASS}
          >
            guide to business insurance in Windsor-Essex
          </Link>
          , or browse all{" "}
          <Link href="/guides/" className={LINK_CLASS}>
            business insurance guides
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
