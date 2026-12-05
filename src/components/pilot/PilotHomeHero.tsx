"use client";

import Image from "next/image";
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

type PilotHomeHeroProps = {
  /** Owner slot H1. When omitted, the current homepage photograph stays. */
  heroSrc?: string | null;
};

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
        {/* Left scrim keeps the headline and gold type above 4.5:1 on the photo. */}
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
