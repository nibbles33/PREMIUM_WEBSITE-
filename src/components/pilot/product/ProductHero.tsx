"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import HeroPhoneLink from "@/components/pilot/HeroPhoneLink";
import PremiumGoldCTA from "@/components/pilot/PremiumGoldCTA";
import PremiumPilotButton from "@/components/pilot/PremiumPilotButton";
import ProtectionArc from "@/components/pilot/ProtectionArc";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
  getPageHeroPhotography,
  PILOT_AUTO_HERO_IMAGE,
} from "@/data/photography";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import type { PilotProductPageConfig } from "@/types/pilot-product";

type ProductHeroProps = {
  config: Pick<
    PilotProductPageConfig,
    | "eyebrow"
    | "headline"
    | "heroLead"
    | "heroSupporting"
    | "heroSupportingLink"
    | "heroCtasAfterHeadline"
    | "photographySlug"
    | "accentColor"
    | "quoteHref"
    | "quoteLabel"
    | "brokerHref"
    | "secondaryCta"
    | "slug"
    | "layout"
    | "heroPhotoSrc"
    | "fullbleedHeroSrc"
  > & {
    heroLeadLink?: { phrase: string; href: string };
  };
};

function HeroLeadText({
  text,
  link,
  tone,
}: {
  text: string;
  link?: { phrase: string; href: string };
  tone: "light" | "dark" | "hub";
}) {
  if (!link || !text.includes(link.phrase)) return text;
  const [before, after] = text.split(link.phrase);
  const linkClass =
    tone === "dark"
      ? "font-medium text-gold underline decoration-gold/50 underline-offset-2 hover:text-white"
      : tone === "hub"
        ? "font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 hover:text-charcoal lg:text-gold lg:hover:text-white"
        : "font-medium text-gold-dark underline decoration-gold/50 underline-offset-2 hover:text-charcoal";
  return (
    <>
      {before}
      <Link
        href={link.href}
        className={`${linkClass} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold`}
      >
        {link.phrase}
      </Link>
      {after}
    </>
  );
}

function insuranceLine(slug: string, quoteHref: string): string {
  const href = quoteHref.toLowerCase();
  if (
    slug.includes("life") ||
    slug.includes("disability") ||
    slug === "group-benefits" ||
    slug === "travel-insurance" ||
    href.includes("inquiry=life")
  ) {
    return "LIFE & BENEFITS · ONTARIO";
  }
  if (
    href.includes("type=commercial") ||
    slug.includes("commercial") ||
    slug.includes("contractor") ||
    slug.includes("restaurant") ||
    slug.includes("trucking")
  ) {
    return "COMMERCIAL INSURANCE · ONTARIO";
  }
  return "PERSONAL INSURANCE · ONTARIO";
}

function FullbleedProductHero({
  config,
  src,
}: {
  config: ProductHeroProps["config"];
  src: string;
}) {
  return (
    <section
      className="pilot-product-hero relative min-h-[70vh] overflow-hidden bg-charcoal lg:min-h-[640px]"
      aria-labelledby={`pilot-product-hero-${config.slug}`}
    >
      <Image
        src={src}
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={75}
        className="object-cover"
      />
      <div
        className="absolute inset-0"
        aria-hidden
        style={{
          background:
            "linear-gradient(105deg, rgba(32,39,40,0.94) 0%, rgba(32,39,40,0.84) 36%, rgba(32,39,40,0.45) 68%, rgba(32,39,40,0.28) 100%)",
        }}
      />
      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-4 py-16 sm:px-6 lg:min-h-[640px] lg:px-8 lg:py-20 xl:max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
            {insuranceLine(config.slug, config.quoteHref)}
          </p>
          <h1
            id={`pilot-product-hero-${config.slug}`}
            className="mt-3 text-[2.4rem] font-medium leading-[1.05] tracking-[-0.032em] text-white sm:text-[3rem] lg:text-[3.5rem]"
          >
            {config.headline}
          </h1>
          <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-white/90 sm:text-base lg:text-[1.125rem]">
            <HeroLeadText text={config.heroLead} link={config.heroLeadLink} tone="dark" />
          </p>
          <HeroCtaCluster config={config} className="mt-6 sm:mt-7" tone="dark" />
          <ul className="mt-6 flex flex-col gap-2 text-[14px] text-white sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {[
              "40+ insurers",
              "Licensed Ontario brokers",
              "Local Windsor team",
            ].map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check
                  className="h-4 w-4 shrink-0 text-gold"
                  strokeWidth={2.25}
                  aria-hidden
                />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function HeroSupportingCopy({
  text,
  link,
}: {
  text: string;
  link?: { phrase: string; href: string };
}) {
  if (!link) return text;
  const index = text.indexOf(link.phrase);
  if (index === -1) return text;
  return (
    <>
      {text.slice(0, index)}
      <Link
        href={link.href}
        className="font-medium text-charcoal underline decoration-gold/50 underline-offset-2 hover:text-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        {link.phrase}
      </Link>
      {text.slice(index + link.phrase.length)}
    </>
  );
}

function externalLinkProps(href: string) {
  if (/^https?:\/\//i.test(href)) {
    return { target: "_blank" as const, rel: "noopener noreferrer" };
  }
  return {};
}

function HeroCtaCluster({
  config,
  className = "",
  tone = "light",
}: {
  config: Pick<
    PilotProductPageConfig,
    "quoteHref" | "quoteLabel" | "brokerHref" | "secondaryCta"
  >;
  className?: string;
  tone?: "light" | "dark";
}) {
  const secondaryHref =
    config.secondaryCta?.href ??
    config.brokerHref ??
    "/contact/?intent=broker";
  const showSecondary = secondaryHref !== config.quoteHref;

  return (
    <div className={className}>
      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <PremiumGoldCTA
          href={config.quoteHref}
          {...externalLinkProps(config.quoteHref)}
        >
          {config.quoteLabel}
        </PremiumGoldCTA>
        {showSecondary ? (
          <PremiumPilotButton
            href={secondaryHref}
            variant="secondary"
            showArrow={false}
            className={tone === "dark" ? "pilot-charcoal-secondary-btn" : undefined}
            {...externalLinkProps(secondaryHref)}
          >
            {config.secondaryCta?.label ?? "Talk to a Broker"}
          </PremiumPilotButton>
        ) : null}
      </div>
      <div className="mt-3">
        <HeroPhoneLink tone={tone === "dark" ? "dark" : "light"} />
      </div>
    </div>
  );
}

function CommercialHubHero({
  config,
  photo,
}: {
  config: ProductHeroProps["config"];
  photo: { src: string; alt: string } | null;
}) {
  return (
    <section
      className="pilot-hub-hero pilot-product-hero relative overflow-hidden border-b border-border bg-offwhite lg:min-h-[640px] lg:bg-charcoal"
      aria-labelledby={`pilot-product-hero-${config.slug}`}
    >
      <div className="relative z-10 mx-auto flex max-w-6xl flex-col justify-center px-4 py-14 sm:px-6 lg:min-h-[640px] lg:px-8 lg:py-20 xl:max-w-7xl">
        <div className="max-w-2xl">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark lg:text-gold">
            {config.eyebrow} · Windsor-Essex
          </p>
          <h1
            id={`pilot-product-hero-${config.slug}`}
            className="mt-3 text-[2.4rem] font-medium leading-[1.05] tracking-[-0.032em] text-charcoal sm:text-[3rem] lg:text-[3.5rem] lg:text-white"
          >
            {config.headline}
          </h1>
          <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-secondary sm:text-base lg:text-[1.125rem] lg:leading-[1.65] lg:text-white/90">
            <HeroLeadText text={config.heroLead} link={config.heroLeadLink} tone="hub" />
          </p>
          {config.heroSupporting ? (
            <p className="pilot-hub-supporting mt-3 max-w-prose text-[14px] leading-relaxed text-secondary/90 sm:text-[15px] lg:text-white/75">
              <HeroSupportingCopy
                text={config.heroSupporting}
                link={config.heroSupportingLink}
              />
            </p>
          ) : null}
          <HeroCtaCluster
            config={config}
            className="pilot-hub-hero-ctas mt-6 sm:mt-7"
          />
        </div>
      </div>
      {photo ? (
        <div className="relative aspect-[16/10] lg:absolute lg:inset-0 lg:z-0 lg:aspect-auto">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={PILOT_AUTO_HERO_IMAGE.quality}
            className="object-cover"
          />
          <div
            className="pointer-events-none absolute inset-0 hidden lg:block"
            aria-hidden
            style={{
              background:
                "linear-gradient(105deg, rgba(32,39,40,0.94) 0%, rgba(32,39,40,0.86) 34%, rgba(32,39,40,0.42) 62%, rgba(32,39,40,0.22) 100%)",
            }}
          />
        </div>
      ) : null}
    </section>
  );
}

export default function ProductHero({ config }: ProductHeroProps) {
  const registeredPhoto = config.photographySlug
    ? getPageHeroPhotography(config.photographySlug)
    : null;
  const heroPhoto = config.heroPhotoSrc
    ? {
        src: config.heroPhotoSrc,
        alt: registeredPhoto?.alt ?? config.headline,
        objectPosition: registeredPhoto?.objectPosition,
      }
    : registeredPhoto;

  const reduceMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const elevateCtas = config.heroCtasAfterHeadline === true;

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

  const photoShiftX = reduceMotion || isMobile ? 0 : pointer.x * 10;
  const photoShiftY = reduceMotion || isMobile ? 0 : pointer.y * 6;
  const copyShiftX = reduceMotion || isMobile ? 0 : pointer.x * -4;

  if (config.layout === "commercial-hub" && !config.fullbleedHeroSrc) {
    return <CommercialHubHero config={config} photo={heroPhoto ?? null} />;
  }

  if (config.fullbleedHeroSrc) {
    return (
      <FullbleedProductHero config={config} src={config.fullbleedHeroSrc} />
    );
  }

  return (
    <section
      ref={sectionRef}
      className="pilot-product-hero relative overflow-hidden border-b border-border bg-[#F5F1E8]"
      aria-labelledby={`pilot-product-hero-${config.slug}`}
      onPointerMove={onPointerMove}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        aria-hidden
        style={{
          background: `radial-gradient(circle at 70% 40%, ${config.accentColor}, transparent 55%)`,
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-11 sm:px-6 sm:py-14 lg:px-8 lg:py-[4.25rem] xl:max-w-7xl">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-14">
          <RevealOnScroll eager>
            <div
              className="max-w-xl lg:max-w-[34rem]"
              style={{ transform: `translate3d(${copyShiftX}px, 0, 0)` }}
            >
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold-dark">
                {config.eyebrow} · Windsor-Essex
              </p>
              <h1
                id={`pilot-product-hero-${config.slug}`}
                className="mt-3 text-[2.4rem] font-medium leading-[1.05] tracking-[-0.032em] text-charcoal sm:text-[3rem] lg:text-[3.5rem]"
              >
                {config.headline}
              </h1>
              {elevateCtas ? (
                <HeroCtaCluster config={config} className="mt-6 sm:mt-7" />
              ) : null}
              <p
                className={`${elevateCtas ? "mt-6" : "mt-4"} max-w-prose text-[15px] leading-relaxed text-secondary sm:text-base lg:text-[1.125rem] lg:leading-[1.65]`}
              >
                <HeroLeadText text={config.heroLead} link={config.heroLeadLink} tone="light" />
              </p>
              {config.heroSupporting ? (
                <p className="mt-3 max-w-prose text-[14px] leading-relaxed text-secondary/90 sm:text-[15px]">
                  <HeroSupportingCopy
                    text={config.heroSupporting}
                    link={config.heroSupportingLink}
                  />
                </p>
              ) : null}
              {!elevateCtas ? (
                <HeroCtaCluster config={config} className="mt-8" />
              ) : null}
            </div>
          </RevealOnScroll>

          {heroPhoto ? (
            <RevealOnScroll eager className="relative">
              <div className="pilot-product-hero-visual relative">
                <div className="pilot-product-hero-arc pointer-events-none">
                  <ProtectionArc active breathe={!reduceMotion} />
                </div>
                <div
                  className="pilot-product-hero-photo relative aspect-[4/3] overflow-hidden rounded-2xl border border-border/80 shadow-[0_24px_56px_rgba(32,39,40,0.14)] sm:aspect-[16/11] lg:aspect-[5/4]"
                  style={{
                    transform: `translate3d(${photoShiftX}px, ${photoShiftY}px, 0)`,
                  }}
                >
                  <Image
                    src={heroPhoto.src}
                    alt={heroPhoto.alt}
                    fill
                    preload
                    fetchPriority="high"
                    sizes="(max-width: 767px) 92vw, (max-width: 1024px) 90vw, 960px"
                    quality={75}
                    className={
                      heroPhoto.objectPosition
                        ? "object-cover"
                        : "object-cover object-center"
                    }
                    style={
                      heroPhoto.objectPosition
                        ? { objectPosition: heroPhoto.objectPosition }
                        : undefined
                    }
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    aria-hidden
                    style={{
                      background:
                        "linear-gradient(180deg, transparent 55%, rgba(32,39,40,0.18) 100%)",
                    }}
                  />
                </div>
              </div>
            </RevealOnScroll>
          ) : null}
        </div>
      </div>
    </section>
  );
}
