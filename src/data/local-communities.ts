/**
 * Windsor-Essex community notes for personal-lines product pages.
 *
 * Local SEO: names the communities Premium serves so search engines and AI
 * answer engines can match "car insurance LaSalle", "home insurance Tecumseh",
 * etc. Every note is a rating or underwriting consideration a broker would
 * raise — no prices, statistics, or coverage promises.
 */

export type CommunityNote = {
  /** Stable slug for keys and analytics. */
  slug: string;
  name: string;
  note: string;
};

export type LocalCommunitiesContent = {
  heading: string;
  intro: string;
  communities: CommunityNote[];
  closing: string;
};

export const ESSEX_COUNTY_COMMUNITY_NAMES = [
  "Windsor",
  "LaSalle",
  "Tecumseh",
  "Lakeshore",
  "Amherstburg",
  "Essex",
  "Kingsville",
  "Leamington",
] as const;

const AUTO_COMMUNITIES: LocalCommunitiesContent = {
  heading: "Car insurance across Windsor and Essex County",
  intro:
    "Premium arranges car insurance for drivers in Windsor and every corner of Essex County. Where you live and how you drive both shape an Ontario auto quote, so here is what we ask about in each community.",
  communities: [
    {
      slug: "windsor",
      name: "Windsor",
      note: "Many Windsor drivers cross the Ambassador Bridge or the Detroit-Windsor Tunnel for work. If you commute into Michigan, tell your broker so the policy reflects how the car is really used.",
    },
    {
      slug: "lasalle",
      name: "LaSalle",
      note: "Daily commutes into Windsor and family vehicles shared between drivers are common. Who drives which car, and how often, is part of getting the quote right.",
    },
    {
      slug: "tecumseh",
      name: "Tecumseh",
      note: "Drivers using the E.C. Row Expressway and County Road 22 into Windsor each day should share their annual kilometres, since distance driven can affect the premium.",
    },
    {
      slug: "lakeshore",
      name: "Lakeshore",
      note: "Longer drives on Highway 401 and rural county roads add up. A broker can compare insurers that weigh commuting distance differently.",
    },
    {
      slug: "amherstburg",
      name: "Amherstburg",
      note: "Town and rural driving south of Windsor, plus seasonal vehicles such as a motorcycle or a second car stored over winter, which may be rated differently in the off-season.",
    },
    {
      slug: "essex",
      name: "Essex",
      note: "County roads and farm traffic are part of daily driving. If a personal vehicle is also used for farm or business errands, mention it so the use is disclosed correctly.",
    },
    {
      slug: "kingsville",
      name: "Kingsville",
      note: "Highway 3 commutes toward Windsor and Leamington. Vehicles that also carry tools or equipment for work may need business use noted on the policy.",
    },
    {
      slug: "leamington",
      name: "Leamington",
      note: "Greenhouse and agribusiness work means some personal vehicles see work use too. We help separate personal auto from commercial auto when a vehicle crosses that line.",
    },
  ],
  closing:
    "Wherever you are in Windsor-Essex, one call to our Dougall Avenue office lets a licensed broker compare car insurance options across multiple insurers for you.",
};

const HOME_COMMUNITIES: LocalCommunitiesContent = {
  heading: "Home insurance across Windsor and Essex County",
  intro:
    "Premium arranges home insurance for homeowners in Windsor and throughout Essex County. Every community has its own housing stock and water risks, and insurers ask about them. Here is what we review with clients in each area.",
  communities: [
    {
      slug: "windsor",
      name: "Windsor",
      note: "Established neighbourhoods have many older brick homes. Windsor saw widespread basement flooding in 2016 and 2017, so sewer backup and water damage options are worth reviewing with your broker.",
    },
    {
      slug: "lasalle",
      name: "LaSalle",
      note: "Newer subdivisions and homes near the Detroit River. Ask how sewer backup and overland water options differ between insurers before you choose a policy.",
    },
    {
      slug: "tecumseh",
      name: "Tecumseh",
      note: "Tecumseh was also hit hard by the 2016 and 2017 flooding. If your home has had a water claim, a broker can find insurers that still offer the protection you need.",
    },
    {
      slug: "lakeshore",
      name: "Lakeshore",
      note: "Properties along Lake St. Clair can face shoreline and overland water exposure, which affects what some insurers will offer. Comparing markets matters here.",
    },
    {
      slug: "amherstburg",
      name: "Amherstburg",
      note: "Historic homes in the old town core may have older wiring, plumbing or heating. Insurers ask about these updates, and the answers can change your options.",
    },
    {
      slug: "essex",
      name: "Essex",
      note: "Rural properties with wells, septic systems, detached garages or outbuildings. Insurers want these details up front so the policy fits the property.",
    },
    {
      slug: "kingsville",
      name: "Kingsville",
      note: "Lake Erie shoreline homes and properties on larger lots. Seasonal homes and cottages are quoted differently from a primary residence.",
    },
    {
      slug: "leamington",
      name: "Leamington",
      note: "A mix of in-town homes, rural acreage and lakefront properties. If you rent out part of your home or own a second property, a broker can arrange the right type of policy.",
    },
  ],
  closing:
    "Wherever your home is in Windsor-Essex, a licensed Premium broker can compare home insurance across multiple insurers and explain the differences in plain language.",
};

const BY_SLUG: Record<string, LocalCommunitiesContent> = {
  "auto-insurance": AUTO_COMMUNITIES,
  "home-insurance": HOME_COMMUNITIES,
};

export function getLocalCommunities(
  slug: string,
): LocalCommunitiesContent | null {
  return BY_SLUG[slug] ?? null;
}
