"use client";

import Image from "next/image";
import Link from "next/link";
import PilotInfiniteRail from "@/components/pilot/PilotInfiniteRail";
import {
  CARRIER_FAQ_QUESTION,
  carrierNetworkSentence,
  homepageCarriers,
  publicPartnerCountRounded,
} from "@/data/partners";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/** Enough identical sequences so one loop covers ultrawide viewports. */
const SEQUENCE_COPIES = 4;
const LOOP_SECONDS = 36;

function LogoLink({
  carrier,
  focusable,
}: {
  carrier: (typeof homepageCarriers)[number];
  focusable: boolean;
}) {
  return (
    <Link
      href="/partners/"
      tabIndex={focusable ? 0 : -1}
      className="inline-flex shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
    >
      <Image
        src={carrier.src}
        alt={focusable ? carrier.alt : ""}
        width={220}
        height={44}
        quality={90}
        className="h-8 w-auto max-w-[140px] object-contain lg:h-11 lg:max-w-[168px]"
      />
    </Link>
  );
}

function MarqueeSegment({
  focusable,
  ariaHidden,
  copyIndex,
}: {
  focusable: boolean;
  ariaHidden?: boolean;
  copyIndex: number;
}) {
  return (
    <ul
      className="flex shrink-0 list-none items-center gap-9 lg:gap-14"
      aria-hidden={ariaHidden || undefined}
    >
      {homepageCarriers.map((carrier) => (
        <li key={`c${copyIndex}-${carrier.name}`}>
          <LogoLink carrier={carrier} focusable={focusable} />
        </li>
      ))}
    </ul>
  );
}

export default function PilotCarrierMarquee() {
  const reduceMotion = usePrefersReducedMotion();
  const count = publicPartnerCountRounded();
  const sentence = carrierNetworkSentence(count);
  const countLabel = `${count}+`;

  return (
    <section
      className="border-y border-border bg-[#FAFAF8] py-8 sm:py-10"
      aria-labelledby="pilot-carriers-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark">
            Our network
          </p>
          <h2
            id="pilot-carriers-heading"
            className="mt-2 text-[1.55rem] font-medium tracking-[-0.03em] text-charcoal sm:text-[1.85rem] lg:text-[2.1rem]"
          >
            Trusted carriers
          </h2>
        </div>
      </div>

      {reduceMotion ? (
        <ul className="mx-auto mt-7 flex max-w-6xl list-none flex-wrap items-center justify-center gap-9 px-4 lg:mt-8 lg:max-w-7xl lg:gap-14 lg:px-8">
          {homepageCarriers.map((carrier) => (
            <li key={carrier.name}>
              <LogoLink carrier={carrier} focusable />
            </li>
          ))}
        </ul>
      ) : (
        <div className="pilot-carrier-rail mt-7 sm:mt-8">
          <PilotInfiniteRail
            durationSeconds={LOOP_SECONDS}
            reducedDurationSeconds={LOOP_SECONDS}
            ariaLabel="Insurance carrier partners"
            trackClassName="gap-9 lg:gap-14"
            measureFirstChildShift
          >
            {Array.from({ length: SEQUENCE_COPIES }, (_, i) => (
              <MarqueeSegment
                key={`seq-${i}`}
                copyIndex={i}
                focusable={i === 0}
                ariaHidden={i > 0}
              />
            ))}
          </PilotInfiniteRail>
        </div>
      )}

      <div className="mx-auto mt-7 max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-[15px] leading-relaxed text-secondary sm:text-base">
          Premium compares coverage across{" "}
          <Link
            href="/partners/"
            className="font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 hover:text-charcoal hover:decoration-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            {countLabel}
          </Link>{" "}
          insurers and specialty markets, including Intact, Aviva, Travelers,
          Chubb, Definity and Wawanesa.
        </p>
        <div className="mt-6 text-left">
          <h3 className="text-[15px] font-medium text-charcoal sm:text-base">
            {CARRIER_FAQ_QUESTION}
          </h3>
          <p className="mt-2 text-[15px] leading-relaxed text-secondary">
            {sentence}{" "}
            <Link
              href="/partners/"
              className="font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 hover:text-charcoal"
            >
              See the full list on our Partners page.
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
