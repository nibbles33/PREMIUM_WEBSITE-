"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import HeroPhoneLink from "@/components/pilot/HeroPhoneLink";
import PremiumPilotButton from "@/components/pilot/PremiumPilotButton";
import {
  getHomepageHeroPhotography,
  PILOT_HERO_IMAGE,
} from "@/data/photography";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { track } from "@/lib/analytics";

const QUOTE_HREF = "/get-a-quote/";
const BROKER_HREF = "/contact/?intent=broker";
const COMMERCIAL_EXPLORER_ID = "pilot-commercial-industries";

const COMMERCIAL_CHIPS = [
  { label: "Contractors", href: "/contractors-insurance/" },
  { label: "Restaurants", href: "/restaurant-insurance/" },
  { label: "Commercial Property", href: "/commercial-property-insurance/" },
  { label: "Trucking", href: "/trucking-insurance/" },
  { label: "Manufacturing", href: "/manufacturing-insurance/" },
] as const;

const PERSONAL_CHIPS = [
  { label: "Personal", href: "/personal/" },
  { label: "Auto", href: "/auto-insurance/" },
  { label: "Home", href: "/home-insurance/" },
] as const;

type PilotHomeHeroProps = {
  /** Owner slot H1. When omitted, the current homepage photograph stays. */
  heroSrc?: string | null;
};

function ChipLink({
  href,
  label,
  tone,
}: {
  href: string;
  label: string;
  tone: "primary" | "secondary";
}) {
  const toneClass =
    tone === "primary"
      ? "border-white/55 bg-white/10 text-white hover:border-gold hover:text-gold"
      : "border-white/30 bg-transparent text-white/90 hover:border-white/70 hover:text-white";
  return (
    <Link
      href={href}
      className={`inline-flex min-h-11 items-center rounded-full border px-4 text-[14px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${toneClass}`}
    >
      {label}
    </Link>
  );
}

export default function PilotHomeHero({ heroSrc }: PilotHomeHeroProps) {
  const registered = getHomepageHeroPhotography();
  const heroPhoto = heroSrc
    ? { ...registered, src: heroSrc, alt: "Glass office towers seen from below" }
    : registered;
  const reduceMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const onPointerMove = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (reduceMotion || isMobile || !sectionRef.current) return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => {
        const rect = sectionRef.current!.getBoundingClientRect();
        setPointer({
          x: (event.clientX - rect.left) / rect.width - 0.5,
          y: (event.clientY - rect.top) / rect.height - 0.5,
        });
      });
    },
    [reduceMotion, isMobile],
  );

  const bgShift = reduceMotion || isMobile ? 0 : pointer.x * 8;

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="pilot-page-hero pilot-hero-immersive relative min-h-[85vh] overflow-x-clip bg-charcoal lg:min-h-[min(82vh,720px)]"
      aria-labelledby="pilot-hero-heading"
      onPointerMove={onPointerMove}
    >
      <div
        className="pilot-hero-bg-layer pointer-events-none absolute inset-0"
        aria-hidden
        style={{ transform: `translate3d(${bgShift}px, 0, 0)` }}
      >
        <Image
          src={heroPhoto.src}
          alt={heroPhoto.alt}
          fill
          preload
          fetchPriority="high"
          sizes={PILOT_HERO_IMAGE.sizes}
          quality={PILOT_HERO_IMAGE.quality}
          unoptimized={PILOT_HERO_IMAGE.unoptimized}
          className="wow-hero-photo object-cover object-[center_35%]"
        />
        {/* Left scrim keeps headline, chips, and gold type above 4.5:1 on the photo. */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(32,39,40,0.96) 0%, rgba(32,39,40,0.92) 34%, rgba(32,39,40,0.58) 62%, rgba(32,39,40,0.28) 100%)",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(32,39,40,0.45) 0%, rgba(32,39,40,0.12) 42%, rgba(32,39,40,0.78) 100%)",
          }}
        />
      </div>

      <div className="pilot-hero-texture pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative z-10 mx-auto flex min-h-[85vh] max-w-6xl flex-col justify-center px-4 pb-16 pt-22 sm:px-6 lg:min-h-[min(86vh,820px)] lg:px-8 xl:max-w-7xl">
        <div className="flex flex-col gap-8 xl:flex-row xl:items-center xl:justify-between xl:gap-10">
          <div className="max-w-2xl">
            <p className="wow-rise text-[11px] font-medium uppercase tracking-[0.18em] text-gold sm:text-xs">
              Windsor-based · Serving all of Ontario · A division of Oracle RMS
            </p>
            <h1
              id="pilot-hero-heading"
              className="mt-4 text-[2.35rem] font-medium leading-[1.05] tracking-[-0.03em] text-white sm:mt-5 sm:text-5xl lg:text-[3.35rem]"
            >
              <span className="wow-rise wow-rise-2 block">Business insurance</span>
              <span className="wow-rise wow-rise-2 block">across Ontario.</span>
              <span className="wow-rise wow-rise-3 wow-underline text-gold">
                Rooted in Windsor-Essex.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white sm:text-lg">
              Contractors, restaurants, property, trucking, and manufacturing —
              compared by a licensed local broker, not a call centre.
            </p>

            <div className="mt-6">
              <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                Commercial lines
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {COMMERCIAL_CHIPS.map((chip) => (
                  <li key={chip.href}>
                    <ChipLink href={chip.href} label={chip.label} tone="primary" />
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.14em] text-white/90">
                Personal lines
              </p>
              <ul className="mt-2.5 flex flex-wrap gap-2">
                {PERSONAL_CHIPS.map((chip) => (
                  <li key={chip.href}>
                    <ChipLink href={chip.href} label={chip.label} tone="secondary" />
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <PremiumPilotButton href={QUOTE_HREF}>Get a Quote</PremiumPilotButton>
              <PremiumPilotButton
                href={BROKER_HREF}
                variant="secondary"
                showArrow={false}
                className="pilot-charcoal-secondary-btn"
              >
                Talk to a Broker
              </PremiumPilotButton>
            </div>
            <div className="mt-4">
              <HeroPhoneLink tone="dark" />
            </div>
          </div>

          <aside className="hidden w-[300px] shrink-0 xl:block">
            <div className="rounded-2xl border border-white/70 bg-white p-5 text-charcoal shadow-[0_16px_40px_rgba(0,0,0,0.28)]">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark">
                Quick quote
              </p>
              <p className="mt-2 text-[1.25rem] font-medium leading-snug tracking-[-0.02em]">
                Start with the coverage you need.
              </p>
              <p className="mt-2 text-[14px] leading-relaxed text-secondary">
                Business, commercial, or personal. One request to a Windsor-Essex
                broker.
              </p>
              <Link
                href={QUOTE_HREF}
                className="mt-4 inline-flex min-h-11 w-full items-center justify-center rounded-md bg-gold px-4 text-[15px] font-medium text-charcoal transition-colors hover:bg-gold/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-dark"
              >
                Get a quote
              </Link>
            </div>
          </aside>
        </div>

        <div className="mt-8 text-center xl:mt-10">
          <button
            type="button"
            onClick={() => {
              const target = document.getElementById(COMMERCIAL_EXPLORER_ID);
              if (!target) return;
              track("hero_explore_click", {
                cta_id: "explore_commercial",
                surface: "homepage",
                destination_id: COMMERCIAL_EXPLORER_ID,
              });
              target.scrollIntoView({
                behavior: reduceMotion ? "auto" : "smooth",
                block: "start",
              });
            }}
            className="group inline-flex min-h-11 flex-col items-center justify-center rounded-md px-4 text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
            aria-label="Explore commercial coverage"
          >
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white transition-colors group-hover:text-gold">
              Explore commercial coverage
            </span>
            <span className="mt-0.5 block text-gold" aria-hidden>
              ↓
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
