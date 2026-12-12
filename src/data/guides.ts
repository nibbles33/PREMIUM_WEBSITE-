import {
  QUOTE_BUSINESS,
  QUOTE_COMMERCIAL_VEHICLES,
} from "@/data/commercial-industries";

/**
 * Commercial insurance guides (/guides/<slug>/).
 *
 * Written to answer the questions Windsor-Essex and Ontario business owners
 * search for, and to send readers to the matching product page and quote
 * flow. Regulatory facts are sourced (see `sources`) and were checked on the
 * publish date. Coverage language stays hedged: a broker confirms what any
 * specific policy provides.
 */

export type GuideSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type GuideLink = { href: string; label: string };

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  /** One-paragraph answer shown under the title. */
  summary: string;
  category: "Trucking & fleets" | "Construction" | "Small business";
  datePublished: string; // YYYY-MM-DD
  dateModified: string; // YYYY-MM-DD
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  related: GuideLink[];
  cta: { heading: string; body: string; href: string; label: string };
  sources: GuideLink[];
};

export const GUIDES: Guide[] = [
  {
    slug: "cross-border-trucking-insurance-ontario",
    title: "Cross-border trucking insurance: what Ontario carriers need to haul into the U.S.",
    metaTitle:
      "Cross-Border Trucking Insurance for Ontario Carriers | Premium Insurance Brokers",
    metaDescription:
      "What Ontario carriers need to haul into the U.S.: CVOR, USDOT and MC numbers, insurer filings with the FMCSA, and cargo coverage. Explained by a Windsor broker.",
    summary:
      "An Ontario carrier running into the United States needs its Ontario registration and insurance in order first, then a USDOT number, and for most for-hire freight, U.S. operating authority (an MC number). The insurer files proof of insurance with the U.S. regulator on the carrier's behalf. Cargo coverage is arranged separately from the truck policy.",
    category: "Trucking & fleets",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    sections: [
      {
        heading: "Start at home: CVOR and Ontario automobile insurance",
        paragraphs: [
          "In Ontario, trucks and tractors with a gross or registered gross weight over 4,500 kg, tow trucks, and buses with 10 or more seats need a Commercial Vehicle Operator's Registration (CVOR) certificate from the Ministry of Transportation. The CVOR is a safety registration, not insurance, but you generally need it before you can plate the vehicle.",
          "Every power unit also needs an Ontario automobile policy. For a for-hire carrier that usually means third-party liability, accident benefits and physical damage on tractors and trailers, written by an insurer that is comfortable with your lanes, commodities and drivers.",
        ],
      },
      {
        heading: "Crossing the border: USDOT number and operating authority",
        paragraphs: [
          "To operate in the United States, a Canadian carrier registers with the Federal Motor Carrier Safety Administration (FMCSA) and receives a USDOT number. A USDOT number on its own lets you run as a private carrier, moving your own goods.",
          "Hauling regulated freight for hire across the border also requires interstate operating authority, commonly called an MC number. Some commodities are exempt, so check what you haul before you apply.",
        ],
      },
      {
        heading: "Insurance filings with the FMCSA",
        paragraphs: [
          "Before the FMCSA activates operating authority, your insurer must electronically file proof of financial responsibility, using forms such as the BMC-91 or BMC-91X for liability. Not every Canadian insurer files with the FMCSA, so your broker needs to place the account with one that does.",
          "The required liability limit depends on what you haul and the vehicle type. Your broker will match the policy limit to the FMCSA requirement for your operation and to what your shippers and brokers ask for in their contracts.",
        ],
      },
      {
        heading: "Cargo is a separate policy",
        paragraphs: [
          "Motor truck cargo insurance responds to loss or damage to freight you haul for others. It is underwritten separately from the automobile policy, with its own limits, deductibles and exclusions. High-value or temperature-sensitive loads, such as electronics or produce, often have specific conditions, such as reefer breakdown terms.",
        ],
      },
      {
        heading: "What a broker needs to quote a cross-border carrier",
        paragraphs: [
          "Underwriters price cross-border risk on the details. Having these ready speeds up a quote:",
        ],
        bullets: [
          "CVOR abstract and safety rating",
          "USDOT and MC numbers, or your plan to apply",
          "Unit list with values, and trailer types",
          "Driver list with licence classes and abstracts",
          "Lanes, radius and the share of miles run in the U.S.",
          "Commodities hauled and typical load values",
          "Five years of loss history",
        ],
      },
    ],
    faqs: [
      {
        question: "Do I need an MC number to haul into the U.S. from Ontario?",
        answer:
          "A Canadian carrier hauling regulated freight for hire into the United States generally needs FMCSA operating authority (an MC number) in addition to a USDOT number. Private carriers moving their own goods need the USDOT number but not operating authority. Some commodities are exempt.",
      },
      {
        question: "Can any Ontario insurer cover my trucks in the United States?",
        answer:
          "No. For for-hire operating authority, the insurer must file proof of insurance with the FMCSA, and not every Canadian insurer offers that. A broker places the account with an insurer that files and that writes your type of operation.",
      },
      {
        question: "Is cargo insurance included with my truck policy?",
        answer:
          "Usually not. Motor truck cargo is arranged as its own coverage with its own limits and conditions. Your broker should confirm the cargo limit matches what your shippers and freight brokers require.",
      },
    ],
    related: [
      { href: "/trucking-insurance/", label: "Trucking insurance" },
      { href: "/cargo-freight-insurance/", label: "Cargo and freight insurance" },
      { href: "/commercial-auto-insurance/", label: "Commercial auto insurance" },
      { href: "/dump-truck-insurance/", label: "Dump truck insurance" },
    ],
    cta: {
      heading: "Running into Michigan or beyond?",
      body: "Our Windsor office is minutes from the Ambassador Bridge. Tell us about your fleet and lanes and a broker will compare insurers that write cross-border operations.",
      href: QUOTE_COMMERCIAL_VEHICLES,
      label: "Get a trucking quote",
    },
    sources: [
      {
        href: "https://www.ontario.ca/page/commercial-vehicle-operators-registration-cvor",
        label: "Ontario: Commercial vehicle operator's registration (CVOR)",
      },
      {
        href: "https://www.fmcsa.dot.gov/registration/registration-forms",
        label: "FMCSA: Registration forms (USDOT and operating authority)",
      },
      {
        href: "https://www.fmcsa.dot.gov/faq?page=5",
        label: "FMCSA: Insurance filings (BMC-91 and others)",
      },
    ],
  },
  {
    slug: "commercial-vs-personal-auto-insurance-ontario",
    title: "Commercial or personal auto insurance? When your vehicle needs a business policy in Ontario",
    metaTitle:
      "Commercial vs Personal Auto Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "When an Ontario vehicle needs commercial auto insurance instead of a personal policy: business ownership, tools and equipment, deliveries, employees driving, and heavier trucks.",
    summary:
      "If a vehicle is owned by your business, regularly carries tools, equipment or goods for work, is driven by employees, or is heavy enough to need a CVOR, it usually belongs on a commercial auto policy. Telling your insurer how the vehicle is really used matters: a personal policy may not respond the way you expect if business use was not disclosed.",
    category: "Trucking & fleets",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    sections: [
      {
        heading: "Signs a vehicle belongs on a commercial policy",
        paragraphs: [
          "Insurers look at who owns the vehicle and how it is used. These are the common triggers for a commercial policy:",
        ],
        bullets: [
          "The vehicle is registered to a corporation or business name",
          "It carries tools, equipment, materials or stock for work",
          "It makes deliveries, or carries goods or people for pay",
          "Employees or contractors drive it",
          "It has signage, racks or other business modifications",
          "It is a truck heavy enough to need a CVOR certificate",
        ],
      },
      {
        heading: "Commuting is not the same as business use",
        paragraphs: [
          "Driving to the same workplace every day is commuting, which a personal policy is designed for. Driving between job sites, visiting clients or hauling equipment is business use. Most personal policies allow some occasional business use, but regular work driving needs to be disclosed and may move the vehicle to a commercial policy.",
        ],
      },
      {
        heading: "What a commercial auto policy adds",
        paragraphs: [
          "A commercial policy still includes the mandatory Ontario coverages: third-party liability, accident benefits, direct compensation for property damage, and uninsured automobile. What changes is that it is written for business risk. Limits can be higher, several vehicles and drivers can be scheduled on one policy, and options such as hired and non-owned auto can be added for vehicles your business rents or employees' cars used on company errands.",
          "Tools and equipment inside the vehicle are usually insured under a separate contractor's equipment or tools floater, not the auto policy. Ask your broker to review both together.",
        ],
      },
      {
        heading: "Why getting it right matters",
        paragraphs: [
          "Insurers rate vehicles on their use. If a vehicle used for business is insured as personal, the insurer may have grounds to dispute a claim or cancel the policy. Disclosing use up front is the safest path, and a broker can compare insurers that price business use differently.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can I use my personal car for work in Ontario?",
        answer:
          "Commuting to a regular workplace is normally fine on a personal policy, and many policies allow occasional business errands. Regular business driving, deliveries, carrying tools or equipment, or letting employees drive should be disclosed to your insurer, and may require a commercial policy.",
      },
      {
        question: "Is commercial auto insurance more expensive?",
        answer:
          "Not always. Price depends on the vehicle, drivers, use, radius and claims history. Some small-business vehicles cost about the same to insure commercially, and a properly rated policy avoids the risk of a disputed claim.",
      },
      {
        question: "Does my business need insurance for employees driving their own cars?",
        answer:
          "Hired and non-owned automobile coverage can be added to a commercial policy to respond to liability claims against your business when employees use their own or rented vehicles for company errands. A broker can confirm whether your policy includes it.",
      },
    ],
    related: [
      { href: "/commercial-auto-insurance/", label: "Commercial auto insurance" },
      { href: "/contractors-insurance/", label: "Contractors insurance" },
      { href: "/auto-insurance/", label: "Personal car insurance in Windsor" },
      { href: "/small-business-insurance/", label: "Small business insurance" },
    ],
    cta: {
      heading: "Not sure which policy your vehicle needs?",
      body: "Tell us who drives it and what it is used for. A licensed broker will tell you whether it belongs on a commercial policy and compare options.",
      href: QUOTE_COMMERCIAL_VEHICLES,
      label: "Get a commercial auto quote",
    },
    sources: [
      {
        href: "https://www.ontario.ca/page/commercial-vehicle-operators-registration-cvor",
        label: "Ontario: Commercial vehicle operator's registration (CVOR)",
      },
    ],
  },
  {
    slug: "contractor-insurance-requirements-windsor-essex",
    title: "What insurance does a contractor need in Windsor-Essex?",
    metaTitle:
      "Contractor Insurance Requirements in Windsor-Essex | Premium Insurance Brokers",
    metaDescription:
      "The insurance Windsor-Essex contractors are asked for: general liability, tools and equipment, commercial auto, certificates of insurance, WSIB clearance and bonds.",
    summary:
      "Most Windsor-Essex contractors need commercial general liability, coverage for tools and equipment, and commercial auto for work vehicles. General contractors and property owners will also ask for a certificate of insurance and a WSIB clearance certificate before you start, and larger or public jobs often require surety bonds.",
    category: "Construction",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    sections: [
      {
        heading: "Commercial general liability (CGL)",
        paragraphs: [
          "CGL is the core policy for contractors. It is designed to respond when your work causes bodily injury or property damage to someone else, including after the job is finished (completed operations). General contractors and owners commonly set a minimum limit in the contract and ask to be added as additional insureds.",
        ],
      },
      {
        heading: "Tools, equipment and work vehicles",
        paragraphs: [
          "CGL does not insure your own tools or machinery. A contractor's equipment or tools floater can be arranged for gear that moves between sites, including theft from a locked vehicle, subject to policy conditions.",
          "Trucks and vans used for work belong on a commercial auto policy. If you tow trailers or run heavier units, check whether you need a CVOR certificate.",
        ],
      },
      {
        heading: "Certificates of insurance",
        paragraphs: [
          "Before you start, a general contractor or owner will usually ask for a certificate of insurance showing your CGL limits, policy dates and any additional insureds. Your broker issues these. Keep your broker in the loop on contract insurance clauses so the certificate matches what the contract requires.",
        ],
      },
      {
        heading: "WSIB clearance certificates",
        paragraphs: [
          "WSIB coverage is not sold by insurance brokers, but it comes up on every construction job in Ontario. Since 2013, WSIB coverage has been mandatory for nearly everyone working in construction, including independent operators and sole proprietors. A principal who hires a contractor for construction work must get a WSIB clearance certificate before the work starts and keep it valid for the whole job.",
        ],
      },
      {
        heading: "Surety bonds",
        paragraphs: [
          "On larger projects, owners may require bid, performance and labour and material payment bonds. On Ontario public contracts of $500,000 or more, the Construction Act requires the contractor to provide a performance bond and a labour and material payment bond. Bonding is arranged through a surety, and having a broker start that relationship before you bid makes a big difference.",
        ],
      },
      {
        heading: "Other coverage worth reviewing",
        paragraphs: [],
        bullets: [
          "Builder's risk for projects under construction",
          "Pollution liability for trades handling fuels, chemicals or soil",
          "Professional liability if you design, engineer or advise",
          "Commercial umbrella for higher liability limits on large contracts",
        ],
      },
    ],
    faqs: [
      {
        question: "How much liability insurance does a contractor need in Ontario?",
        answer:
          "There is no single legal minimum for most trades. The limit is usually set by your contracts: general contractors, property managers and public owners specify the CGL limit they require. A broker can match your limit to the jobs you bid on and add umbrella coverage for larger contracts.",
      },
      {
        question: "Does general liability insurance cover my tools?",
        answer:
          "No. General liability is for injury or damage you cause to others. Your own tools and equipment need a separate equipment or tools floater.",
      },
      {
        question: "Is WSIB the same as liability insurance?",
        answer:
          "No. WSIB provides workplace injury coverage for workers and is administered by the Workplace Safety and Insurance Board. Liability insurance responds to claims from third parties. Most Ontario contractors need both.",
      },
    ],
    related: [
      { href: "/contractors-insurance/", label: "Contractors insurance" },
      { href: "/bonding-insurance/", label: "Surety and bonding" },
      { href: "/builders-risk-insurance/", label: "Builder's risk insurance" },
      { href: "/roofing-contractors-insurance/", label: "Roofing contractors insurance" },
      { href: "/electrical-contractors-insurance/", label: "Electrical contractors insurance" },
      { href: "/plumbing-hvac-insurance/", label: "Plumbing and HVAC insurance" },
    ],
    cta: {
      heading: "Need a certificate for a job next week?",
      body: "Send us your contract's insurance requirements. A broker will check your coverage against them and quote what is missing.",
      href: QUOTE_BUSINESS,
      label: "Get a contractor quote",
    },
    sources: [
      {
        href: "https://wsib.ca/node/1436",
        label: "WSIB: Clearance certificate in construction",
      },
      {
        href: "https://www.ontario.ca/laws/regulation/180304",
        label: "Ontario Regulation 304/18 under the Construction Act",
      },
    ],
  },
  {
    slug: "surety-bonds-ontario-contractors",
    title: "Surety bonds for Ontario contractors: bid, performance and payment bonds explained",
    metaTitle:
      "Surety Bonds for Ontario Contractors Explained | Premium Insurance Brokers",
    metaDescription:
      "How bid, performance and labour and material payment bonds work in Ontario, when the Construction Act requires them, and how Windsor-Essex contractors get bonded.",
    summary:
      "A surety bond is a three-party guarantee: the surety backs your promise to the project owner. Bid bonds support your tender, performance bonds guarantee you will finish the work, and labour and material payment bonds guarantee subcontractors and suppliers get paid. In Ontario, public contracts of $500,000 or more must carry performance and payment bonds.",
    category: "Construction",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    sections: [
      {
        heading: "How a surety bond works",
        paragraphs: [
          "A bond has three parties: the principal (your company), the obligee (the project owner) and the surety (the company issuing the bond). If you fail to meet the bonded obligation, the surety steps in, and then looks to you to repay it. That is the key difference from insurance: a bond is credit, not risk transfer, so the surety underwrites your company much like a lender would.",
        ],
      },
      {
        heading: "The main construction bonds",
        paragraphs: [],
        bullets: [
          "Bid bond: assures the owner that, if you win, you will sign the contract and provide the required performance and payment bonds.",
          "Performance bond: guarantees the work will be completed according to the contract.",
          "Labour and material payment bond: guarantees that subcontractors, workers and suppliers on the project are paid.",
          "Holdback repayment and lien bonds: used in specific situations under the Construction Act.",
        ],
      },
      {
        heading: "When Ontario law requires bonds",
        paragraphs: [
          "Under section 85.1 of Ontario's Construction Act and its regulation, a contractor on a public contract with a price of $500,000 or more must provide both a performance bond and a labour and material payment bond, in the prescribed forms. A public contract is one where the owner is the Crown, a municipality or a broader public sector organization. The general minimum coverage for each bond is 50 per cent of the contract price.",
          "Private owners can require bonds on any project. Many larger commercial and industrial owners in Windsor-Essex do.",
        ],
      },
      {
        heading: "What a surety looks at",
        paragraphs: [
          "Sureties assess the three Cs: capital, capacity and character. Expect to provide:",
        ],
        bullets: [
          "Year-end financial statements, ideally prepared by an accountant",
          "A current work-on-hand schedule",
          "Your history of completed projects and references",
          "Bank line of credit details",
          "Resumes of key people",
        ],
      },
      {
        heading: "Getting bonded before you bid",
        paragraphs: [
          "Setting up a bonding facility takes time. Start the conversation with your broker before the tender you want to bid on, so a bid bond can be issued quickly and you know your single-project and aggregate limits.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is a surety bond the same as insurance?",
        answer:
          "No. Insurance transfers risk to the insurer. A surety bond is a guarantee: if the surety pays a claim, it expects the contractor to repay it. That is why sureties review your finances closely.",
      },
      {
        question: "When is a performance bond required in Ontario?",
        answer:
          "Ontario's Construction Act requires a performance bond and a labour and material payment bond on public contracts with a contract price of $500,000 or more. Private owners can also require bonds in their contracts.",
      },
      {
        question: "How long does it take to get bonded?",
        answer:
          "A first bonding facility can take a few weeks while the surety reviews your financial statements and history. Once a facility is in place, individual bid bonds can often be issued quickly. Start early if you plan to bid on bonded work.",
      },
    ],
    related: [
      { href: "/bonding-insurance/", label: "Surety and bonding" },
      { href: "/contractors-insurance/", label: "Contractors insurance" },
      { href: "/builders-developers-insurance/", label: "Builders and developers insurance" },
      { href: "/excavation-contractors-insurance/", label: "Excavation contractors insurance" },
    ],
    cta: {
      heading: "Bidding on bonded work?",
      body: "Talk to us before the tender closes. We will review your financials and work on hand, and approach sureties for a bonding facility.",
      href: "/contact/?intent=broker",
      label: "Talk to a broker about bonding",
    },
    sources: [
      {
        href: "https://www.ontario.ca/laws/regulation/180304",
        label: "Ontario Regulation 304/18 under the Construction Act",
      },
    ],
  },
  {
    slug: "small-business-insurance-windsor-essex",
    title: "Business insurance in Windsor-Essex: where to start",
    metaTitle:
      "Small Business Insurance in Windsor-Essex: Where to Start | Premium Insurance Brokers",
    metaDescription:
      "A plain-language guide to business insurance for Windsor-Essex owners: general liability, property, business interruption, cyber, professional liability and commercial auto.",
    summary:
      "Most Windsor-Essex businesses start with commercial general liability and property insurance, often combined in a package policy, then add business interruption, cyber, professional liability or commercial auto depending on what they do. The right mix comes from how your business earns money and what your landlord, clients and lenders require.",
    category: "Small business",
    datePublished: "2026-12-11",
    dateModified: "2026-12-11",
    sections: [
      {
        heading: "The foundation: liability and property",
        paragraphs: [
          "Commercial general liability is designed to respond when a customer, visitor or member of the public claims your business caused injury or property damage. Most commercial leases require it, often naming the landlord as an additional insured.",
          "Commercial property insurance protects your building if you own it, plus contents, equipment, stock and improvements you made to a leased space. Many small businesses combine liability and property in one package policy.",
        ],
      },
      {
        heading: "Keeping the doors open: business interruption",
        paragraphs: [
          "If a fire or burst pipe shuts you down, business interruption coverage can replace lost income and help with ongoing expenses while you recover, subject to the policy terms. It is usually tied to a property claim, so it is arranged with your property coverage.",
        ],
      },
      {
        heading: "Coverage that depends on what you do",
        paragraphs: [],
        bullets: [
          "Professional liability (errors and omissions) if you give advice, design or provide professional services",
          "Cyber insurance if you store customer data, take card payments or rely on your computer systems",
          "Commercial auto for vehicles owned by the business or used for work",
          "Liquor liability if you serve or sell alcohol",
          "Crime and fidelity coverage for employee theft or fraud",
          "Equipment breakdown for refrigeration, production machinery or HVAC systems",
        ],
      },
      {
        heading: "Industries we see most in Windsor-Essex",
        paragraphs: [
          "Windsor-Essex has its own business mix, and insurers ask different questions for each: manufacturing and auto-sector suppliers, trucking and logistics tied to the border, greenhouse and agribusiness operations around Leamington and Kingsville, construction trades, and restaurants, retail and professional offices across the region. Working with a broker who knows these industries helps you find insurers that want your type of business.",
        ],
      },
      {
        heading: "How to get a quote quickly",
        paragraphs: [
          "Have these details ready:",
        ],
        bullets: [
          "What your business does, and annual revenue",
          "Number of employees",
          "Location, building details and whether you own or lease",
          "Value of equipment, stock and improvements",
          "Any contract or lease insurance requirements",
          "Prior claims",
        ],
      },
    ],
    faqs: [
      {
        question: "What insurance does a small business need in Ontario?",
        answer:
          "Most businesses start with commercial general liability and property insurance. Depending on what you do, you may also need business interruption, professional liability, cyber, commercial auto or liquor liability. A broker builds the mix around your operations and any lease or contract requirements.",
      },
      {
        question: "Is business insurance required by law in Ontario?",
        answer:
          "Some coverage is required by law, such as automobile insurance for business vehicles. Most other business insurance is required by contracts instead: landlords, clients, lenders and general contractors commonly require general liability and set the limit.",
      },
      {
        question: "Can I insure a home-based business on my home policy?",
        answer:
          "Home policies usually limit or exclude business activity, equipment and liability. Depending on what you do, you may need an endorsement on your home policy or a separate business policy. Tell your broker about any business you run from home.",
      },
    ],
    related: [
      { href: "/small-business-insurance/", label: "Small business insurance" },
      { href: "/commercial-insurance/", label: "Commercial insurance in Windsor" },
      { href: "/commercial-property-insurance/", label: "Commercial property insurance" },
      { href: "/cyber-insurance/", label: "Cyber insurance" },
      { href: "/professional-liability-insurance/", label: "Professional liability insurance" },
      { href: "/restaurant-insurance/", label: "Restaurant insurance" },
    ],
    cta: {
      heading: "Get a business insurance quote from a local broker",
      body: "One conversation, multiple insurers compared. We will tell you what your business needs and what it does not.",
      href: QUOTE_BUSINESS,
      label: "Get a business quote",
    },
    sources: [],
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

/** Guides that link to a given product page — used for "Related guides" on product pages. */
export function guidesLinkingTo(path: string): Guide[] {
  return GUIDES.filter((guide) =>
    guide.related.some((link) => link.href === path),
  );
}
