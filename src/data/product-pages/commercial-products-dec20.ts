import {
  Briefcase,
  Building2,
  CalendarX,
  FileCheck,
  Laptop,
  Lock,
  Package,
  Shield,
  Speaker,
  Truck,
  Users,
  Wine,
  Wrench,
} from "lucide-react";
import { QUOTE_BUSINESS } from "@/data/commercial-industries";
import type { ProductPageContent } from "@/data/product-pages/types";

const QUOTE_RETAIL = `${QUOTE_BUSINESS}&businessType=retail`;
const QUOTE_RESTAURANT = `${QUOTE_BUSINESS}&businessType=restaurant`;
const QUOTE_PROFESSIONAL = `${QUOTE_BUSINESS}&businessType=professional`;

/**
 * December 2026 additions — four owner-requested commercial landing pages.
 * Each one is written to read differently from its closest existing page:
 * vending vs retail, marketing agency vs professional liability,
 * DJ & music studio vs event liability, martial arts & MMA vs fitness & gym.
 * Hero photos: public/images/heroes/<slug>.webp (owner supplies). Until then
 * each page borrows the photographySlug of its closest existing page.
 */
export const commercialProductDec20Pages: ProductPageContent[] = [
  // ─── Vending machine operators ──────────────────────────────────────────
  {
    slug: "vending-machine-insurance",
    category: "commercial",
    photographySlug: "retail-insurance",
    metaTitle:
      "Vending Machine Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for vending machine operators in Windsor-Essex and across Ontario — machines on other people's premises, theft, breakdown, product liability and restocking vehicles.",
    headline: "Vending Machine Insurance",
    subhead:
      "Insurance for vending machine operators — built around machines placed on other people's premises, the cash and stock inside them, and the products you sell. A vending route spreads your equipment across offices, plants, schools and gyms you don't control, so theft, vandalism, breakdown and spoiled stock happen far from your base. Location owners usually ask for a certificate before a machine goes in, and food and drinks you sell create product liability separate from the machines themselves.",
    quoteHref: QUOTE_RETAIL,
    quoteLabel: "Get a Vending Quote",
    coverageIntro:
      "Vending coverage is organized around the machines and what's inside them, the liability that follows the products you sell, and the vehicles that keep your route stocked — because each one is a different part of a commercial program.",
    coverageTypes: [
      {
        id: "machines-cash-stock",
        title: "Machines, Cash & Stock",
        shortLabel: "Machines",
        description:
          "May help cover your vending machines, the cash inside them and the stock they hold against covered loss such as theft, vandalism or fire at a host location — subject to policy terms, limits, deductibles and any money or theft sub-limits.",
        detailTitle: "Your equipment lives at addresses you don't control",
        detailDescription:
          "Property coverage for a vending route usually needs to follow machines at many locations rather than one insured building. Insurers may ask how many machines you have, their values, how often cash is collected, and whether machines are indoors, in secured areas or publicly accessible. Cash is often subject to a lower sub-limit than equipment, so how much money sits in machines between collections matters. Confirm how a loss at a host's premises is handled and whether the host's own policy has any role.",
        icon: Package,
      },
      {
        id: "breakdown-spoilage",
        title: "Breakdown & Spoiled Stock",
        shortLabel: "Breakdown",
        description:
          "Where purchased, equipment breakdown may help address certain mechanical or electrical failure of refrigerated or electronic machines, and spoilage coverage may address stock lost when refrigeration fails — subject to wording and limits.",
        detailTitle: "A dead compressor can empty a full machine",
        detailDescription:
          "Refrigerated drink, snack and fresh-food machines depend on compressors, controllers and card readers. Standard property forms often exclude mechanical breakdown, so equipment breakdown is usually an added coverage where available. Spoilage of perishable stock after a breakdown or power interruption may need its own endorsement. Ask how age, maintenance and service contracts affect what can be placed.",
        icon: Wrench,
      },
      {
        id: "product-premises-liability",
        title: "Product & Premises Liability",
        shortLabel: "Liability",
        description:
          "Commercial general liability may help respond to certain third-party claims — a customer hurt by a tipping machine, or illness alleged from a product you sold — subject to policy terms, exclusions and limits.",
        detailTitle: "You're responsible for what comes out of the machine",
        detailDescription:
          "Selling food and drinks creates products liability exposure even when you didn't make them. Insurers may look at whether you buy from established suppliers, how you rotate stock and manage expiry dates, and whether you sell fresh or prepared food. Machines also create premises-type exposure at host sites — a machine that tips or an electrical fault. Location agreements often require you to name the host as an additional insured, which needs to be added to your policy rather than assumed.",
        icon: Shield,
      },
      {
        id: "route-vehicles",
        title: "Route Vehicles",
        shortLabel: "Vehicles",
        description:
          "Commercial auto may help respond to certain claims involving the vans or trucks used to restock machines and collect cash — subject to Ontario auto policy terms. Stock and cash carried in the vehicle are usually a separate question.",
        detailTitle: "Restocking is a business use of the vehicle",
        detailDescription:
          "A personal auto policy may not respond to a vehicle used to run a vending route. Commercial auto should reflect who drives, the distances travelled and the vehicles used. Products and cash carried during the route are generally not covered by the auto policy itself, so ask whether your property program extends to goods and money in transit.",
        icon: Truck,
      },
    ],
    whoItIsFor:
      "For vending operators across Windsor-Essex and Ontario — snack, drink, coffee, fresh-food and micro-market routes — reviewed through an independent broker who can place your machines, products and route vehicles together.",
    considerations: [
      {
        title: "How many machines, and where they sit",
        description:
          "Insurers usually want a list of locations, machine counts and values. Machines in staffed offices and plants are viewed differently from machines in open lobbies, transit areas or 24-hour public spaces. Keep your list current as you add or pull locations.",
      },
      {
        title: "Location agreements and certificates",
        description:
          "Host sites often require a certificate of insurance and ask to be named as an additional insured before a machine goes in. Read each agreement for the limits it asks for and any hold-harmless wording, and send it to your broker before signing.",
      },
      {
        title: "Cash handling between collections",
        description:
          "The amount of cash that sits in machines, in vehicles and at your base affects how money coverage is set up. Card and mobile payments reduce cash on hand, which insurers may take into account.",
      },
      {
        title: "Fresh food and micro-markets",
        description:
          "Fresh sandwiches, salads and self-checkout micro-markets add food-handling and stock-rotation questions that snack and drink machines don't. Tell your broker exactly what you sell so product liability matches it.",
      },
      {
        title: "Stock at your base",
        description:
          "Inventory stored at a home garage or warehouse may need property coverage at that address. A home policy may not respond to business stock kept at home.",
      },
    ],
    relatedLinks: [
      { label: "Retail Insurance", href: "/retail-insurance/" },
      { label: "Equipment Breakdown", href: "/equipment-breakdown-insurance/" },
      { label: "Commercial Auto", href: "/commercial-auto-insurance/" },
      { label: "Small Business Insurance", href: "/small-business-insurance/" },
    ],
    faqTitle: "Vending machine insurance FAQ",
    faqItems: [
      {
        question: "Does the host location's insurance cover my vending machines?",
        answer:
          "Usually you shouldn't rely on it. The host's policy is built around their own property and operations, and many location agreements say the vending operator is responsible for the machines and the products. Your own program should cover your equipment, cash and stock, and your liability for what you sell. A broker can read the agreement and show you which risks it puts on you.",
      },
      {
        question: "Is cash stolen from a machine covered?",
        answer:
          "It may be, where money and theft coverage is purchased, but cash usually has its own lower limit and conditions. Insurers may ask how often you collect, how machines are secured and whether there was visible forced entry. If machines hold a lot of cash between collections, ask your broker what limit fits, or whether card readers would reduce the exposure.",
      },
      {
        question: "Why does a vending business need product liability?",
        answer:
          "If someone alleges illness or injury from a snack, drink or fresh item you sold, the claim can name you even though you didn't make the product. General liability policies usually include products coverage, but it should reflect what you actually sell. Fresh and prepared food generally gets closer review than sealed snacks, so describe your product mix accurately when you apply.",
      },
      {
        question: "Can I use my personal vehicle to restock machines?",
        answer:
          "Using a vehicle to run a vending route is business use, and a personal auto policy may not respond to it. Talk to your broker about whether the vehicle needs a commercial auto policy or a change to your existing one. Remember that stock and cash carried in the vehicle are usually covered, if at all, under your property program rather than the auto policy.",
      },
      {
        question: "What if a machine breaks down and the stock spoils?",
        answer:
          "Standard property coverage often excludes mechanical or electrical breakdown. Equipment breakdown, where purchased, may help with certain repair costs, and a spoilage endorsement may address perishable stock lost when refrigeration fails. Both are subject to wording, limits and deductibles. Older machines and missing maintenance records can affect what an insurer will offer.",
      },
      {
        question: "What details help with a vending machine insurance quote?",
        answer:
          "A list of machines with their locations and values, the products you sell, how often you collect cash and how much is typically inside, the vehicles and drivers on your route, where you store stock, your annual sales, and copies of any location agreements that set insurance requirements. Accurate machine counts help avoid gaps when you add new sites.",
      },
    ],
    ctaHeading: "Running a vending route?",
    ctaSubhead:
      "Tell us about your machines, locations and products — we'll compare programs that fit how your route actually works.",
    serviceName: "Vending Machine Insurance",
  },

  // ─── Marketing agencies ─────────────────────────────────────────────────
  {
    slug: "marketing-agency-insurance",
    category: "commercial",
    photographySlug: "professional-offices-insurance",
    metaTitle:
      "Marketing Agency Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for marketing, advertising, design and social media agencies in Windsor-Essex and across Ontario — errors and omissions, media liability, cyber and office coverage.",
    headline: "Marketing Agency Insurance",
    subhead:
      "Insurance for marketing, advertising, design and social media agencies — built around client claims over your work, the content you publish, and the data and accounts you manage. An agency's biggest exposures usually aren't physical: a campaign that misses a launch date, an image used without the right licence, or a client's social account taken over while you hold the password. Many client contracts also require proof of insurance before work starts.",
    quoteHref: QUOTE_PROFESSIONAL,
    quoteLabel: "Get an Agency Quote",
    coverageIntro:
      "Agency coverage is organized around professional errors, the content you create and publish, the client data and accounts you handle, and your office — because a mistake in your work, a copyright claim and a data breach are treated as different kinds of claims.",
    coverageTypes: [
      {
        id: "errors-omissions",
        title: "Errors & Omissions",
        shortLabel: "E&O",
        description:
          "May help respond to certain claims alleging that your services, advice or a missed deliverable caused a client financial loss — subject to policy terms, exclusions, limits and the claims-made conditions of the policy.",
        detailTitle: "A missed launch can become a claim",
        detailDescription:
          "Errors and omissions, also called professional liability, is generally designed for claims that your work fell short — a pricing error in an ad, a campaign that ran on the wrong dates, a strategy a client says cost them sales. These policies are usually claims-made, so the dates when the work was done and when the claim is reported both matter. A clear scope of work in each contract helps define what you promised.",
        icon: Briefcase,
      },
      {
        id: "media-liability",
        title: "Media & Content Liability",
        shortLabel: "Media",
        description:
          "Where included or purchased, media liability may help respond to certain claims alleging copyright or trademark infringement, defamation or invasion of privacy in content you create — subject to wording and exclusions.",
        detailTitle: "Images, music and slogans carry rights",
        detailDescription:
          "Agencies publish a lot of material on behalf of clients: photos, video, music, copy and taglines. A claim that you used an image without the right licence, or that a slogan infringes a trademark, may not fall under a basic professional liability form. Some agency policies combine E&O and media liability; others need it added. Keep licence records for stock and music you use.",
        icon: Laptop,
      },
      {
        id: "cyber-privacy",
        title: "Cyber & Privacy",
        shortLabel: "Cyber",
        description:
          "Cyber insurance may help address certain costs after a data breach, ransomware event or account takeover, and certain claims from clients whose data or accounts were affected — subject to policy terms, sub-limits and security requirements.",
        detailTitle: "You hold the keys to your clients' accounts",
        detailDescription:
          "Agencies often manage client email lists, ad accounts and social media logins. A phishing email that leads to a hijacked account or a leaked customer list can mean response costs for you and claims from clients. Insurers may ask about multi-factor authentication, password management and backups. Social engineering and funds-transfer fraud are often limited or need to be added separately.",
        icon: Lock,
      },
      {
        id: "office-liability",
        title: "Office, Equipment & General Liability",
        shortLabel: "Office",
        description:
          "Commercial property may help cover computers, cameras and office contents against covered loss, and general liability may help respond to certain bodily injury or property damage claims — such as a visitor's fall or damage at a client's shoot location.",
        detailTitle: "Laptops and cameras leave the office",
        detailDescription:
          "Production gear and laptops often travel to client sites and shoots, so ask whether equipment is covered away from your office. General liability addresses physical injury and property damage — not claims about the quality of your work, which belong under errors and omissions. A home-based agency may find that a home policy does not respond to business equipment.",
        icon: Building2,
      },
    ],
    whoItIsFor:
      "For marketing, advertising, branding, web design, content and social media agencies — and solo consultants — across Windsor-Essex and Ontario, reviewed through an independent broker who can coordinate professional, media and cyber coverage.",
    considerations: [
      {
        title: "Client contracts that require insurance",
        description:
          "Larger clients often ask for a certificate showing professional liability, general liability and sometimes cyber at set limits, and may want indemnity clauses signed. Send contracts to your broker before you sign so you know what you're agreeing to.",
      },
      {
        title: "Claims-made timing",
        description:
          "Professional and cyber policies are usually claims-made. Keeping coverage continuous, and knowing your retroactive date, matters if a client complains about work you did months or years earlier.",
      },
      {
        title: "Licensed content and user-generated material",
        description:
          "Stock photos, music, fonts and influencer content each come with licence terms. Keep records of what you licensed and for which client. Claims over borrowed or unlicensed content are a common source of disputes.",
      },
      {
        title: "Freelancers and subcontractors",
        description:
          "If you hand work to freelancers, ask whether your policy covers their work done on your behalf, and whether you should ask them to carry their own coverage.",
      },
      {
        title: "Data you collect for clients",
        description:
          "Running contests, email campaigns or lead forms means handling personal information. How you store, share and delete that data affects both your privacy risk and how insurers view your application.",
      },
    ],
    relatedLinks: [
      { label: "Professional Liability", href: "/professional-liability-insurance/" },
      { label: "Cyber Insurance", href: "/cyber-insurance/" },
      { label: "Professional Offices", href: "/professional-offices-insurance/" },
      { label: "Small Business Insurance", href: "/small-business-insurance/" },
    ],
    faqTitle: "Marketing agency insurance FAQ",
    faqItems: [
      {
        question: "What's the difference between E&O and general liability for an agency?",
        answer:
          "General liability is mainly for bodily injury and property damage — a visitor who slips in your office, or a light stand that damages a client's floor at a shoot. Errors and omissions is for claims that your work or advice caused a client a financial loss, like a campaign error or a missed deadline. Most agencies need both, and they don't substitute for each other.",
      },
      {
        question: "Am I covered if a client says we used an image without permission?",
        answer:
          "That depends on whether your policy includes media liability. Copyright and trademark claims are often excluded from basic professional liability forms and covered only where media liability is included or added. Even then, coverage is subject to the policy wording and exclusions. Keeping licence records for every image, track and font you use makes these claims easier to defend.",
      },
      {
        question: "Do I need cyber insurance if I don't store much data?",
        answer:
          "Many agencies hold more than they think: client email lists, ad-account access, social media logins and contest entries. A hijacked account or a phishing attack can cause costs even without a large database. Cyber insurance may help with certain response costs and claims, subject to the policy. Insurers often require multi-factor authentication before they'll offer coverage.",
      },
      {
        question: "A client contract asks for a set amount of coverage. What do I do?",
        answer:
          "Send the contract's insurance section to your broker before you sign. Contracts often ask for specific types of coverage and limits, additional insured status and a certificate. Your broker can tell you whether your current program meets the requirement, what it would cost to change, and whether any indemnity wording goes beyond what insurance will respond to.",
      },
      {
        question: "I'm a one-person agency working from home. Do I need a business policy?",
        answer:
          "Usually, yes. A home policy may not respond to business equipment or to claims from clients, and it won't include errors and omissions. Solo consultants can often get a combined professional and general liability policy sized for their revenue, and add cyber where they manage client accounts or data. It's worth reviewing before your first larger contract.",
      },
      {
        question: "What details help with a marketing agency insurance quote?",
        answer:
          "Your services and the industries you work for, annual revenue and your largest client's share of it, number of staff and freelancers, sample client contracts, any past claims or disputes, how you license content, your data security practices such as multi-factor authentication and backups, and the value of computers and production equipment.",
      },
    ],
    ctaHeading: "Running a marketing or creative agency?",
    ctaSubhead:
      "Tell us about your services, clients and contracts — we'll compare professional, media and cyber options for your agency.",
    serviceName: "Marketing Agency Insurance",
  },

  // ─── DJs and music studios ──────────────────────────────────────────────
  {
    slug: "dj-music-studio-insurance",
    category: "commercial",
    photographySlug: "event-liability-insurance",
    metaTitle:
      "DJ & Music Studio Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for mobile DJs, recording studios and rehearsal spaces in Windsor-Essex and across Ontario — gear on the road, venue certificates, studio equipment and liability.",
    headline: "DJ & Music Studio Insurance",
    subhead:
      "Insurance for mobile DJs, recording studios, rehearsal spaces and audio production businesses — built around your gear, the venues you play and the clients who visit your studio. For a working DJ, the gear is the business, and it spends much of its time in vehicles and venues rather than a locked building. Venues and wedding halls often won't let you set up without a certificate, and a studio adds client equipment, recordings and visitors to the picture.",
    quoteHref: QUOTE_BUSINESS,
    quoteLabel: "Get a DJ or Studio Quote",
    coverageIntro:
      "Coverage for DJs and studios is organized around equipment wherever it is, liability at venues and in your studio, and the income a loss can interrupt — because gear in a van, a guest tripping on a cable and a flooded studio are three different claims.",
    coverageTypes: [
      {
        id: "equipment-anywhere",
        title: "Gear at Venues & in Transit",
        shortLabel: "Gear",
        description:
          "Equipment floater coverage may help cover decks, speakers, lighting, instruments and laptops against covered loss while at venues, in transit or in storage — subject to policy terms, limits, deductibles and conditions such as vehicle theft rules.",
        detailTitle: "Most of your losses happen away from home",
        detailDescription:
          "A standard property policy is tied to an address. Mobile DJs usually need an equipment floater that follows the gear to gigs and on the road. Theft from an unattended vehicle is a common claim, and many policies have conditions about locked vehicles, visible gear or overnight parking. Keep a list of serial numbers and receipts, and ask how items are valued after a loss.",
        icon: Speaker,
      },
      {
        id: "venue-liability",
        title: "Venue & Event Liability",
        shortLabel: "Liability",
        description:
          "Commercial general liability may help respond to certain third-party claims — a guest who trips over a cable, a speaker that falls, or damage to a venue's floor or walls — subject to policy terms, exclusions and limits.",
        detailTitle: "The hall wants your certificate before load-in",
        detailDescription:
          "Wedding halls, clubs and corporate venues often require a certificate of insurance and ask to be named as an additional insured. Requests usually need a few days' notice, so keep your broker's details handy during wedding season. Liability for alcohol served at an event usually sits with whoever serves it, not the DJ, but check your contract for indemnity clauses that shift responsibility to you.",
        icon: Users,
      },
      {
        id: "studio-property",
        title: "Studio Equipment & Premises",
        shortLabel: "Studio",
        description:
          "Commercial property may help cover consoles, microphones, acoustic treatment and leasehold improvements at your studio against covered loss, and general liability may help with certain visitor injury claims — subject to policy terms.",
        detailTitle: "Your studio's fit-out is an investment too",
        detailDescription:
          "Recording and rehearsal studios combine expensive equipment with build-outs like sound isolation and treatment. Water, fire and electrical surges are common concerns. Ask whether surge damage to electronics is covered or needs equipment breakdown, and whether client instruments and gear left at the studio are included — they often need specific coverage as property in your care.",
        icon: Building2,
      },
      {
        id: "business-income",
        title: "Business Income & Recordings",
        shortLabel: "Income",
        description:
          "Where purchased, business interruption may help replace certain lost income after a covered loss stops you from working, and valuable papers or media coverage may address certain costs to recreate recordings — subject to wording and limits.",
        detailTitle: "Lost sessions and lost files cost money",
        detailDescription:
          "If a fire closes your studio, sessions get cancelled. Business interruption, where purchased, is designed for that kind of income loss after a covered event. Recordings and project files are harder: many policies cover only the blank media unless valuable papers or data coverage is added. Off-site and cloud backups are still the best protection.",
        icon: Briefcase,
      },
    ],
    whoItIsFor:
      "For mobile and wedding DJs, recording and mixing studios, rehearsal spaces, podcast studios and live sound providers across Windsor-Essex and Ontario — reviewed through an independent broker who can follow your gear from the studio to the venue.",
    considerations: [
      {
        title: "Full list of gear with values",
        description:
          "Keep an up-to-date list of every item with its serial number and replacement value. Insurers usually want it to set limits, and it makes claims faster. Add new gear when you buy it.",
      },
      {
        title: "Vehicle theft conditions",
        description:
          "Many equipment policies limit or exclude theft from unattended vehicles unless the vehicle was locked and the gear was out of sight, or limit overnight parking. Read these conditions before a long weekend of gigs.",
      },
      {
        title: "Venue contracts",
        description:
          "Venue and client contracts may ask for specific liability limits, additional insured wording and indemnity clauses. Send them to your broker before you sign, especially for festivals and corporate events.",
      },
      {
        title: "Hired help and other performers",
        description:
          "If you bring assistants, MCs, lighting techs or other acts, ask whether your policy covers them and whether they need their own coverage.",
      },
      {
        title: "Home studios",
        description:
          "A studio in your home that earns income or has clients visit may not be covered by a home policy. Tell your home insurer and your broker about it so there's no gap.",
      },
    ],
    relatedLinks: [
      { label: "Event Liability", href: "/event-liability-insurance/" },
      { label: "Equipment Breakdown", href: "/equipment-breakdown-insurance/" },
      { label: "Business Interruption", href: "/business-interruption-insurance/" },
      { label: "Small Business Insurance", href: "/small-business-insurance/" },
    ],
    faqTitle: "DJ & music studio insurance FAQ",
    faqItems: [
      {
        question: "Is this the same as event liability insurance?",
        answer:
          "No. Event liability is usually bought by whoever is hosting an event, for that one event. As a DJ or studio you need ongoing coverage for your own business: your equipment wherever it goes, your liability at every venue you work, and your studio if you have one. Venues often want to see your own certificate, not the host's event policy.",
      },
      {
        question: "Is my gear covered if it's stolen from my van?",
        answer:
          "It may be under an equipment floater, but theft from vehicles often has conditions — the vehicle locked, gear out of sight, or limits on overnight parking. Some policies exclude it unless specific conditions are met. Ask your broker exactly what the theft-from-vehicle rules are on your policy, because it's one of the most common DJ claims.",
      },
      {
        question: "How do I get a certificate for a wedding venue?",
        answer:
          "Send your broker the venue's name, address, event date and any wording they require, such as being named as an additional insured. Most certificates can be issued within a business day or two, but give as much notice as you can in busy season. The venue's requirements must match what your policy actually includes.",
      },
      {
        question: "Does my home insurance cover my home studio or DJ gear?",
        answer:
          "Often not fully. Home policies usually limit or exclude business property, and may not respond at all if clients visit or you earn regular income from the studio. Equipment you take to gigs also leaves the home. A separate business policy or endorsement is usually needed — talk to your broker and tell your home insurer about the business use.",
      },
      {
        question: "Are clients' instruments left at my studio covered?",
        answer:
          "Not automatically. Property owned by others and left in your care often needs specific coverage on your policy, with its own limits. If artists regularly leave instruments, amps or drives at your studio, tell your broker so it can be included, and keep a simple sign-in record of what's left with you.",
      },
      {
        question: "What details help with a DJ or studio insurance quote?",
        answer:
          "A list of your equipment with replacement values, how many events you play each year and what kinds, typical venues and their insurance requirements, your annual revenue, whether you have a studio and where, any staff or helpers, how you transport and store gear, and any past claims. Studio owners should also describe their build-out and security.",
      },
    ],
    ctaHeading: "DJ, producer or studio owner?",
    ctaSubhead:
      "Tell us about your gear, gigs and studio — we'll compare programs that follow your equipment wherever you work.",
    serviceName: "DJ & Music Studio Insurance",
  },

  // ─── Martial arts and MMA gyms ──────────────────────────────────────────
  {
    slug: "martial-arts-mma-insurance",
    category: "commercial",
    photographySlug: "fitness-gym-insurance",
    metaTitle:
      "Martial Arts & MMA Gym Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for martial arts schools, MMA gyms, boxing, BJJ and karate clubs in Windsor-Essex and across Ontario — participant injury, instructor liability, events and youth programs.",
    headline: "Martial Arts & MMA Gym Insurance",
    subhead:
      "Insurance for martial arts schools and MMA gyms — including boxing, Brazilian jiu-jitsu, Muay Thai, karate and taekwondo — built around contact training, instructors and youth programs. Contact training changes how insurers look at a gym. Many general fitness policies limit or exclude sparring and combat sports, so a martial arts school usually needs a program written with those activities in mind, especially where you run competitions or teach children.",
    quoteHref: QUOTE_BUSINESS,
    quoteLabel: "Get a Martial Arts Quote",
    coverageIntro:
      "Martial arts coverage is organized around participant injury, instructor liability, your mats and equipment, and — where you teach youth — abuse coverage reviewed on its own, because contact training creates claims that a general fitness policy may not be built for.",
    coverageTypes: [
      {
        id: "participant-liability",
        title: "Participant & Premises Liability",
        shortLabel: "Liability",
        description:
          "Liability written for martial arts may help respond to certain claims from students or visitors injured during training or on your premises — subject to policy terms, exclusions for specific activities, and limits.",
        detailTitle: "Sparring is the reason for a specialized policy",
        detailDescription:
          "A standard gym policy may limit or exclude injuries from contact sparring, combat sports or competition. Martial arts programs are usually written for the specific disciplines you teach, and insurers may ask about sparring rules, protective gear, belt or skill levels and how you pair students. Participant-to-participant injury claims are a key question to ask about, since some policies treat them differently.",
        icon: Shield,
      },
      {
        id: "instructor-liability",
        title: "Instructor & Coaching Liability",
        shortLabel: "Instructors",
        description:
          "Professional or instructor liability may help respond to certain claims alleging improper instruction, supervision or technique coaching — subject to policy definitions, exclusions and limits.",
        detailTitle: "Claims often focus on supervision",
        detailDescription:
          "When a student is hurt, the claim may say an instructor taught a technique poorly, didn't supervise properly or let mismatched students spar. Insurers may ask about instructor certifications, ratios during sparring, and whether coaches are employees or contractors. Visiting instructors and seminars may need to be added or carry their own coverage.",
        icon: Users,
      },
      {
        id: "mats-equipment",
        title: "Mats, Cages & Equipment",
        shortLabel: "Property",
        description:
          "Commercial property may help cover mats, rings, cages, heavy bags, protective gear and leasehold improvements against covered loss such as fire, theft or water damage — subject to policy terms, limits and deductibles.",
        detailTitle: "Your training floor is a real investment",
        detailDescription:
          "Flooring, rings, cages and bag rigs can be costly to replace and may be tenant improvements in a leased unit. Schedule them at replacement value. Pro shop stock, uniforms and gear sold to students is also property, and selling it creates a small product liability exposure.",
        icon: Package,
      },
      {
        id: "abuse-coverage",
        title: "Abuse & Misconduct (Where Available)",
        shortLabel: "Abuse",
        description:
          "Where you teach children or vulnerable people, abuse or misconduct coverage may help respond to certain allegations against your organization — available as specialized coverage and not automatic on general liability.",
        detailTitle: "Kids' classes change the conversation",
        detailDescription:
          "Many martial arts schools run large youth programs. General liability forms often exclude abuse claims, so this coverage is usually reviewed separately. Insurers offering it may look at background checks, two-adult rules, change-room policies and how you handle complaints. It's designed to respond to claims against the organization, not to cover intentional acts by an individual.",
        icon: Lock,
      },
    ],
    whoItIsFor:
      "For martial arts schools, MMA and boxing gyms, BJJ, Muay Thai, karate and taekwondo clubs across Windsor-Essex and Ontario — reviewed through an independent broker who can place combat-sport programs that a general fitness policy may not cover.",
    considerations: [
      {
        title: "Which disciplines and how much contact",
        description:
          "Light-contact karate, grappling-focused BJJ and full-contact MMA are rated very differently. List every discipline you teach and whether classes include live sparring, so the policy matches what happens on your mats.",
      },
      {
        title: "Waivers help but don't replace insurance",
        description:
          "Signed waivers are a common part of risk management, but they don't stop someone from suing and may not be enforced in every case. Have a lawyer review your waiver, and keep insurance in place alongside it.",
      },
      {
        title: "Competitions, seminars and fight nights",
        description:
          "Hosting tournaments, belt gradings with guests, seminars or amateur events adds spectators, outside participants and sometimes a different venue. These may need event coverage or specific approval from your insurer — ask before you book.",
      },
      {
        title: "Youth programs and screening",
        description:
          "If you teach children, tell your broker. Background checks, supervision rules and a written safeguarding policy affect whether abuse coverage is available and what it costs.",
      },
      {
        title: "Open mats and drop-ins",
        description:
          "Unsupervised open mats, drop-in visitors from other gyms and members training outside scheduled classes can be treated differently by insurers. Have visitors sign in and sign a waiver, and confirm your policy covers these sessions.",
      },
    ],
    relatedLinks: [
      { label: "Fitness & Gym Insurance", href: "/fitness-gym-insurance/" },
      { label: "Event Liability", href: "/event-liability-insurance/" },
      { label: "Daycare & Private School", href: "/daycare-private-school-insurance/" },
      { label: "Small Business Insurance", href: "/small-business-insurance/" },
    ],
    faqTitle: "Martial arts & MMA gym insurance FAQ",
    faqItems: [
      {
        question: "Why can't I just use a regular gym insurance policy?",
        answer:
          "You might, but check carefully. Many general fitness policies limit or exclude injuries from sparring, combat sports or competition, which are the main risks in a martial arts school. A program written for martial arts is built around the disciplines you teach and how contact is managed. Your broker can compare the wording on each so you know what's actually covered.",
      },
      {
        question: "Are students injured while sparring each other covered?",
        answer:
          "It depends on the policy. Some martial arts programs include participant-to-participant injury claims; others limit or exclude them. Insurers may look at your sparring rules, protective gear and how students are matched by size and skill. Ask your broker this question directly before you buy, because it's the claim most martial arts schools worry about.",
      },
      {
        question: "Does a signed waiver protect my school?",
        answer:
          "A waiver can help, but it isn't a substitute for insurance. Whether a court enforces a waiver depends on how it's written, how it was presented, the activity and the facts of the injury, and waivers signed for minors raise extra questions. Keep using well-drafted waivers, have a lawyer review yours, and keep liability insurance in place.",
      },
      {
        question: "Do I need extra coverage to host a tournament or fight night?",
        answer:
          "Often, yes. Events bring spectators, outside competitors and sometimes a rented venue, and your regular policy may not extend to them. You may need event coverage or your insurer's approval. Professional or sanctioned combat events can have their own requirements. Talk to your broker well before the date, and before you sign the venue contract.",
      },
      {
        question: "We teach a lot of kids. What should we think about?",
        answer:
          "Youth programs are a big part of many schools. Abuse or misconduct coverage is often excluded from general liability and needs to be reviewed separately. Insurers offering it usually want background checks for instructors, supervision rules such as never leaving one adult alone with a child, and a written policy for handling complaints. Having these in place helps.",
      },
      {
        question: "What details help with a martial arts insurance quote?",
        answer:
          "The disciplines you teach and how much live sparring there is, number of members and their age groups, instructor qualifications and whether they're employees or contractors, any events or competitions you host, your waiver, youth safeguarding practices, the value of mats and equipment, pro shop sales, annual revenue and any past claims.",
      },
    ],
    ctaHeading: "Running a martial arts school or MMA gym?",
    ctaSubhead:
      "Tell us what you teach, who you teach and how you spar — we'll compare programs built for contact training.",
    serviceName: "Martial Arts & MMA Gym Insurance",
  },
  // ─── Banquet halls and event venues ─────────────────────────────────────
  {
    slug: "banquet-hall-insurance",
    category: "commercial",
    photographySlug: "hotel-motel-insurance",
    metaTitle: "Banquet Hall Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for banquet halls and event venues in Windsor-Essex and across Ontario — guest injuries, liquor at events, renters and outside vendors, building damage and cancelled bookings.",
    headline: "Banquet Hall Insurance",
    subhead:
      "Insurance for banquet halls, reception centres and event venues — built around the guests, renters, caterers and bars that pass through your building every week. A banquet hall hosts hundreds of people it doesn't know, at events it doesn't always run itself. Weddings, fundraisers and corporate dinners bring alcohol, outside caterers, DJs and decorators into one room, and a single cancelled weekend can mean lost deposits and income.",
    quoteHref: QUOTE_RESTAURANT,
    quoteLabel: "Get a Banquet Hall Quote",
    coverageIntro:
      "Banquet hall coverage is organized around guests and liquor at events, the renters and vendors who use your space, the building itself, and the bookings a loss can cancel — because a fall on the dance floor, a damaged ballroom and a lost wedding season are different claims.",
    coverageTypes: [
      {
        id: "guest-liability",
        title: "Guest & Premises Liability",
        shortLabel: "Liability",
        description:
          "Commercial general liability may help respond to certain claims from guests or visitors injured at your venue — a fall on a wet dance floor, a collapsed table, a crowded stairway — subject to policy terms, exclusions and limits.",
        detailTitle: "Hundreds of strangers every weekend",
        detailDescription:
          "A banquet hall's liability exposure grows with every event: guests who don't know the building, temporary staging and décor, dancing and late nights. Insurers may ask about capacity, the types of events you host, security, lighting and how floors and stairs are maintained during events. Keep incident logs and clean-up routines; they help both safety and claims.",
        icon: Users,
      },
      {
        id: "liquor-liability",
        title: "Liquor at Events",
        shortLabel: "Liquor",
        description:
          "Where purchased, liquor liability may help respond to certain claims alleging injury caused by an intoxicated guest served at your venue — subject to policy terms, exclusions and limits.",
        detailTitle: "Who's pouring matters",
        detailDescription:
          "Some halls run their own bar; others let renters or outside caterers serve. Each setup changes who carries the liquor risk and what your policy needs to say. Insurers may ask about server training, last-call times, how you handle visibly intoxicated guests and whether renters bring their own bartenders. Your policy, your renters' policies and your licence conditions should line up.",
        icon: Wine,
      },
      {
        id: "renters-vendors",
        title: "Renters, Caterers & Vendors",
        shortLabel: "Vendors",
        description:
          "Your own policy may respond to certain claims arising from events held at your hall, but outside caterers, DJs and decorators usually need their own coverage. Collecting their certificates helps keep claims where they belong.",
        detailTitle: "Make sure everyone brings their own insurance",
        detailDescription:
          "When a caterer's equipment starts a fire or a decorator's rigging falls, the claim may still name you. Rental agreements commonly require renters and vendors to carry their own liability insurance, name your hall as an additional insured and sign hold-harmless wording. Ask your broker to review your rental contract, and keep certificates on file for every event.",
        icon: FileCheck,
      },
      {
        id: "building-bookings",
        title: "Building, Contents & Lost Bookings",
        shortLabel: "Property",
        description:
          "Commercial property may help cover the building, kitchen, furniture, décor and sound and lighting against covered loss, and business interruption, where purchased, may help replace certain lost income when a covered loss cancels events.",
        detailTitle: "A fire in June can cancel the whole summer",
        detailDescription:
          "Banquet halls book months ahead, so a covered fire or water loss can wipe out a season of weddings. Business interruption is designed for that kind of income loss after a covered event, subject to the policy. Ask how deposits you may have to refund are treated, and whether equipment breakdown covers kitchen equipment, coolers and HVAC that events depend on.",
        icon: CalendarX,
      },
    ],
    whoItIsFor:
      "For banquet halls, reception centres, event and wedding venues, community and cultural halls that rent space, and catering halls across Windsor-Essex and Ontario — reviewed through an independent broker who can place liability, liquor and property together.",
    considerations: [
      {
        title: "Your bar setup",
        description:
          "Running your own bar, letting renters serve, or bringing in a licensed caterer are rated very differently. Tell your broker exactly how alcohol is served at your events, and keep that consistent with your licence.",
      },
      {
        title: "Rental agreements",
        description:
          "A strong rental contract asks renters and vendors to carry their own insurance, name your hall as an additional insured and accept responsibility for their own actions. Have your broker review it before peak season.",
      },
      {
        title: "Certificates from every vendor",
        description:
          "Collect certificates from caterers, DJs, photographers, decorators and rental companies before each event, and check the dates. An expired certificate offers little help when something goes wrong.",
      },
      {
        title: "Capacity and security",
        description:
          "Event size, late finishes and the types of events you host affect how insurers view your hall. Security staff, controlled entrances and a clear capacity limit help.",
      },
      {
        title: "Deposits and cancellations",
        description:
          "Know how your policy treats lost income and refunded deposits after a covered loss, and keep booking records that show what each event was worth.",
      },
    ],
    relatedLinks: [
      { label: "Event Liability", href: "/event-liability-insurance/" },
      { label: "Liquor Liability", href: "/liquor-liability-insurance/" },
      { label: "Restaurant Insurance", href: "/restaurant-insurance/" },
      { label: "Business Interruption", href: "/business-interruption-insurance/" },
    ],
    faqTitle: "Banquet hall insurance FAQ",
    faqItems: [
      {
        question: "How is banquet hall insurance different from event liability?",
        answer:
          "Event liability is usually bought by the person or group hosting one event. Banquet hall insurance is the venue's own ongoing program, covering your building, your staff and your liability for every event you host. Many halls require renters to buy event liability as well, so that a claim from their event isn't left only on your policy.",
      },
      {
        question: "Am I covered if a renter's guest is hurt after drinking?",
        answer:
          "It depends on who served the alcohol and what your policy includes. Where you run the bar, liquor liability on your policy may respond, subject to its terms. Where a renter or caterer serves, their coverage should usually respond first, which is why rental agreements should require it. A broker can review your setup so your policy matches how alcohol is actually served.",
      },
      {
        question: "Should I require renters and caterers to have their own insurance?",
        answer:
          "Most venues do. Asking renters and vendors to carry liability insurance, name your hall as an additional insured and sign hold-harmless wording helps keep claims from their events with their insurers. Collect certificates before each event and check the dates and limits. Your broker can suggest wording for your rental agreement.",
      },
      {
        question: "What happens to booked events if the hall is damaged?",
        answer:
          "Property coverage may help repair the building after a covered loss, and business interruption, where purchased, may help replace certain lost income while you're closed. How refunded deposits and future bookings are treated depends on the policy wording, so ask your broker to walk through a scenario like a fire in peak season before it happens.",
      },
      {
        question: "Does my policy cover damage that guests cause to the hall?",
        answer:
          "Your property policy may cover certain accidental damage to your building, subject to deductibles and exclusions. Many halls also take a damage deposit and make renters responsible in the rental agreement, so smaller damage can be recovered from the renter instead of becoming a claim on your policy.",
      },
      {
        question: "What details help with a banquet hall insurance quote?",
        answer:
          "Your building details and capacity, number of events per year and the types of events, how alcohol is served, whether you have an in-house kitchen or allow outside caterers, your rental agreement, security arrangements, annual revenue, the value of furniture, décor and sound and lighting equipment, and any past claims.",
      },
    ],
    ctaHeading: "Running a banquet hall or event venue?",
    ctaSubhead:
      "Tell us about your hall, your events and how your bar runs — we'll compare programs that fit a busy venue.",
    serviceName: "Banquet Hall Insurance",
  },
];
