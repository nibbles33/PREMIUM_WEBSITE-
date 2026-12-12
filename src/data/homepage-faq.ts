import {
  CARRIER_FAQ_QUESTION,
  carrierNetworkSentence,
  publicPartnerCountRounded,
} from "@/data/partners";
import { OPENING_HOURS_SENTENCE } from "@/data/business-hours";
import { ESSEX_COUNTY_COMMUNITY_NAMES } from "@/data/local-communities";

export type HomepageFaqItem = {
  question: string;
  /** Plain text — used verbatim in FAQPage schema and on the page. */
  answer: string;
  /** Optional descriptive internal link rendered after the answer. */
  link?: { href: string; label: string };
};

function listWithAnd(items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items.at(-1)}`;
}

export function homepageFaqItems(): HomepageFaqItem[] {
  const count = publicPartnerCountRounded();
  return [
    {
      question: CARRIER_FAQ_QUESTION,
      answer: carrierNetworkSentence(count),
      link: { href: "/partners/", label: "See the full list on our Partners page." },
    },
    {
      question: "Can Premium help with car insurance in Windsor?",
      answer: `Yes. Premium is a licensed insurance broker in Windsor that compares Ontario auto insurance across ${count}+ insurers. A broker reviews your drivers, vehicles and how you use them, then explains liability limits, accident benefits and optional collision and comprehensive coverage before you choose.`,
      link: { href: "/auto-insurance/", label: "Car insurance in Windsor" },
    },
    {
      question: "Do you arrange home insurance in Windsor and Essex County?",
      answer:
        "Yes. Premium arranges home, condo and tenant insurance for clients across Windsor-Essex. Brokers compare insurers for you and review water-related options such as sewer backup and overland water, which matter in a region that has seen major basement flooding.",
      link: { href: "/home-insurance/", label: "Home insurance in Windsor" },
    },
    {
      question: "Which communities does Premium serve?",
      answer: `Premium serves clients in ${listWithAnd(ESSEX_COUNTY_COMMUNITY_NAMES)}, as well as businesses and families across Ontario. Our office is at 3063 Dougall Avenue in Windsor.`,
    },
    {
      question: "What is the difference between an insurance broker and an insurance company?",
      answer:
        "An insurance company sells its own policies. An independent broker like Premium is licensed by the Registered Insurance Brokers of Ontario (RIBO) and works with many insurers, so you can compare coverage and price in one place, and you have a broker to call when you need to make a change or a claim.",
    },
    {
      question: "What are Premium's office hours?",
      answer: `${OPENING_HOURS_SENTENCE} You can call 226-782-6000 or request a quote online at any time.`,
      link: { href: "/contact/", label: "Contact our Windsor office" },
    },
  ];
}
