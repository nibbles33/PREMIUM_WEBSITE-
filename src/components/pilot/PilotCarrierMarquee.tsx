"use client";

import Image from "next/image";
import Link from "next/link";
import {
  carrierNetworkSentence,
  homepageCarriers,
  publicPartnerCountRounded,
} from "@/data/partners";

function LogoSet({ clone }: { clone?: boolean }) {
  return (
    <ul
      className={`carrier-marquee-segment flex shrink-0 list-none flex-nowrap items-center gap-9 lg:gap-14${clone ? " carrier-marquee-segment--clone" : ""}`}
      aria-hidden={clone || undefined}
    >
      {homepageCarriers.map((carrier) => (
        <li key={`${clone ? "b" : "a"}-${carrier.name}`} className="shrink-0">
          <Link
            href="/partners/"
            tabIndex={clone ? -1 : 0}
            className="inline-flex shrink-0 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
          >
            <Image
              src={carrier.src}
              alt={clone ? "" : carrier.alt}
              width={220}
              height={44}
              quality={90}
              className="h-8 w-auto max-w-[140px] object-contain lg:h-11 lg:max-w-[168px]"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function PilotCarrierMarquee() {
  const count = publicPartnerCountRounded();
  const sentence = carrierNetworkSentence(count);
  const countLabel = `${count}+`;
  const linkedCount = sentence.indexOf(countLabel);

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

      <div
        className="carrier-marquee mt-7 sm:mt-8"
        aria-label="Insurance carrier partners"
      >
        <div className="carrier-marquee-track">
          <LogoSet />
          <LogoSet clone />
        </div>
      </div>

      <div className="mx-auto mt-7 max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <p className="text-[15px] leading-relaxed text-secondary sm:text-base">
          {linkedCount >= 0 ? (
            <>
              {sentence.slice(0, linkedCount)}
              <Link
                href="/partners/"
                className="font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 hover:text-charcoal hover:decoration-charcoal focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                {countLabel}
              </Link>
              {sentence.slice(linkedCount + countLabel.length)}
            </>
          ) : (
            sentence
          )}
        </p>
      </div>
    </section>
  );
}
