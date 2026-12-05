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

export function presentHeroCopy(input: {
  slug?: string;
  heroLead: string;
  heroSupporting?: string;
  introBelowHero?: string;
}): {
  heroLead: string;
  heroSupporting?: string;
  introBelowHero?: string;
} {
  if (input.slug === "commercial-auto-insurance") {
    const preserved = [input.heroLead, input.heroSupporting, input.introBelowHero]
      .map((part) => part?.trim() ?? "")
      .filter((part) => part.length > 0 && part !== COMMERCIAL_AUTO_HERO);
    return {
      heroLead: COMMERCIAL_AUTO_HERO,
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
