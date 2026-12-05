/** Word count for a visible sentence. */
export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

/**
 * Keep one or two sentences in the hero, at most 35 words.
 * The unused tail is returned unchanged so it can move into the body.
 */
export function splitHeroLead(text: string): { hero: string; rest: string } {
  const source = text.trim();
  if (countWords(source) <= 35) return { hero: source, rest: "" };

  const sentences = splitSentences(source);
  const picked: string[] = [];
  let words = 0;

  for (const sentence of sentences) {
    const piece = sentence.trim();
    const pieceWords = countWords(piece);
    if (picked.length > 0 && words + pieceWords > 35) break;
    if (picked.length === 0 && pieceWords > 35) {
      const hero = shortenLongSentence(piece);
      const cut = source.indexOf(hero.replace(/\.$/, ""));
      const rest =
        cut >= 0 ? source.slice(cut + hero.replace(/\.$/, "").length).trim() : "";
      return { hero, rest: rest.replace(/^[,;:\s]+/, "") };
    }
    picked.push(piece);
    words += pieceWords;
    if (picked.length === 2) break;
  }

  const hero = picked.join(" ");
  const rest = source.slice(hero.length).trim();
  return { hero, rest };
}

function splitSentences(source: string): string[] {
  const parts: string[] = [];
  let start = 0;
  const boundary = /[.!?]+(?=\s+[A-Z])/g;
  let match: RegExpExecArray | null;
  while ((match = boundary.exec(source))) {
    const end = match.index + match[0].length;
    parts.push(source.slice(start, end).trim());
    start = end;
    boundary.lastIndex = end;
  }
  const tail = source.slice(start).trim();
  if (tail) parts.push(tail);
  return parts.length > 0 ? parts : [source];
}

function shortenLongSentence(sentence: string): string {
  const words = sentence.replace(/[.!?]+$/, "").split(/\s+/);
  const limited = words.slice(0, 35).join(" ");
  const breakAt = Math.max(
    limited.lastIndexOf(","),
    limited.lastIndexOf(";"),
    limited.lastIndexOf(" — "),
    limited.lastIndexOf(" – "),
  );
  const clause = (breakAt > 24 ? limited.slice(0, breakAt) : limited).replace(
    /[,;:\s]+$/,
    "",
  );
  return clause.endsWith(".") ? clause : `${clause}.`;
}

/** Owner-approved hero sentence for /commercial-auto-insurance/. The original paragraph stays in the body. */
export const COMMERCIAL_AUTO_HERO =
  "Coverage for the vans, pickups and fleets your business puts on the road, placed with insurers who know commercial vehicles.";

type ApprovedHero = {
  sentence: string;
  link?: { phrase: string; href: string };
};

/** Owner-approved hero sentences. The previous lead moves into the body. */
export const APPROVED_HERO_LEADS: Record<string, ApprovedHero> = {
  "commercial-auto-insurance": { sentence: COMMERCIAL_AUTO_HERO },
  "cannabis-producer-insurance": {
    sentence:
      "Insurance programs for federally licensed cannabis growers, nurseries and processors — built around production facilities, living plants and stock, climate controls and product liability.",
  },
  "fitness-gym-insurance": {
    sentence:
      "Insurance for gyms, fitness and yoga studios, personal trainers and martial arts schools — built around member injuries, instruction-related claims and your equipment.",
  },
  "garage-dealership-insurance": {
    sentence:
      "Insurance for Ontario repair garages and vehicle dealers, usually combining the Ontario Garage Automobile Policy (OAP 4) with commercial property and general liability.",
  },
  "grocery-specialty-food-insurance": {
    sentence:
      "Insurance for grocery stores, specialty food markets, butchers, bakeries and delis — built around perishable stock, refrigeration equipment and food-product liability.",
  },
  "manufacturing-insurance": {
    sentence:
      "Insurance for Windsor-Essex manufacturers, machine shops, fabricators and assemblers — built around your property, production equipment, products liability and income if production stops.",
  },
  "medical-dental-insurance": {
    sentence:
      "Insurance for the business side of medical and dental clinics — premises, property, equipment and patient-data incidents. Professional liability for clinical work is arranged separately by practitioners.",
  },
  "professional-liability-insurance": {
    sentence:
      "If a client claims your advice, design or service cost them money, professional liability insurance — also called errors and omissions (E&O) — is designed for that kind of claim.",
  },
  "retail-insurance": {
    sentence:
      "Insurance for storefront retailers — boutiques, gift, electronics, furniture and specialty shops — built around customer injuries, your stock and your fixtures.",
  },
  "trucking-insurance": {
    sentence:
      "Insurance for Ontario motor carriers and for-hire trucking fleets — starting with Ontario-regulated auto liability and physical damage for your tractors and trailers.",
  },
  "warehousing-insurance": {
    sentence:
      "Insurance for warehouse and storage operations — your building and handling equipment, injuries on your premises, and goods you store for others.",
  },
  "real-estate-insurance": {
    sentence:
      "Insurance for Ontario real estate brokerages — working alongside RECO's mandatory professional liability program to address your office, premises and business exposures.",
  },
  "commercial-property-insurance": {
    sentence:
      "Coverage for the building, contents, stock and equipment your business owns against direct physical loss or damage — subject to your policy's causes of loss, limits and deductibles.",
  },
  "directors-officers-insurance": {
    sentence:
      "Directors and officers insurance may help respond to certain claims alleging wrongful acts by your directors and officers in managing the organization — subject to policy terms and exclusions.",
  },
  "livestock-insurance": {
    sentence:
      "Insurance for dairy, beef, swine, poultry and other livestock operations, with your animals scheduled separately from barns and machinery.",
  },
  "condominium-corporation-insurance": {
    sentence:
      "Master insurance programs for Ontario condominium corporations. Own a unit? See Condo Insurance for unit-owner coverage.",
    link: { phrase: "Condo Insurance", href: "/condo-insurance/" },
  },
  "life-insurance": {
    sentence:
      "Premium connects you with a licensed life insurance professional through Oracle RMS — separate from our home, auto and business quote process.",
  },
  "group-home-auto-insurance": {
    sentence:
      "Group home and auto programs for employers, associations and member organizations, arranged with specialists through Oracle RMS.",
  },
  "commercial-insurance": {
    sentence:
      "Your starting point for commercial insurance in Windsor-Essex and across Ontario — find your industry and talk to a broker who knows it.",
  },
  "small-business-insurance": {
    sentence:
      "There's no one-size-fits-all small business policy, so a broker builds coverage around what your business actually does.",
  },
  "bonding-insurance": {
    sentence:
      "Surety bonds back your promises on a project — a three-party agreement between you (the contractor), the project owner and the surety.",
  },
};

export function presentHeroCopy(input: {
  slug?: string;
  heroLead: string;
  heroSupporting?: string;
  introBelowHero?: string;
}): {
  heroLead: string;
  heroSupporting?: string;
  introBelowHero?: string;
  heroLeadLink?: { phrase: string; href: string };
} {
  const approved = input.slug ? APPROVED_HERO_LEADS[input.slug] : undefined;
  if (approved) {
    const preserved = [input.heroLead, input.heroSupporting, input.introBelowHero]
      .map((part) => part?.trim() ?? "")
      .filter((part) => part.length > 0 && part !== approved.sentence);
    return {
      heroLead: approved.sentence,
      heroLeadLink: approved.link,
      heroSupporting: undefined,
      introBelowHero: preserved.join(" ") || undefined,
    };
  }

  const split = splitHeroLead(input.heroLead);
  const support = input.heroSupporting?.trim() ?? "";
  const heroWords = countWords(split.hero);
  const keepSupport =
    Boolean(support) && !split.rest && heroWords + countWords(support) <= 35;
  const body = [split.rest, keepSupport ? "" : support, input.introBelowHero?.trim() ?? ""]
    .filter(Boolean)
    .join(" ");
  return {
    heroLead: split.hero,
    heroSupporting: keepSupport ? support : undefined,
    introBelowHero: body || undefined,
  };
}
