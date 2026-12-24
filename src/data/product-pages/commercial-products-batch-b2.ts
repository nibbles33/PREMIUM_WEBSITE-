import {
  Beer,
  Briefcase,
  Building2,
  CalendarX,
  Car,
  ChefHat,
  Cog,
  Droplets,
  Factory,
  FileCheck,
  Flame,
  Grape,
  HardHat,
  KeyRound,
  Laptop,
  Lock,
  Package,
  Route,
  Shield,
  Sparkles,
  Truck,
  Users,
  Wine,
  Wrench,
} from "lucide-react";
import {
  QUOTE_BUSINESS,
  QUOTE_COMMERCIAL_VEHICLES,
} from "@/data/commercial-industries";
import type { ProductPageContent } from "@/data/product-pages/types";

const QUOTE_RESTAURANT = `${QUOTE_BUSINESS}&businessType=restaurant`;
const QUOTE_CONTRACTOR = `${QUOTE_BUSINESS}&businessType=contractor`;
const QUOTE_MANUFACTURING = `${QUOTE_BUSINESS}&businessType=manufacturing`;

/**
 * Batch B (December 2026) — seven pages from the approved Batch B blueprint
 * (fiduciary dropped by owner) plus four owner-requested Windsor-Essex lines.
 * Each page is written to read differently from its closest existing page.
 * Hero photos: public/images/heroes/<slug>.webp (owner supplies). Until then
 * each page borrows the photographySlug of its closest existing page.
 */
export const commercialProductBatchB2Pages: ProductPageContent[] = [
  // ─── Bars and pubs ──────────────────────────────────────────────────────
  {
    slug: "bar-pub-insurance",
    category: "commercial",
    photographySlug: "liquor-liability-insurance",
    metaTitle: "Bar & Pub Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for bars, pubs, taverns and nightclubs in Windsor-Essex and across Ontario — liquor liability, assault and battery, late-night premises risks, equipment and closures.",
    headline: "Bar & Pub Insurance",
    subhead:
      "Insurance for bars, pubs, taverns, sports bars and nightclubs — built around a business where alcohol is the main product, not a side to the food. Late nights, crowds and intoxicated patrons create claims a restaurant rarely sees: fights, injuries after last call, and over-service allegations. Insurers look closely at how you serve, how you manage the door and how late you stay open.",
    quoteHref: QUOTE_RESTAURANT,
    quoteLabel: "Get a Bar Quote",
    coverageIntro:
      "Bar coverage is organized around liquor and over-service claims, injuries and altercations on your premises, your building and equipment, and the income a closure can cost — because a bar's biggest risks happen after dark and after drinks.",
    coverageTypes: [
      {
        id: "liquor-liability",
        title: "Liquor Liability",
        shortLabel: "Liquor",
        description:
          "Liquor liability may help respond to certain claims alleging that a patron you served caused injury or damage after being over-served — subject to policy terms, exclusions and limits.",
        detailTitle: "Your main product is also your main risk",
        detailDescription:
          "When alcohol sales make up most of your revenue, insurers rate the liquor exposure carefully. They may ask about your liquor sales, hours, server training, how staff refuse service and how you help guests get home safely. Keep written policies and incident logs — they matter if a claim arrives months after a busy night.",
        icon: Beer,
      },
      {
        id: "assault-battery",
        title: "Assault & Battery and Security",
        shortLabel: "Assault",
        description:
          "Where purchased, assault and battery coverage may help respond to certain claims arising from fights or altercations at your bar, including claims about how staff or door security responded. Many policies limit or exclude it unless it's added.",
        detailTitle: "Fights are a separate question on many policies",
        detailDescription:
          "A standard general liability form may limit or exclude claims arising from assault and battery. Bars usually need to ask for it specifically. Insurers may want to know whether you use in-house or contracted security, how door staff are trained, and whether you have cameras. Contracted security firms should carry their own insurance.",
        icon: Shield,
      },
      {
        id: "premises-liability",
        title: "Premises & Guest Liability",
        shortLabel: "Premises",
        description:
          "Commercial general liability may help respond to certain claims from guests injured on your premises — a slip on a wet floor, a fall on the patio stairs, a collapsed stool — subject to policy terms and limits.",
        detailTitle: "Crowded floors and late hours",
        detailDescription:
          "Wet floors, dim lighting, patios, stairs and live entertainment all add to slip-and-fall exposure. Regular floor checks during busy hours, good lighting and clear exits help. If you host bands, trivia nights or sports viewing events, mention them — they change crowd size and how insurers see the risk.",
        icon: Users,
      },
      {
        id: "property-income",
        title: "Building, Equipment & Lost Income",
        shortLabel: "Property",
        description:
          "Commercial property may help cover your fit-out, bar equipment, coolers, draft systems and stock against covered loss, and business interruption, where purchased, may help with certain lost income while you're closed after a covered event.",
        detailTitle: "Coolers, taps and a closed weekend",
        detailDescription:
          "A fire in the kitchen or a burst pipe can close a bar for weeks. Business interruption is designed for that kind of loss after a covered event. Ask whether equipment breakdown covers coolers and draft systems, and whether spoiled stock is included.",
        icon: Building2,
      },
    ],
    whoItIsFor:
      "For bars, pubs, taverns, sports bars, lounges and nightclubs across Windsor-Essex and Ontario — reviewed through an independent broker who can place liquor-focused risks that a standard restaurant policy may not fit.",
    considerations: [
      {
        title: "Liquor-to-food sales ratio",
        description:
          "Insurers usually ask what share of your sales comes from alcohol. Bars and nightclubs are rated differently from restaurants that serve drinks, so give an honest split.",
      },
      {
        title: "Hours and late-night operation",
        description:
          "Closing time, late-night entertainment and peak crowds all affect how insurers view your risk. Tell your broker your real hours, including special events.",
      },
      {
        title: "Server training and refusal policies",
        description:
          "Documented responsible-service training, refusal logs and safe-ride practices help show insurers how you manage over-service risk.",
      },
      {
        title: "Door staff and security",
        description:
          "Whether you use your own staff or a security company, and how they're trained, affects assault coverage. Ask contracted security firms for their certificate.",
      },
      {
        title: "Cameras and incident reports",
        description:
          "Camera footage and written incident reports taken the same night can make a large difference when a claim is made weeks or months later.",
      },
    ],
    relatedLinks: [
      { label: "Liquor Liability", href: "/liquor-liability-insurance/" },
      { label: "Restaurant Insurance", href: "/restaurant-insurance/" },
      { label: "Banquet Halls", href: "/banquet-hall-insurance/" },
      { label: "Business Interruption", href: "/business-interruption-insurance/" },
    ],
    faqTitle: "Bar & pub insurance FAQ",
    faqItems: [
      {
        question: "Why is bar insurance different from restaurant insurance?",
        answer:
          "When most of your sales come from alcohol, insurers treat the risk differently. Late hours, crowds and intoxicated guests mean more liquor liability and assault claims than a typical restaurant sees. A bar program is usually built around those exposures first, with property and general liability alongside, rather than adding liquor as a small extra to a restaurant policy.",
      },
      {
        question: "Does my policy cover fights between customers?",
        answer:
          "Not automatically. Many general liability policies limit or exclude claims arising from assault and battery, and bars usually need to add it. Even then, it's subject to limits and conditions. Ask your broker directly whether your policy includes assault and battery, and whether it covers claims about how your staff or door security responded.",
      },
      {
        question: "What is liquor liability, in plain terms?",
        answer:
          "It's coverage that may respond when someone claims a patron you served too much went on to cause injury or damage — for example, in a crash after leaving your bar. It's subject to the policy's terms and limits. How you train staff, refuse service and help guests get home are all things insurers look at when offering it.",
      },
      {
        question: "Does closing time affect my premium?",
        answer:
          "Often, yes. Late-night hours, dance floors and live entertainment usually mean higher liquor and assault exposure, and insurers price for that. Being accurate about your hours and events matters, because a policy written for a pub that closes at 11 p.m. may not fit a nightclub that runs until close.",
      },
      {
        question: "Am I covered if a guest is hurt on my patio?",
        answer:
          "Commercial general liability may respond to certain bodily injury claims on your premises, including patios, subject to the policy. Make sure your patio is listed as part of your premises, especially if it's seasonal or on municipal property under a permit, and check whether the permit asks you to carry specific insurance.",
      },
      {
        question: "What details help with a bar insurance quote?",
        answer:
          "Your annual liquor and food sales, hours of operation, seating and standing capacity, entertainment you host, security arrangements, server training, cameras, building details and owned equipment, years in business and any past claims. A clear description of a typical busy night helps insurers understand your bar.",
      },
    ],
    ctaHeading: "Running a bar or pub?",
    ctaSubhead:
      "Tell us about your sales, hours and how you manage busy nights — we'll compare programs built for liquor-focused venues.",
    serviceName: "Bar & Pub Insurance",
  },

  // ─── Caterers ───────────────────────────────────────────────────────────
  {
    slug: "catering-insurance",
    category: "commercial",
    photographySlug: "restaurant-insurance",
    metaTitle: "Catering Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for caterers in Windsor-Essex and across Ontario — food liability, equipment on the road, venue certificates, liquor at events, vehicles and spoiled food.",
    headline: "Catering Insurance",
    subhead:
      "Insurance for caterers and event food businesses — built around food prepared in one place and served in another. A caterer's kitchen, vehicles and equipment move from venue to venue, and every event brings a new set of guests, a new building and often a venue contract asking for proof of insurance. Food illness claims, damaged venues and spoiled food are the claims that catch caterers out.",
    quoteHref: QUOTE_RESTAURANT,
    quoteLabel: "Get a Catering Quote",
    coverageIntro:
      "Catering coverage is organized around the food you serve, liability at other people's venues, equipment and food in transit, and liquor where you serve it — because your work happens in kitchens and halls you don't own.",
    coverageTypes: [
      {
        id: "food-liability",
        title: "Food & Product Liability",
        shortLabel: "Food",
        description:
          "Products coverage under commercial general liability may help respond to certain claims alleging illness or injury from food you prepared and served — subject to policy terms, exclusions and limits.",
        detailTitle: "One bad tray can reach 200 guests",
        detailDescription:
          "A single event can mean hundreds of people eating food you made hours earlier. Insurers may ask about food safety training, how you hold temperatures during transport and service, allergen labelling and your commissary kitchen. Keep temperature logs for each event — they help both safety and claims.",
        icon: ChefHat,
      },
      {
        id: "venue-liability",
        title: "Venue & Event Liability",
        shortLabel: "Venues",
        description:
          "General liability may help respond to certain claims for injury or damage at venues where you work — a guest burned by a chafing dish, a scorched floor, a damaged wall — subject to policy terms. Venues usually want a certificate first.",
        detailTitle: "Most venues ask for your certificate",
        detailDescription:
          "Banquet halls, wedding venues and corporate clients commonly ask caterers for a certificate of insurance naming them as additional insured. Requests often come with tight deadlines in wedding season. Read venue contracts for indemnity wording that makes you responsible for more than your own work.",
        icon: FileCheck,
      },
      {
        id: "equipment-transit",
        title: "Equipment & Food in Transit",
        shortLabel: "Equipment",
        description:
          "Equipment floater coverage may help cover chafing dishes, warmers, tents and serving equipment away from your kitchen, and spoilage coverage, where purchased, may address food lost when refrigeration fails — subject to limits.",
        detailTitle: "Your kitchen goes on the road",
        detailDescription:
          "Equipment that travels to events usually needs coverage that follows it, not just coverage at your kitchen's address. Spoiled food after a refrigeration breakdown or a vehicle accident is a separate question — ask whether your policy addresses it.",
        icon: Package,
      },
      {
        id: "vehicles-liquor",
        title: "Vehicles & Liquor at Events",
        shortLabel: "Vehicles",
        description:
          "Commercial auto may help respond to certain claims involving vans used for deliveries and events. Where you serve alcohol, liquor liability, where purchased, may help with certain over-service claims.",
        detailTitle: "Deliveries and bars add their own risks",
        detailDescription:
          "A personal auto policy may not respond to a vehicle used for catering deliveries. If you run bars at events, insurers will ask how alcohol is served and who holds the licence. Your liquor coverage should match how you actually operate at each event.",
        icon: Truck,
      },
    ],
    whoItIsFor:
      "For full-service and drop-off caterers, event food companies, personal chefs and commissary kitchens across Windsor-Essex and Ontario — reviewed through an independent broker who can follow your kitchen from venue to venue.",
    considerations: [
      {
        title: "Food safety and allergens",
        description:
          "Food handler certification, temperature logs and clear allergen labelling are among the first things insurers ask about. Keep them consistent across every event.",
      },
      {
        title: "Venue contracts",
        description:
          "Send venue and client contracts to your broker before you sign. Some ask for higher limits or broad indemnity than your policy provides.",
      },
      {
        title: "Do you serve alcohol?",
        description:
          "Running bars at events changes your risk and your coverage needs. Tell your broker whether you serve alcohol, and under whose licence.",
      },
      {
        title: "Staff and subcontractors",
        description:
          "Temporary servers, bartenders and rental companies may need their own coverage. Ask whether your policy covers people you hire for single events.",
      },
      {
        title: "Your kitchen location",
        description:
          "Whether you rent a commissary, own a kitchen or cook from a licensed home kitchen affects property and liability coverage. Describe it accurately.",
      },
    ],
    relatedLinks: [
      { label: "Restaurant Insurance", href: "/restaurant-insurance/" },
      { label: "Food Truck Insurance", href: "/food-truck-insurance/" },
      { label: "Banquet Halls", href: "/banquet-hall-insurance/" },
      { label: "Event Liability", href: "/event-liability-insurance/" },
    ],
    faqTitle: "Catering insurance FAQ",
    faqItems: [
      {
        question: "Is catering insurance the same as restaurant insurance?",
        answer:
          "Not quite. A restaurant's risk is mostly at one address. A caterer's food, staff and equipment move to venues you don't control, so coverage needs to follow you there. Venue certificates, equipment in transit and food held for hours before service are bigger issues for caterers, and a good program is built around them.",
      },
      {
        question: "A venue wants to be named on my policy. What do I do?",
        answer:
          "Send your broker the venue's name, address, event date and the wording they require. Most venues ask to be named as an additional insured on a certificate. It can usually be issued within a business day or two, but in busy season give as much notice as possible. The certificate has to match what your policy actually includes.",
      },
      {
        question: "Am I covered if guests get sick after an event?",
        answer:
          "Products coverage under general liability may respond to certain claims alleging illness from food you served, subject to the policy. Insurers will look at food safety practices, temperature control and allergen handling. Keeping temperature logs and ingredient records for each event makes these claims easier to handle.",
      },
      {
        question: "Is my equipment covered when it's at a venue?",
        answer:
          "Only if your policy follows it. Equipment kept at your kitchen may be covered there, but chafing dishes, warmers and tents at a venue or in your van often need an equipment floater. Ask your broker how equipment away from your kitchen is covered and how it's valued after a loss.",
      },
      {
        question: "Do I need liquor liability if the venue runs the bar?",
        answer:
          "If the venue or another licensed provider serves the alcohol, their coverage usually responds to liquor claims. If you serve, even occasionally, you should ask about liquor liability. Be clear with your broker about who holds the licence and who pours at your events.",
      },
      {
        question: "What details help with a catering insurance quote?",
        answer:
          "Your annual sales and number of events, the types of events and typical guest counts, your kitchen setup, food safety training, whether you serve alcohol, the vehicles you use, the value of equipment that travels, staff and temporary help, and copies of venue contracts you regularly sign.",
      },
    ],
    ctaHeading: "Running a catering business?",
    ctaSubhead:
      "Tell us about your events, kitchen and equipment — we'll compare programs that follow your food from kitchen to venue.",
    serviceName: "Catering Insurance",
  },

  // ─── Courier and delivery ───────────────────────────────────────────────
  {
    slug: "courier-delivery-insurance",
    category: "commercial",
    photographySlug: "commercial-auto-insurance",
    metaTitle:
      "Courier & Delivery Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for courier, last-mile and delivery businesses in Windsor-Essex and across Ontario — commercial auto, cargo, customer contracts and drivers.",
    headline: "Courier & Delivery Insurance",
    subhead:
      "Insurance for courier, last-mile and local delivery businesses — built around vans on the road all day, other people's parcels and the contracts you deliver under. Courier work means lots of stops, tight schedules and goods that aren't yours. Contracts with shippers and delivery platforms often set specific insurance requirements, and whether your drivers are employees or contractors changes how coverage is arranged.",
    quoteHref: QUOTE_COMMERCIAL_VEHICLES,
    quoteLabel: "Get a Courier Quote",
    coverageIntro:
      "Courier coverage is organized around your vehicles, the goods you carry, your liability at pickup and delivery points, and the contracts you work under — because a busy delivery day combines driving risk with responsibility for other people's property.",
    coverageTypes: [
      {
        id: "commercial-auto",
        title: "Commercial Auto",
        shortLabel: "Vehicles",
        description:
          "Commercial auto may help respond to certain claims involving your delivery vans, cars and trucks — collisions, injuries and damage — subject to Ontario auto policy terms and the drivers listed.",
        detailTitle: "Hundreds of stops a day",
        detailDescription:
          "Frequent stops, parking in tight spots and backing into driveways add up. Insurers look at driver records, vehicle types, delivery areas and how many hours vehicles are on the road. A personal auto policy may not respond to a vehicle used for paid deliveries, so business use needs to be insured properly.",
        icon: Truck,
      },
      {
        id: "cargo",
        title: "Cargo & Goods in Transit",
        shortLabel: "Cargo",
        description:
          "Motor truck cargo or goods in transit coverage may help respond to certain loss or damage to customers' parcels while in your care — subject to limits, exclusions and conditions such as unattended vehicle rules.",
        detailTitle: "The parcels aren't yours",
        detailDescription:
          "Theft from vans and damage in handling are common courier claims. Many cargo forms exclude certain goods (cash, jewellery, electronics over set values) and have conditions about locked, unattended vehicles. Match your cargo limit to the value you typically carry, not your average parcel.",
        icon: Package,
      },
      {
        id: "general-liability",
        title: "General Liability at Pickup & Delivery",
        shortLabel: "Liability",
        description:
          "Commercial general liability may help respond to certain claims for injury or property damage at customers' premises — a dolly that damages a floor, a parcel dropped on someone's foot — subject to policy terms.",
        detailTitle: "Risk at every doorstep",
        detailDescription:
          "Auto policies respond to driving; general liability is for what happens on foot at pickup and delivery points. Shippers and commercial customers often ask for both on a certificate before you start.",
        icon: Shield,
      },
      {
        id: "contracts-drivers",
        title: "Contracts & Driver Arrangements",
        shortLabel: "Contracts",
        description:
          "Shipper, retailer and platform contracts often set required limits and additional insured wording. Whether drivers are employees, owner-operators or contractors affects who carries which coverage.",
        detailTitle: "Read the contract before you sign",
        detailDescription:
          "Delivery contracts can ask for specific auto and cargo limits, and some shift liability to you. If you use owner-operators or contractors with their own vehicles, confirm who insures those vehicles and the goods. Your broker can review contract requirements before you commit.",
        icon: FileCheck,
      },
    ],
    whoItIsFor:
      "For courier companies, last-mile and same-day delivery businesses, medical and legal couriers, and owner-operators across Windsor-Essex and Ontario — reviewed through an independent broker who can place auto, cargo and liability together.",
    considerations: [
      {
        title: "Driver records and hiring",
        description:
          "Driver abstracts and experience matter a great deal. Have a consistent hiring standard, check records regularly and tell your broker before adding new drivers.",
      },
      {
        title: "What you carry",
        description:
          "Pharmaceuticals, documents, electronics, food and general parcels are rated differently. Describe your typical and highest-value loads accurately.",
      },
      {
        title: "Employees vs. contractors",
        description:
          "If drivers use their own vehicles or work as contractors, confirm in writing who insures the vehicle and the cargo.",
      },
      {
        title: "Delivery area and cross-border work",
        description:
          "Local, regional and cross-border delivery are different risks. Tell your broker if any routes go into the United States.",
      },
      {
        title: "Vehicle security",
        description:
          "Locked vans, alarms, GPS tracking and rules about unattended vehicles can affect cargo coverage and the cost of it.",
      },
    ],
    relatedLinks: [
      { label: "Commercial Auto / Fleet", href: "/commercial-auto-insurance/" },
      { label: "Cargo / Freight", href: "/cargo-freight-insurance/" },
      { label: "Freight Brokers", href: "/freight-broker-insurance/" },
      { label: "Trucking Insurance", href: "/trucking-insurance/" },
    ],
    faqTitle: "Courier & delivery insurance FAQ",
    faqItems: [
      {
        question: "Can I use my personal auto policy for deliveries?",
        answer:
          "Usually not. Paid delivery is business use, and a personal auto policy may not respond to it. You may need a commercial auto policy or a specific change to your existing one. Talk to your broker before you start, because a claim during an uninsured delivery can leave you personally responsible.",
      },
      {
        question: "Are the parcels I carry covered by my auto insurance?",
        answer:
          "Generally no. Auto insurance is for the vehicle and driving liability. Customers' goods are usually covered, if at all, under motor truck cargo or goods in transit coverage, which has its own limits, exclusions and conditions about theft from unattended vehicles. Ask your broker to match your cargo limit to what you actually carry.",
      },
      {
        question: "What if a parcel is stolen from my van?",
        answer:
          "Cargo coverage may respond to certain theft, subject to conditions. Many policies require the vehicle to be locked with keys removed, and some limit theft from unattended vehicles at certain times. Read those conditions carefully, since theft during a quick stop is one of the most common courier claims.",
      },
      {
        question: "Do my drivers need their own insurance?",
        answer:
          "It depends on how they work. Employees driving your vehicles are usually covered under your commercial auto policy as listed drivers. Owner-operators or contractors using their own vehicles typically need their own commercial auto coverage, and contracts should say who insures the cargo. Get this in writing.",
      },
      {
        question: "A shipper wants a certificate with specific limits. Can you help?",
        answer:
          "Yes. Send the contract's insurance section to your broker. Shippers and retailers often ask for set auto, cargo and general liability limits and to be named as additional insured. Your broker can tell you whether your current program meets the requirement and issue the certificate.",
      },
      {
        question: "What details help with a courier insurance quote?",
        answer:
          "Your vehicles and their use, drivers and their records, delivery areas, the types and values of goods you carry, annual revenue, whether drivers are employees or contractors, any cross-border routes, vehicle security, the contracts you deliver under, and any past claims.",
      },
    ],
    ctaHeading: "Running a courier or delivery business?",
    ctaSubhead:
      "Tell us about your vehicles, drivers and what you carry — we'll compare auto, cargo and liability programs that fit your routes.",
    serviceName: "Courier & Delivery Insurance",
  },

  // ─── Vacant buildings ───────────────────────────────────────────────────
  {
    slug: "vacant-building-insurance",
    category: "commercial",
    photographySlug: "commercial-property-insurance",
    metaTitle:
      "Vacant Building Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for vacant and unoccupied commercial buildings and homes in Windsor-Essex and across Ontario — vacancy conditions, vandalism, water damage, liability and inspections.",
    headline: "Vacant Building Insurance",
    subhead:
      "Insurance for vacant and unoccupied buildings — commercial units between tenants, properties for sale, buildings awaiting renovation and estates. Many standard property policies limit or exclude certain losses once a building has been vacant for the period set in the wording. Vacant buildings attract vandalism, break-ins and undetected water damage, so insurers want to know who checks them and how often.",
    quoteHref: QUOTE_BUSINESS,
    quoteLabel: "Get a Vacant Building Quote",
    coverageIntro:
      "Vacant building coverage is organized around the building itself, the liability that stays with an empty property, and the inspection and maintenance conditions insurers attach — because an empty building can't report its own problems.",
    coverageTypes: [
      {
        id: "vacant-property",
        title: "Vacant Property Coverage",
        shortLabel: "Property",
        description:
          "Vacant building policies may help cover certain physical loss to an unoccupied building, often on a more limited set of causes of loss than an occupied building — subject to vacancy conditions, deductibles and limits.",
        detailTitle: "Vacancy changes what a policy covers",
        detailDescription:
          "Many standard property forms reduce or remove coverage for vandalism, glass breakage, water damage or theft after a building has been vacant for a set time. A vacancy policy or endorsement is designed for that gap. Coverage may be written on named perils rather than all risks. Ask exactly which causes of loss are included.",
        icon: Building2,
      },
      {
        id: "vandalism-theft",
        title: "Vandalism, Break-ins & Theft",
        shortLabel: "Vandalism",
        description:
          "Where included, vandalism and malicious mischief coverage may help with certain damage from break-ins. Theft of fixtures, copper and wiring is often limited or excluded on vacant buildings.",
        detailTitle: "Empty buildings attract attention",
        detailDescription:
          "Broken windows, graffiti and stripped copper are common losses on vacant property. Insurers may require boarded or secured openings, working locks, lighting or alarms. Keep photos of the building's condition when it becomes vacant.",
        icon: Lock,
      },
      {
        id: "water-heat",
        title: "Water, Freezing & Heat",
        shortLabel: "Water",
        description:
          "Water damage and freezing coverage on vacant buildings usually depends on conditions — keeping the heat on, draining the plumbing, or shutting off the water. Losses where conditions weren't met may not be covered.",
        detailTitle: "A burst pipe nobody sees for weeks",
        detailDescription:
          "Undetected leaks are one of the costliest vacant building losses, especially through an Ontario winter. Policies commonly require heat to be maintained or the water system drained and shut off. Follow the condition your policy sets and keep a record that you did.",
        icon: Droplets,
      },
      {
        id: "vacant-liability",
        title: "Liability for an Empty Property",
        shortLabel: "Liability",
        description:
          "Commercial general liability may help respond to certain claims from people injured on your vacant property — a fall on an icy walkway, a trespasser injured inside — subject to policy terms.",
        detailTitle: "Liability doesn't leave with the tenant",
        detailDescription:
          "Owners remain responsible for keeping vacant property reasonably safe. Snow and ice clearing, secured entrances and regular inspections help. Keep the property's liability coverage in place even while it's empty.",
        icon: Shield,
      },
    ],
    whoItIsFor:
      "For owners of vacant commercial units, empty retail and industrial buildings, properties for sale or awaiting renovation, and estate properties across Windsor-Essex and Ontario — reviewed through an independent broker who can find markets for risks many insurers decline.",
    considerations: [
      {
        title: "Tell your insurer when a building becomes vacant",
        description:
          "Most policies require notice. Coverage can change automatically after the vacancy period in your wording, so call your broker as soon as a tenant leaves.",
      },
      {
        title: "Inspection schedule",
        description:
          "Insurers often require regular inspections, such as weekly. Keep a dated log, with photos, of every visit.",
      },
      {
        title: "Heat or drain",
        description:
          "Know whether your policy requires heat to be kept on or the plumbing drained and shut off, and follow it every winter.",
      },
      {
        title: "Securing the building",
        description:
          "Working locks, boarded openings, lighting and alarm monitoring reduce losses and may be required as policy conditions.",
      },
      {
        title: "Renovation plans",
        description:
          "If work is starting, tell your broker. Renovation may need builder's risk or different coverage than a vacancy policy.",
      },
    ],
    relatedLinks: [
      { label: "Commercial Property", href: "/commercial-property-insurance/" },
      { label: "Commercial Landlord", href: "/commercial-landlord-insurance/" },
      { label: "Builder's Risk", href: "/builders-risk-insurance/" },
      { label: "Property Management", href: "/property-management-insurance/" },
    ],
    faqTitle: "Vacant building insurance FAQ",
    faqItems: [
      {
        question: "Does my regular property policy cover a vacant building?",
        answer:
          "Maybe not fully. Many property policies limit or exclude certain losses, like vandalism, glass breakage, water damage or theft, once a building has been vacant for the period set in the wording. Read your vacancy clause or ask your broker. A vacancy permit, endorsement or separate vacant building policy is often needed.",
      },
      {
        question: "How long before a building counts as vacant?",
        answer:
          "It depends on the policy wording. Many policies use a set number of consecutive days, and some treat 'vacant' (empty of contents) differently from 'unoccupied' (furnished but not in use). Your broker can tell you exactly how your policy defines it and when coverage changes.",
      },
      {
        question: "What do insurers require for vacant buildings?",
        answer:
          "Common conditions include regular inspections, keeping heat on or draining the plumbing, securing doors and windows, removing combustible debris, and clearing snow and ice. Requirements vary by insurer. Missing a condition can affect a claim, so get the requirements in writing and keep records that you met them.",
      },
      {
        question: "Why is vacant building insurance harder to find?",
        answer:
          "Vacant buildings have more undetected losses and more vandalism, so many insurers limit how much vacant property they write. An independent broker can approach specialty markets that do. Expect more limited coverage, higher deductibles and conditions about inspections and security compared with an occupied building.",
      },
      {
        question: "Am I still liable if someone is hurt at my empty property?",
        answer:
          "Owners generally remain responsible for keeping property reasonably safe, even when it's empty. Keep general liability in place, clear snow and ice, secure entrances and inspect regularly. A liability claim from a fall on an icy walkway can arise whether or not the building has a tenant.",
      },
      {
        question: "What details help with a vacant building quote?",
        answer:
          "The address, building type, size and age, how long it has been or will be vacant and why, the inspection schedule, heating and plumbing status, security measures, plans for leasing, sale or renovation, current value and any past claims. Recent photos of the building's condition are helpful.",
      },
    ],
    ctaHeading: "Own a vacant building?",
    ctaSubhead:
      "Tell us how long it's been empty and how it's looked after — we'll find markets that write vacant property.",
    serviceName: "Vacant Building Insurance",
  },

  // ─── Contractors' equipment ─────────────────────────────────────────────
  {
    slug: "contractors-equipment-insurance",
    category: "commercial",
    photographySlug: "excavation-contractors-insurance",
    metaTitle:
      "Contractors' Equipment Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for contractors' equipment and tools in Windsor-Essex and across Ontario — excavators, skid steers, tools, rented equipment, theft and breakdown.",
    headline: "Contractors' Equipment Insurance",
    subhead:
      "Insurance for the machines and tools contractors depend on — excavators, skid steers, loaders, lifts, trailers and hand tools — wherever they are. Contractor equipment spends its life on job sites, trailers and yards, not inside an insured building. A standard property policy tied to an address may not follow it, and rented equipment comes with rental contracts that make you responsible for damage.",
    quoteHref: QUOTE_CONTRACTOR,
    quoteLabel: "Get an Equipment Quote",
    coverageIntro:
      "Contractors' equipment coverage is organized around owned machines, tools, rented and leased equipment, and the income a breakdown can cost — because your equipment moves from site to site and a stolen machine can stop a job.",
    coverageTypes: [
      {
        id: "owned-equipment",
        title: "Owned Machinery",
        shortLabel: "Machinery",
        description:
          "A contractors' equipment floater may help cover scheduled machines such as excavators, loaders, skid steers and lifts against covered loss at job sites, in transit and in storage — subject to deductibles, valuation terms and limits.",
        detailTitle: "Coverage that follows the machine",
        detailDescription:
          "Equipment floaters are usually written on a schedule listing each machine, its serial number and value. Ask whether machines are covered at replacement cost or actual cash value, and how newly purchased equipment is added. Keep the schedule up to date as you buy and sell.",
        icon: HardHat,
      },
      {
        id: "tools",
        title: "Tools & Small Equipment",
        shortLabel: "Tools",
        description:
          "Tool coverage may help with certain theft or damage to hand tools, power tools and small equipment on site, in vehicles and in trailers — often with per-item limits and conditions about vehicle theft.",
        detailTitle: "Thieves target trucks and trailers",
        detailDescription:
          "Tool theft from trucks, trailers and gang boxes is one of the most common contractor claims. Many policies require locked vehicles or containers and visible signs of forced entry. Engraving and photographing tools makes recovery and claims easier.",
        icon: Wrench,
      },
      {
        id: "rented-equipment",
        title: "Rented & Leased Equipment",
        shortLabel: "Rented",
        description:
          "Where included, rented equipment coverage may help with certain physical damage to machines you rent or lease. Rental contracts usually make you responsible for damage and loss while equipment is in your care.",
        detailTitle: "The rental contract puts it on you",
        detailDescription:
          "Rental companies often charge daily damage waivers or ask for proof of your own coverage. Confirm your policy's rented equipment limit covers the most expensive machine you rent, and whether it pays the rental company's loss of use charges while a damaged machine is repaired.",
        icon: KeyRound,
      },
      {
        id: "breakdown-income",
        title: "Breakdown & Rental Reimbursement",
        shortLabel: "Breakdown",
        description:
          "Where purchased, equipment breakdown may help with certain mechanical or electrical failure, and rental reimbursement may help pay to rent a replacement machine after a covered loss — subject to waiting periods and limits.",
        detailTitle: "A down machine stalls the job",
        detailDescription:
          "Standard floaters often exclude wear and mechanical breakdown. If a key machine failing would delay a job, ask about breakdown coverage and rental reimbursement so you can keep working while it's repaired.",
        icon: Cog,
      },
    ],
    whoItIsFor:
      "For excavation, landscaping, paving, demolition, general and trade contractors across Windsor-Essex and Ontario who own, rent or lease heavy equipment and tools — reviewed through an independent broker who can match equipment coverage to your fleet.",
    considerations: [
      {
        title: "Keep an equipment schedule",
        description:
          "List every machine with year, make, model, serial number and value. Update it when you buy, sell or trade.",
      },
      {
        title: "Where equipment is stored overnight",
        description:
          "Fenced yards, locked compounds and immobilizers reduce theft. Tell your broker how machines are secured on job sites and at your yard.",
      },
      {
        title: "GPS and immobilizers",
        description:
          "Tracking devices and key systems help recover stolen machines and may be required on high-value equipment.",
      },
      {
        title: "Renting equipment",
        description:
          "Before you rent, check that your rented equipment limit covers the machine's value and that it includes loss-of-use charges.",
      },
      {
        title: "Licensed vs. off-road",
        description:
          "Plated trucks and trailers go on your commercial auto policy. Off-road equipment usually goes on the floater. Make sure nothing falls between the two.",
      },
    ],
    relatedLinks: [
      { label: "Contractors Insurance", href: "/contractors-insurance/" },
      { label: "Excavation & Concrete", href: "/excavation-contractors-insurance/" },
      { label: "Builder's Risk", href: "/builders-risk-insurance/" },
      { label: "Equipment Breakdown", href: "/equipment-breakdown-insurance/" },
    ],
    faqTitle: "Contractors' equipment insurance FAQ",
    faqItems: [
      {
        question: "Doesn't my commercial property policy cover my equipment?",
        answer:
          "Often only at your listed address. Equipment that's on job sites, in transit or parked at a customer's property usually needs a contractors' equipment floater that follows it. Builder's risk covers the project under construction, not your machines. Ask your broker how each piece of equipment is covered wherever it is.",
      },
      {
        question: "Is my equipment covered at replacement cost?",
        answer:
          "It depends on the policy. Some floaters pay replacement cost for newer machines; others pay actual cash value, which accounts for depreciation. The difference can be large on an older excavator. Your broker can show you how each machine is valued and what a total loss would pay.",
      },
      {
        question: "What about equipment I rent?",
        answer:
          "Rental contracts usually make you responsible for damage or theft while the equipment is with you. Rented equipment coverage, where included, may respond to certain losses, subject to its limit. Check that the limit covers the most expensive machine you rent and whether loss-of-use charges are included.",
      },
      {
        question: "Are tools stolen from my truck covered?",
        answer:
          "Tool coverage may respond to certain theft from vehicles, but conditions are common: the vehicle locked, tools out of sight, or signs of forced entry. Some policies have per-item limits. Read the conditions and consider a lockable box or trailer for expensive tools.",
      },
      {
        question: "What if a machine breaks down rather than being damaged?",
        answer:
          "Standard equipment floaters often exclude wear, tear and mechanical breakdown. Equipment breakdown coverage, where available, may help with certain sudden mechanical or electrical failures. Rental reimbursement can help you rent a replacement while a covered loss is repaired. Ask about both if one machine going down would stop a job.",
      },
      {
        question: "What details help with a contractors' equipment quote?",
        answer:
          "A schedule of owned equipment with year, make, model, serial number and value; the types of work you do; where equipment is stored and how it's secured; GPS or immobilizers; how often and how much you rent; the value of tools; and any past theft or damage claims.",
      },
    ],
    ctaHeading: "Need your equipment covered on every site?",
    ctaSubhead:
      "Send us your equipment list — we'll compare floaters that follow your machines and tools wherever the job is.",
    serviceName: "Contractors' Equipment Insurance",
  },

  // ─── Insulation contractors ─────────────────────────────────────────────
  {
    slug: "insulation-contractors-insurance",
    category: "commercial",
    photographySlug: "contractors-insurance",
    metaTitle:
      "Insulation Contractors Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for insulation contractors in Windsor-Essex and across Ontario — spray foam, batt and blown-in work, fire risk, completed operations, pollution, tools and vehicles.",
    headline: "Insulation Contractors Insurance",
    subhead:
      "Insurance for insulation contractors — spray foam, blown-in, batt, rigid board and removal work in homes and commercial buildings. Insulation work happens in attics, crawlspaces and walls of occupied buildings, often near heat sources and wiring. Spray foam brings chemical, fire and odour risks, and problems with an installation can surface months later as moisture, mould or air-quality complaints.",
    quoteHref: QUOTE_CONTRACTOR,
    quoteLabel: "Get an Insulation Quote",
    coverageIntro:
      "Insulation contractor coverage is organized around damage while you work, problems that appear after you leave, contamination and air-quality claims, and your equipment and vehicles — because an installation can cause trouble long after the job is done.",
    coverageTypes: [
      {
        id: "work-liability",
        title: "General Liability While You Work",
        shortLabel: "Liability",
        description:
          "Commercial general liability may help respond to certain claims for property damage or injury during installation — a fire started near a heat source, a foot through a ceiling, overspray on a client's property — subject to policy terms.",
        detailTitle: "Attics, wiring and heat sources",
        detailDescription:
          "Working around recessed lights, chimneys, wiring and heaters creates fire risk, and attic work brings ceiling damage. Insurers may ask about the share of spray foam versus batt or blown-in work, training and certification, and the types of buildings you work in.",
        icon: Flame,
      },
      {
        id: "completed-ops",
        title: "Completed Operations",
        shortLabel: "Completed",
        description:
          "Completed operations coverage may help respond to certain claims alleging injury or damage caused by your work after the job is finished — subject to policy terms, exclusions and limits.",
        detailTitle: "Problems that appear later",
        detailDescription:
          "Claims about insulation often arrive after the job: water damage from blocked ventilation, frozen pipes, or a fire traced back to material placed too close to a heat source. Completed operations is part of most contractor liability policies, but check its limits and exclusions.",
        icon: CalendarX,
      },
      {
        id: "pollution",
        title: "Pollution & Air-Quality Claims",
        shortLabel: "Pollution",
        description:
          "Contractors pollution liability, where purchased, may help with certain claims alleging contamination, odour or air-quality problems from your work. Standard general liability often excludes pollution and mould.",
        detailTitle: "Spray foam and removal work need a closer look",
        detailDescription:
          "Off-gassing complaints after spray foam, mould linked to moisture behind insulation, and disturbance of older materials during removal are claims a general liability policy may exclude. If you do spray foam or remove old insulation, ask about contractors pollution liability specifically.",
        icon: Droplets,
      },
      {
        id: "equipment-vehicles",
        title: "Rigs, Equipment & Vehicles",
        shortLabel: "Equipment",
        description:
          "Equipment floater coverage may help cover spray rigs, blowing machines, generators and tools against covered loss, and commercial auto may respond to certain claims involving your trucks and trailers.",
        detailTitle: "A spray rig is a big investment",
        detailDescription:
          "Spray foam rigs and trailer-mounted equipment are expensive and travel to every job. Schedule them on an equipment floater, and make sure the trailer and truck are on your commercial auto policy.",
        icon: Truck,
      },
    ],
    whoItIsFor:
      "For spray foam, blown-in, batt and commercial insulation contractors, and insulation removal companies, across Windsor-Essex and Ontario — reviewed through an independent broker who can place the pollution and completed-operations coverage these trades need.",
    considerations: [
      {
        title: "Your mix of work",
        description:
          "Spray foam, blown-in, batt, rigid and removal work are rated differently. Give your broker an honest split of your revenue by type.",
      },
      {
        title: "Training and certification",
        description:
          "Manufacturer training and certification for spray foam installers can matter to insurers. Keep records for every installer.",
      },
      {
        title: "Ventilation and clearances",
        description:
          "Documenting clearances from heat sources and ventilation work on each job helps defend later claims.",
      },
      {
        title: "Removal of older insulation",
        description:
          "Removing old insulation can involve materials insurers treat as higher risk. Tell your broker if you do removal work.",
      },
      {
        title: "Subcontractors",
        description:
          "If you sub out work or work as a sub, collect and provide certificates and check additional insured requirements.",
      },
    ],
    relatedLinks: [
      { label: "Contractors Insurance", href: "/contractors-insurance/" },
      { label: "Pollution Liability", href: "/pollution-liability-insurance/" },
      { label: "Contractors' Equipment", href: "/contractors-equipment-insurance/" },
      { label: "Builders & Developers", href: "/builders-developers-insurance/" },
    ],
    faqTitle: "Insulation contractors insurance FAQ",
    faqItems: [
      {
        question: "Why do insulation contractors need pollution coverage?",
        answer:
          "Many general liability policies exclude pollution and mould. Claims about spray foam odours, air quality, or mould linked to moisture behind insulation can fall into those exclusions. Contractors pollution liability, where purchased, may respond to certain of these claims. If you do spray foam or removal work, ask your broker about it specifically.",
      },
      {
        question: "Is spray foam work rated differently from batt or blown-in?",
        answer:
          "Usually, yes. Spray foam involves chemicals, equipment and curing that insurers see as higher risk, and some markets limit how much spray foam work they'll write. Be accurate about how much of your revenue comes from spray foam, because a policy rated for batt work may not fit a mostly spray foam business.",
      },
      {
        question: "What if a homeowner finds a problem a year later?",
        answer:
          "Completed operations coverage, part of most contractor liability policies, may respond to certain claims alleging your finished work caused injury or damage. It doesn't cover the cost of redoing faulty work itself, which is usually treated as a business risk. Keeping job photos and records helps if questions come up later.",
      },
      {
        question: "Does my policy cover fire caused during installation?",
        answer:
          "General liability may respond to certain claims for property damage you cause, including fire, subject to the policy. Insurers will look at how you work around heat sources and wiring. Documented safety practices and training help, both to prevent fires and to show insurers how you manage the risk.",
      },
      {
        question: "A builder wants to be named on my policy. Is that normal?",
        answer:
          "Yes. General contractors and builders commonly ask subcontractors to name them as additional insured and to carry set liability limits. Send your broker the contract's insurance section. They can confirm whether your policy meets it and issue the certificate.",
      },
      {
        question: "What details help with an insulation contractor quote?",
        answer:
          "Your revenue split by type of insulation work, residential versus commercial jobs, installer training and certification, whether you do removal, your use of subcontractors, the value of rigs and equipment, vehicles, years in business, and any past claims.",
      },
    ],
    ctaHeading: "Run an insulation company?",
    ctaSubhead:
      "Tell us about your mix of work and your rigs — we'll compare liability, pollution and equipment options for insulation trades.",
    serviceName: "Insulation Contractors Insurance",
  },

  // ─── Restoration contractors ────────────────────────────────────────────
  {
    slug: "restoration-contractors-insurance",
    category: "commercial",
    photographySlug: "contractors-insurance",
    metaTitle:
      "Restoration Contractors Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for water, fire and mould restoration contractors in Windsor-Essex and across Ontario — mould and pollution, professional liability, equipment and care, custody or control.",
    headline: "Restoration Contractors Insurance",
    subhead:
      "Insurance for water, fire, smoke and mould restoration contractors — the companies that arrive after a loss to dry, clean and rebuild. Restoration work starts in damaged buildings full of other people's belongings, often on behalf of insurers and property managers. Mould, contents in your care and disputes over whether the drying was done right are the claims restoration companies face most.",
    quoteHref: QUOTE_CONTRACTOR,
    quoteLabel: "Get a Restoration Quote",
    coverageIntro:
      "Restoration coverage is organized around mould and contamination claims, professional decisions about drying and remediation, customers' contents in your care, and your equipment — because restoration combines contracting with cleanup and advice.",
    coverageTypes: [
      {
        id: "mould-pollution",
        title: "Mould & Pollution Liability",
        shortLabel: "Mould",
        description:
          "Contractors pollution liability, where purchased, may help respond to certain claims alleging mould growth, contamination or air-quality problems connected to your work — often excluded from standard general liability.",
        detailTitle: "Mould is the claim restoration companies fear",
        detailDescription:
          "If a property owner says mould grew because drying was incomplete, the claim may fall under a mould or pollution exclusion on a standard general liability policy. Restoration contractors usually need pollution liability that specifically includes mould. Ask how it's written and what limits apply.",
        icon: Droplets,
      },
      {
        id: "professional",
        title: "Professional & Remediation Errors",
        shortLabel: "E&O",
        description:
          "Where purchased, professional liability may help respond to certain claims alleging errors in assessments, moisture mapping, drying plans or remediation protocols that caused financial loss.",
        detailTitle: "Your judgement is part of the job",
        detailDescription:
          "Restoration involves decisions: how wet is too wet, when drying is complete, what must be removed. If an owner or insurer says your assessment was wrong, the claim may be about advice rather than physical work. Professional liability is designed for that kind of claim.",
        icon: Briefcase,
      },
      {
        id: "contents-care",
        title: "Customers' Contents in Your Care",
        shortLabel: "Contents",
        description:
          "Where included, coverage for property in your care, custody or control may help with certain loss or damage to customers' contents you pack out, store or clean — often excluded from general liability unless added.",
        detailTitle: "Pack-outs put belongings in your hands",
        detailDescription:
          "Moving furniture, electronics and keepsakes to your warehouse for cleaning means you're responsible for them. Standard general liability commonly excludes property in your care. Ask about bailee or care, custody and control coverage, and match the limit to the value you store.",
        icon: Package,
      },
      {
        id: "equipment",
        title: "Drying Equipment & Vehicles",
        shortLabel: "Equipment",
        description:
          "Equipment floater coverage may help cover air movers, dehumidifiers, air scrubbers and moisture meters at job sites and in transit, and commercial auto may respond to certain claims involving your response vehicles.",
        detailTitle: "Dozens of machines on dozens of sites",
        detailDescription:
          "Drying equipment is left running in customers' buildings for days at a time. Schedule it on a floater that covers it at job sites, and keep a log of which machines are where.",
        icon: Wrench,
      },
    ],
    whoItIsFor:
      "For water, fire, smoke and mould restoration companies, emergency mitigation contractors and contents cleaning firms across Windsor-Essex and Ontario — reviewed through an independent broker who can place mould, professional and contents coverage these firms need.",
    considerations: [
      {
        title: "Mould coverage, specifically",
        description:
          "Confirm in writing that your pollution policy includes mould. Some pollution policies limit or exclude it.",
      },
      {
        title: "Drying records",
        description:
          "Moisture readings, photos and drying logs for every job are your best defence if someone says the job wasn't finished.",
      },
      {
        title: "Insurer and program work",
        description:
          "Work for insurer programs and property managers often comes with contract requirements for limits and additional insured wording.",
      },
      {
        title: "Contents storage",
        description:
          "If you store customers' belongings, tell your broker the typical and maximum value in your warehouse at one time.",
      },
      {
        title: "Rebuild work",
        description:
          "If you also do reconstruction after mitigation, make sure your general liability and completed operations reflect that work.",
      },
    ],
    relatedLinks: [
      { label: "Contractors Insurance", href: "/contractors-insurance/" },
      { label: "Pollution Liability", href: "/pollution-liability-insurance/" },
      { label: "Professional Liability", href: "/professional-liability-insurance/" },
      { label: "Contractors' Equipment", href: "/contractors-equipment-insurance/" },
    ],
    faqTitle: "Restoration contractors insurance FAQ",
    faqItems: [
      {
        question: "Why isn't mould covered by my general liability policy?",
        answer:
          "Many general liability policies exclude pollution and mould. For a restoration company, that can remove coverage for one of your main exposures. Contractors pollution liability that specifically includes mould, where purchased, may respond to certain mould claims. Ask your broker to confirm how mould is treated on your policy.",
      },
      {
        question: "Do restoration companies need professional liability?",
        answer:
          "Often, yes. Restoration involves assessments and decisions — moisture mapping, drying plans, what to remove — that can be challenged. If someone claims your judgement caused them a financial loss, that may be a professional liability claim rather than a general liability one. Many restoration firms carry both.",
      },
      {
        question: "Are customers' belongings covered while I store them?",
        answer:
          "Not automatically. General liability commonly excludes property in your care, custody or control. If you pack out and store contents, ask about bailee or care, custody and control coverage, and set the limit to the highest value you might hold at one time.",
      },
      {
        question: "What if an insurer program sets insurance requirements?",
        answer:
          "Insurer and property manager programs often require set limits for liability, pollution and professional coverage, and additional insured wording. Send the program requirements to your broker. They can confirm whether your coverage meets them and help you close any gaps before you sign on.",
      },
      {
        question: "Is my drying equipment covered at a customer's property?",
        answer:
          "It can be if it's on an equipment floater that covers job sites. Equipment left running in a customer's home or building for days needs coverage that follows it. Keep a log of serial numbers and locations, and ask how theft from job sites is handled.",
      },
      {
        question: "What details help with a restoration insurance quote?",
        answer:
          "Your services (water, fire, mould, contents), share of mitigation versus rebuild, annual revenue, certifications and training, drying documentation practices, contents storage values, insurer program work, equipment values, vehicles, and any past claims.",
      },
    ],
    ctaHeading: "Run a restoration company?",
    ctaSubhead:
      "Tell us about your services and how you document jobs — we'll compare mould, professional and contents coverage built for restoration.",
    serviceName: "Restoration Contractors Insurance",
  },

  // ─── Tool, die and mould makers ─────────────────────────────────────────
  {
    slug: "tool-die-mould-insurance",
    category: "commercial",
    photographySlug: "manufacturing-insurance",
    metaTitle:
      "Tool, Die & Mould Maker Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for tool, die and mould makers and machine shops in Windsor-Essex and across Ontario — CNC machines, customers' tooling, product liability, breakdown and lost production.",
    headline: "Tool, Die & Mould Maker Insurance",
    subhead:
      "Insurance for tool, die and mould makers, machine shops and precision manufacturers — the shops behind Windsor-Essex's automotive supply chain. A tool and die shop runs expensive CNC, EDM and grinding equipment, often holds customers' tooling worth more than the building, and supplies parts that end up in vehicles and products sold across North America. A machine breakdown or a defective tool can stop a customer's production line.",
    quoteHref: QUOTE_MANUFACTURING,
    quoteLabel: "Get a Tool & Die Quote",
    coverageIntro:
      "Tool, die and mould coverage is organized around your machines, customers' tooling in your shop, liability for the tools and parts you supply, and the production a breakdown can cost — because your shop's value is in equipment and precision, not the building.",
    coverageTypes: [
      {
        id: "machinery",
        title: "Machinery & Equipment",
        shortLabel: "Machinery",
        description:
          "Commercial property may help cover CNC machining centres, EDM, grinders, presses and overhead cranes against covered loss such as fire or water damage — subject to valuation, deductibles and limits.",
        detailTitle: "Your machines are your business",
        detailDescription:
          "Precision equipment can take months to replace and may need to be sourced overseas. Insure machines at a value that reflects what it would actually cost to replace and install them today, and keep a current equipment list with serial numbers.",
        icon: Factory,
      },
      {
        id: "breakdown",
        title: "Equipment Breakdown & Lost Production",
        shortLabel: "Breakdown",
        description:
          "Where purchased, equipment breakdown may help with certain sudden mechanical or electrical failures, including controllers and spindles, and business interruption may help with certain lost income while production is down after a covered event.",
        detailTitle: "A failed spindle can stop a delivery",
        detailDescription:
          "Electrical surges, controller failures and mechanical breakdowns are excluded from many standard property forms. Breakdown coverage is designed for them. Ask about expediting expenses to get parts and technicians faster, and how long lead times on replacement machines affect your business interruption limit.",
        icon: Cog,
      },
      {
        id: "customer-tooling",
        title: "Customers' Tooling & Property",
        shortLabel: "Tooling",
        description:
          "Where included, coverage for property of others may help with certain loss or damage to customer-owned dies, moulds and fixtures in your shop — often limited unless the values are declared.",
        detailTitle: "The tooling on your floor may not be yours",
        detailDescription:
          "Tool and die shops often hold customers' moulds and dies for maintenance, repair or storage, sometimes worth millions. Your contract may make you responsible for them. Declare the value of customer tooling to your broker so property of others coverage matches what's actually in your shop.",
        icon: Wrench,
      },
      {
        id: "product-liability",
        title: "Product Liability & Recall",
        shortLabel: "Products",
        description:
          "Products liability may help respond to certain claims alleging injury or damage caused by tools or parts you made. Product recall and contamination coverage, where purchased, is a separate policy for recall costs.",
        detailTitle: "Your parts end up in vehicles",
        detailDescription:
          "Automotive customers commonly ask suppliers for set liability limits, U.S. coverage and recall provisions. Products liability usually excludes the cost of recalling or replacing your own product — that needs separate recall coverage. Review customer supply agreements with your broker.",
        icon: Shield,
      },
    ],
    whoItIsFor:
      "For tool and die makers, mould makers, machine shops, precision machining and fabrication shops, and automotive tier suppliers across Windsor-Essex and Ontario — reviewed through an independent broker who understands the local automotive supply chain.",
    considerations: [
      {
        title: "Declare customer tooling",
        description:
          "List the value of customer-owned dies and moulds you hold. It's often the largest gap in a tool shop's coverage.",
      },
      {
        title: "Replacement cost and lead times",
        description:
          "Value machines at today's replacement and installation cost, and factor long lead times into your business interruption limit.",
      },
      {
        title: "Customer supply agreements",
        description:
          "Automotive and OEM agreements often set liability limits, U.S. coverage, recall and additional insured requirements. Send them to your broker.",
      },
      {
        title: "Exports and U.S. customers",
        description:
          "If your tooling or parts go to U.S. customers, make sure your products liability territory and limits reflect it.",
      },
      {
        title: "Fire protection and housekeeping",
        description:
          "Sprinklers, chip and coolant management, and hot-work procedures affect how insurers see your shop.",
      },
    ],
    relatedLinks: [
      { label: "Manufacturing Insurance", href: "/manufacturing-insurance/" },
      { label: "Product Recall", href: "/product-recall-insurance/" },
      { label: "Equipment Breakdown", href: "/equipment-breakdown-insurance/" },
      { label: "Business Interruption", href: "/business-interruption-insurance/" },
    ],
    faqTitle: "Tool, die & mould maker insurance FAQ",
    faqItems: [
      {
        question: "Are customers' dies and moulds in my shop covered?",
        answer:
          "Only if your policy includes property of others at a high enough limit. Many standard policies give little or no coverage for customer-owned tooling. If you hold customers' dies or moulds, tell your broker their total value and read your supply agreements to see who's responsible for them while they're in your shop.",
      },
      {
        question: "What happens if a CNC machine breaks down?",
        answer:
          "Standard property policies often exclude mechanical and electrical breakdown. Equipment breakdown coverage, where purchased, may respond to certain sudden failures of machines, controllers and electrical systems, and can include expediting costs. Pair it with business interruption so a long repair doesn't leave you covering lost production yourself.",
      },
      {
        question: "Does products liability cover a recall?",
        answer:
          "Usually not. Products liability is for claims alleging injury or property damage caused by your product. The cost of recalling, removing and replacing parts is generally excluded and needs separate product recall coverage. Automotive customers increasingly ask suppliers about recall coverage, so review your agreements.",
      },
      {
        question: "My customers are in the U.S. Does that matter?",
        answer:
          "Yes. If your tools or parts are sold into the United States, your products liability territory and limits should reflect that, and some customers require it in writing. Tell your broker where your products end up, not just where your customers are based.",
      },
      {
        question: "How should I value my machines?",
        answer:
          "At what it would cost to replace them with comparable equipment today, including shipping, rigging and installation. Insuring at old purchase prices can leave a large gap after a fire. Long lead times also matter for business interruption, since a replacement machine may take months to arrive.",
      },
      {
        question: "What details help with a tool and die insurance quote?",
        answer:
          "Your building and fire protection, a list of machines and their replacement values, the value of customer tooling you hold, annual revenue and your main industries, U.S. and export sales, customer supply agreement requirements, safety and housekeeping practices, and any past claims.",
      },
    ],
    ctaHeading: "Run a tool, die or mould shop?",
    ctaSubhead:
      "Tell us about your machines, your customers' tooling and who you supply — we'll compare programs built for precision manufacturing.",
    serviceName: "Tool, Die & Mould Maker Insurance",
  },

  // ─── Wineries, breweries and distilleries ───────────────────────────────
  {
    slug: "winery-brewery-distillery-insurance",
    category: "commercial",
    photographySlug: "liquor-liability-insurance",
    metaTitle:
      "Winery, Brewery & Distillery Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for wineries, craft breweries, cideries and distilleries in Windsor-Essex and across Ontario — production equipment, stock, tasting rooms, liquor and product liability.",
    headline: "Winery, Brewery & Distillery Insurance",
    subhead:
      "Insurance for wineries, craft breweries, cideries and distilleries — businesses that make a product, sell it to the public and often host guests on site. A craft beverage business combines manufacturing, agriculture and hospitality: tanks and barrels full of valuable stock, tasting rooms and events, and products that go out to retailers and restaurants. Spoiled batches, a fire in the barrel room or a guest injured on a tour are the claims that matter most.",
    quoteHref: QUOTE_MANUFACTURING,
    quoteLabel: "Get a Craft Beverage Quote",
    coverageIntro:
      "Craft beverage coverage is organized around production equipment and stock, the tasting room and events, liability for the products you sell, and the income a production loss can cost — because one business can be a farm, a factory and a bar at the same time.",
    coverageTypes: [
      {
        id: "production-stock",
        title: "Production Equipment & Stock",
        shortLabel: "Production",
        description:
          "Commercial property may help cover tanks, barrels, bottling lines, stills and finished and aging stock against covered loss such as fire — subject to how stock is valued, deductibles and limits.",
        detailTitle: "Aging stock is worth more every year",
        detailDescription:
          "Wine and spirits in barrels gain value as they age, and a single tank can hold a season's work. Ask how your stock is valued (cost, wholesale or selling price) and whether it reflects aging inventory. Distilleries should mention high-proof spirit storage, which insurers look at closely.",
        icon: Grape,
      },
      {
        id: "spoilage-breakdown",
        title: "Spoilage, Contamination & Breakdown",
        shortLabel: "Spoilage",
        description:
          "Where purchased, spoilage and equipment breakdown coverage may help with certain losses when refrigeration, glycol or temperature control fails and a batch is ruined — subject to wording and limits.",
        detailTitle: "A failed glycol system can ruin a batch",
        detailDescription:
          "Fermentation depends on temperature control. Breakdown of chillers, glycol systems or pumps can spoil product that standard property forms may not cover. Ask about spoilage and contamination coverage and what's excluded, such as gradual deterioration or poor sanitation.",
        icon: Cog,
      },
      {
        id: "tasting-room",
        title: "Tasting Room, Tours & Events",
        shortLabel: "Hospitality",
        description:
          "General liability and liquor liability may help respond to certain claims from visitors — a guest who falls on a tour, or someone injured after being over-served at your tasting room or event — subject to policy terms.",
        detailTitle: "Guests in a working production space",
        detailDescription:
          "Tours bring visitors near equipment, stairs and wet floors, and tasting rooms and events serve alcohol. Insurers may ask about visitor numbers, tour routes, events like weddings or concerts, and server training. Your liquor coverage should match how you serve on site.",
        icon: Users,
      },
      {
        id: "product-liability",
        title: "Product Liability & Recall",
        shortLabel: "Products",
        description:
          "Products liability may help respond to certain claims alleging injury from a beverage you produced — glass in a bottle, a contaminated batch — while product recall coverage, where purchased, may help with certain recall costs.",
        detailTitle: "Your product leaves your hands",
        detailDescription:
          "Once your bottles and cans reach stores and restaurants, you remain responsible for the product. Retailers and distributors may ask for proof of products liability. Recall costs are usually excluded from products liability and need separate coverage.",
        icon: Wine,
      },
    ],
    whoItIsFor:
      "For wineries, vineyards with tasting rooms, craft breweries and brewpubs, cideries and distilleries across Windsor-Essex, Lake Erie North Shore and Ontario — reviewed through an independent broker who can place production, hospitality and product coverage together.",
    considerations: [
      {
        title: "How stock is valued",
        description:
          "Decide with your broker whether stock is insured at cost, wholesale or retail value, and how aging inventory is treated.",
      },
      {
        title: "Vineyards and crops",
        description:
          "Grapes on the vine are a crop exposure. Your farm and crop arrangements may need to sit alongside your production coverage.",
      },
      {
        title: "Events on site",
        description:
          "Weddings, concerts and festivals bring larger crowds and more alcohol. Tell your broker what events you host and how often.",
      },
      {
        title: "Distribution and exports",
        description:
          "If your products go to other provinces or the U.S., check that your products liability territory matches.",
      },
      {
        title: "Fire protection",
        description:
          "Barrel rooms and high-proof spirit storage need good fire protection and separation. Insurers will ask about both.",
      },
    ],
    relatedLinks: [
      { label: "Liquor Liability", href: "/liquor-liability-insurance/" },
      { label: "Manufacturing Insurance", href: "/manufacturing-insurance/" },
      { label: "Product Recall", href: "/product-recall-insurance/" },
      { label: "Farm Insurance", href: "/farm-insurance/" },
    ],
    faqTitle: "Winery, brewery & distillery insurance FAQ",
    faqItems: [
      {
        question: "Is my aging wine or spirits stock covered at full value?",
        answer:
          "It depends on how the policy values stock. Some value it at the cost to produce, others at a wholesale or selling price. Aging inventory can be worth far more than what it cost to make. Talk to your broker about a valuation method that reflects what your stock is actually worth, and update it as inventory grows.",
      },
      {
        question: "What if a batch spoils because the cooling system fails?",
        answer:
          "Standard property forms often don't cover spoilage from equipment breakdown. Spoilage and equipment breakdown coverage, where purchased, may respond to certain losses when chillers or glycol systems fail. Exclusions commonly apply to gradual deterioration or sanitation problems, so ask what's included.",
      },
      {
        question: "Do I need liquor liability for my tasting room?",
        answer:
          "If you serve alcohol on site, yes. Liquor liability may respond to certain claims alleging a guest you served caused injury or damage. Insurers will ask about how much you serve, server training and your events. Coverage should match how you actually operate, including weddings and festivals.",
      },
      {
        question: "Are visitors on tours covered?",
        answer:
          "General liability may respond to certain injuries to visitors, subject to the policy. Production areas have stairs, wet floors and equipment, so insurers may ask how tours are supervised and routed. Clear walkways, signage and supervised routes help keep guests safe.",
      },
      {
        question: "Does products liability cover a recall?",
        answer:
          "Usually not. Products liability responds to claims of injury or damage caused by your product. Recall costs, like pulling product from shelves and replacing it, are generally excluded and need separate product recall coverage. Retailers and distributors may ask about both.",
      },
      {
        question: "What details help with a craft beverage insurance quote?",
        answer:
          "Your production volume, building and fire protection, the value of equipment and stock and how it's aging, tasting room and visitor numbers, events you host, where your products are sold, annual revenue, any vineyard or farm operations, and past claims.",
      },
    ],
    ctaHeading: "Run a winery, brewery or distillery?",
    ctaSubhead:
      "Tell us about your production, stock and tasting room — we'll compare programs built for craft beverage businesses.",
    serviceName: "Winery, Brewery & Distillery Insurance",
  },

  // ─── Cleaning and janitorial ────────────────────────────────────────────
  {
    slug: "cleaning-janitorial-insurance",
    category: "commercial",
    photographySlug: "small-business-insurance",
    metaTitle:
      "Cleaning & Janitorial Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for commercial cleaning, janitorial and residential cleaning businesses in Windsor-Essex and across Ontario — liability, client property, theft by staff, keys and equipment.",
    headline: "Cleaning & Janitorial Insurance",
    subhead:
      "Insurance for commercial cleaning, janitorial and residential cleaning businesses — built around working inside other people's homes, offices and facilities. Cleaners work after hours with keys and alarm codes, around expensive equipment and belongings they don't own. Slip-and-fall claims, damaged client property and allegations of theft are the claims cleaning companies see most, and many contracts require a bond or proof of insurance before you start.",
    quoteHref: QUOTE_BUSINESS,
    quoteLabel: "Get a Cleaning Quote",
    coverageIntro:
      "Cleaning coverage is organized around liability in clients' buildings, damage to their property, theft and lost keys, and your equipment and vehicles — because your work happens in spaces you have keys to but don't own.",
    coverageTypes: [
      {
        id: "general-liability",
        title: "General Liability",
        shortLabel: "Liability",
        description:
          "Commercial general liability may help respond to certain claims for injury or damage while you clean — someone slipping on a freshly mopped floor, a cleaning chemical damaging a surface — subject to policy terms.",
        detailTitle: "Wet floors and other people's surfaces",
        detailDescription:
          "Slip-and-fall claims from wet floors are a classic cleaning claim. So is damage to floors, countertops or finishes from the wrong product. Wet-floor signs, staff training and product guidelines help. Clients usually ask for a certificate naming them as additional insured.",
        icon: Sparkles,
      },
      {
        id: "client-property",
        title: "Client Property in Your Care",
        shortLabel: "Client property",
        description:
          "Where included, coverage for property in your care, custody or control may help with certain damage to client items you're working on or around — often limited or excluded on standard general liability.",
        detailTitle: "The laptop you knocked off the desk",
        detailDescription:
          "Standard general liability often excludes damage to property you're working on. Cleaners handle electronics, artwork and furnishings every night. Ask how your policy treats damage to client property and whether care, custody or control coverage should be added.",
        icon: Building2,
      },
      {
        id: "bond-theft",
        title: "Janitorial Bond & Employee Theft",
        shortLabel: "Bond",
        description:
          "A janitorial bond or third-party crime coverage may help respond to certain losses when an employee is found responsible for stealing from a client. Many commercial contracts require it.",
        detailTitle: "Clients trust you with their keys",
        detailDescription:
          "Allegations of theft are a real risk when staff work in clients' spaces unsupervised. A janitorial bond is a common requirement in cleaning contracts. Background checks, key logs and clear policies help both prevent losses and support claims.",
        icon: Lock,
      },
      {
        id: "keys-equipment",
        title: "Lost Keys, Equipment & Vehicles",
        shortLabel: "Keys",
        description:
          "Where included, lost key coverage may help with certain costs to re-key a client's building, equipment coverage may help with floor machines and vacuums, and commercial auto may respond to claims involving your vehicles.",
        detailTitle: "A lost key ring can mean re-keying a building",
        detailDescription:
          "Losing a client's master keys can mean replacing locks across a building. Lost key coverage is sometimes available as an extension. Scrubbers, burnishers and carpet extractors travel between sites, so make sure they're covered away from your base.",
        icon: KeyRound,
      },
    ],
    whoItIsFor:
      "For commercial cleaning and janitorial companies, residential cleaning services, carpet and window cleaners, and post-construction cleaners across Windsor-Essex and Ontario — reviewed through an independent broker who can place liability, bonding and equipment together.",
    considerations: [
      {
        title: "Contract requirements",
        description:
          "Commercial contracts often specify liability limits, additional insured wording and a janitorial bond. Send them to your broker before you bid.",
      },
      {
        title: "Staff screening",
        description:
          "Background checks and references support your bond and reduce theft allegations.",
      },
      {
        title: "Key and alarm code control",
        description:
          "Keep a log of who holds which keys and codes, and recover them when staff leave.",
      },
      {
        title: "Chemicals and products",
        description:
          "Use the right product for each surface and keep safety data sheets. Damage from the wrong chemical is a common claim.",
      },
      {
        title: "Subcontractors",
        description:
          "If you sub out work, ask subcontractors for their own insurance and keep certificates on file.",
      },
    ],
    relatedLinks: [
      { label: "Small Business Insurance", href: "/small-business-insurance/" },
      { label: "Crime / Fidelity", href: "/crime-fidelity-insurance/" },
      { label: "Surety Bonds", href: "/bonding-insurance/" },
      { label: "Commercial Auto / Fleet", href: "/commercial-auto-insurance/" },
    ],
    faqTitle: "Cleaning & janitorial insurance FAQ",
    faqItems: [
      {
        question: "What insurance does a cleaning business need?",
        answer:
          "Most cleaning businesses start with commercial general liability, which may respond to certain injury and property damage claims while you work. Many add a janitorial bond for employee theft, coverage for client property in their care, equipment coverage and commercial auto. Your contracts will often tell you which of these clients require.",
      },
      {
        question: "What is a janitorial bond?",
        answer:
          "It's coverage that may respond when an employee is found responsible for stealing from a client. It protects your client and your reputation, and many commercial contracts require one. It isn't the same as general liability, which doesn't cover theft by your own staff. Ask your broker about limits that match your contracts.",
      },
      {
        question: "Am I covered if I damage something while cleaning?",
        answer:
          "General liability may respond to certain property damage you cause, but many policies exclude damage to property you're working on or that's in your care. If you clean around expensive electronics, artwork or specialty surfaces, ask whether care, custody or control coverage should be added.",
      },
      {
        question: "What if I lose a client's keys?",
        answer:
          "Re-keying a building can be costly. Some policies offer lost key coverage as an extension, which may help with certain re-keying costs. Keep a key log, limit how many keys staff carry, and tell clients right away if keys go missing.",
      },
      {
        question: "Do I need insurance for a small home cleaning business?",
        answer:
          "Yes. Even small residential cleaning businesses face slip-and-fall claims, accidental damage and theft allegations, and a home policy won't respond to business activities. A basic general liability policy, sometimes with a bond, is usually affordable and often expected by clients.",
      },
      {
        question: "What details help with a cleaning insurance quote?",
        answer:
          "Your services (commercial, residential, carpet, windows, post-construction), annual revenue, number of employees, types of buildings you clean, contract requirements, whether you need a bond, equipment values, vehicles, staff screening practices and any past claims.",
      },
    ],
    ctaHeading: "Run a cleaning or janitorial company?",
    ctaSubhead:
      "Tell us about your clients and contracts — we'll compare liability, bonding and equipment options for cleaning businesses.",
    serviceName: "Cleaning & Janitorial Insurance",
  },

  // ─── Freight brokers ────────────────────────────────────────────────────
  {
    slug: "freight-broker-insurance",
    category: "commercial",
    photographySlug: "cargo-freight-insurance",
    metaTitle:
      "Freight Broker & Logistics Insurance in Ontario | Premium Insurance Brokers",
    metaDescription:
      "Insurance for freight brokers, freight forwarders and cross-border logistics firms in Windsor-Essex and across Ontario — contingent cargo, contingent auto, errors and omissions and cyber.",
    headline: "Freight Broker & Logistics Insurance",
    subhead:
      "Insurance for freight brokers, freight forwarders and logistics companies that arrange shipments without owning the trucks — including the cross-border brokers working Windsor's busy border with Detroit. Freight brokers carry risk without carrying freight: a carrier's insurance can fail to respond, a load can be misrouted or stolen, or a payment can be diverted by fraud. Shippers increasingly expect brokers to hold their own coverage on top of the carrier's.",
    quoteHref: QUOTE_BUSINESS,
    quoteLabel: "Get a Freight Broker Quote",
    coverageIntro:
      "Freight broker coverage is organized around cargo when the carrier's insurance doesn't respond, liability for the carriers you hire, errors in arranging shipments, and cyber and payment fraud — because your risk is in the arranging, not the driving.",
    coverageTypes: [
      {
        id: "contingent-cargo",
        title: "Contingent Cargo",
        shortLabel: "Cargo",
        description:
          "Contingent cargo coverage may help respond to certain cargo losses when the motor carrier's own cargo insurance does not — for example, if the carrier's policy lapsed or excluded the load — subject to policy terms and limits.",
        detailTitle: "When the carrier's policy doesn't pay",
        detailDescription:
          "Shippers often look to the broker when a carrier's cargo insurance fails. Contingent cargo is designed to respond in some of those situations. It usually sits behind the carrier's coverage, not in place of it, so vetting carriers and their certificates still matters.",
        icon: Package,
      },
      {
        id: "contingent-auto",
        title: "Contingent Auto Liability",
        shortLabel: "Auto",
        description:
          "Contingent auto liability may help respond to certain claims that name you after a serious accident involving a carrier you hired — subject to policy terms and limits.",
        detailTitle: "You can be named after a carrier's crash",
        detailDescription:
          "After a serious highway accident, injured parties may claim the broker was careless in selecting the carrier. Contingent auto liability is designed for that kind of claim. Documented carrier vetting — authority, safety records, insurance — is your first line of defence.",
        icon: Car,
      },
      {
        id: "errors-omissions",
        title: "Errors & Omissions",
        shortLabel: "E&O",
        description:
          "Freight broker errors and omissions may help respond to certain claims alleging mistakes in arranging shipments — wrong delivery instructions, a missed temperature requirement, a clerical error that caused a loss.",
        detailTitle: "A wrong instruction can spoil a load",
        detailDescription:
          "Routing a reefer load without the right temperature setting or sending a shipment to the wrong consignee are professional mistakes, not driving accidents. E&O is designed for financial loss caused by errors in your services.",
        icon: Route,
      },
      {
        id: "cyber-fraud",
        title: "Cyber & Payment Fraud",
        shortLabel: "Cyber",
        description:
          "Cyber insurance may help with certain costs after a breach or ransomware event, and social engineering or funds-transfer fraud coverage, where added, may help with certain losses from diverted payments.",
        detailTitle: "Fake carriers and diverted payments",
        detailDescription:
          "Logistics firms are frequent targets of identity theft, fake carriers and fraudulent payment-change emails. Many cyber policies limit social engineering losses unless they're added. Call-back procedures for any change in banking details help prevent these losses.",
        icon: Laptop,
      },
    ],
    whoItIsFor:
      "For freight brokers, freight forwarders, third-party logistics (3PL) providers and cross-border logistics companies across Windsor-Essex and Ontario — reviewed through an independent broker who understands how broker coverage sits alongside the carrier's.",
    considerations: [
      {
        title: "Carrier vetting",
        description:
          "Document how you check carrier authority, safety records and insurance certificates for every load. It supports both your contingent auto and cargo coverage.",
      },
      {
        title: "Shipper contracts",
        description:
          "Shippers may ask for set contingent cargo and liability limits and to be named on your certificate. Review contracts with your broker.",
      },
      {
        title: "Cross-border shipments",
        description:
          "U.S. shipments bring different liability expectations and customer requirements. Tell your broker the share of your loads that cross the border.",
      },
      {
        title: "High-value and temperature-controlled loads",
        description:
          "Electronics, pharmaceuticals and reefer loads are rated differently. Describe your typical and highest-value loads.",
      },
      {
        title: "Payment-change procedures",
        description:
          "Verify any request to change a carrier's or customer's banking details by phone, using a number you already have.",
      },
    ],
    relatedLinks: [
      { label: "Cargo / Freight", href: "/cargo-freight-insurance/" },
      { label: "Trucking Insurance", href: "/trucking-insurance/" },
      { label: "Courier & Delivery", href: "/courier-delivery-insurance/" },
      { label: "Cyber Insurance", href: "/cyber-insurance/" },
    ],
    faqTitle: "Freight broker & logistics insurance FAQ",
    faqItems: [
      {
        question: "If carriers have their own insurance, why do I need it?",
        answer:
          "Carriers' policies can lapse, exclude certain loads or have limits too low for the shipment. When that happens, shippers often turn to the broker. Contingent cargo and contingent auto liability are designed to respond in some of those situations. They sit behind the carrier's coverage, so carrier vetting still matters.",
      },
      {
        question: "What is contingent cargo coverage?",
        answer:
          "It's coverage that may respond to certain cargo losses when the motor carrier's own cargo policy doesn't — for example, because it lapsed or excluded the commodity. It's subject to its own terms and limits. It doesn't replace the carrier's insurance; it's a backstop for the broker.",
      },
      {
        question: "Can I be sued if a carrier I hired causes an accident?",
        answer:
          "Yes, brokers are sometimes named in claims after serious accidents, usually alleging careless carrier selection. Contingent auto liability may respond to certain of these claims. Documented vetting of each carrier's authority, safety record and insurance is important both for safety and for your defence.",
      },
      {
        question: "Do freight brokers need errors and omissions coverage?",
        answer:
          "Often, yes. Mistakes in arranging shipments — wrong temperatures, wrong addresses, missed instructions — can cause financial losses that aren't accidents or cargo theft. Freight broker E&O is designed for claims alleging those kinds of errors in your services.",
      },
      {
        question: "How do I protect against fake carriers and payment fraud?",
        answer:
          "Verify carriers before booking, confirm any change in banking details by phone using a number you already have, and train staff on fraud emails. Cyber insurance may help with certain breach costs, and social engineering or funds-transfer fraud coverage, where added, may help with certain diverted payment losses.",
      },
      {
        question: "What details help with a freight broker insurance quote?",
        answer:
          "Your annual gross and net revenue, number of loads, commodities and values, share of cross-border and U.S. loads, carrier vetting process, shipper contract requirements, temperature-controlled work, cyber and payment controls, years in business and any past claims.",
      },
    ],
    ctaHeading: "Run a freight brokerage or logistics firm?",
    ctaSubhead:
      "Tell us about your loads, lanes and how you vet carriers — we'll compare contingent cargo, auto, E&O and cyber options.",
    serviceName: "Freight Broker & Logistics Insurance",
  },
];
