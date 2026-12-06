import { Check } from "lucide-react";
import { preload } from "react-dom";
import HeroPhoneLink from "@/components/pilot/HeroPhoneLink";
import PremiumGoldCTA from "@/components/pilot/PremiumGoldCTA";
import PremiumPilotButton from "@/components/pilot/PremiumPilotButton";
import { heroEyebrow, heroImageAlt } from "@/lib/wow/hero-eyebrow";

const WIDTHS = [640, 750, 828, 1080, 1200];

function lcpImage(src: string, sizes: string, quality = 75) {
  const encoded = encodeURIComponent(src);
  const srcSet = WIDTHS.map(
    (width) => `/_next/image/?url=${encoded}&w=${width}&q=${quality} ${width}w`,
  ).join(", ");
  const href = `/_next/image/?url=${encoded}&w=750&q=${quality}`;
  preload(href, {
    as: "image",
    imageSrcSet: srcSet,
    imageSizes: sizes,
    fetchPriority: "high",
  });
  return { src: href, srcSet, sizes };
}

function LcpImage({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
}) {
  const image = lcpImage(src, sizes);
  return (
    // Native img so hydration cannot swap the node and push LCP into a later frame.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      alt={alt}
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.sizes}
      width={750}
      height={422}
      fetchPriority="high"
      decoding="async"
      className={className}
    />
  );
}

const TRUST = ["40+ insurers", "Licensed Ontario brokers", "Local Windsor team"];

type HubFullbleedHeroProps = {
  slug: string;
  headline: string;
  lead: string;
  quoteHref: string;
  quoteLabel: string;
  brokerHref: string;
  headingId: string;
};

/** Same full-bleed hero as the product pages, for the two custom hubs. */
export default function HubFullbleedHero({
  slug,
  headline,
  lead,
  quoteHref,
  quoteLabel,
  brokerHref,
  headingId,
}: HubFullbleedHeroProps) {
  const src = `/images/heroes/${slug}.webp`;

  return (
    <section
      className="pilot-product-hero relative min-h-[70vh] overflow-hidden bg-charcoal lg:min-h-[640px]"
      aria-labelledby={headingId}
    >
      <LcpImage
        src={src}
        alt={heroImageAlt(slug, headline)}
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover"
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
            {heroEyebrow(slug)}
          </p>
          <h1
            id={headingId}
            className="mt-3 text-[2.4rem] font-medium leading-[1.05] tracking-[-0.032em] text-white sm:text-[3rem] lg:text-[3.5rem]"
          >
            {headline}
          </h1>
          <p className="mt-4 max-w-prose text-[15px] leading-relaxed text-white/90 sm:text-base lg:text-[1.125rem]">
            {lead}
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center">
            <PremiumGoldCTA href={quoteHref}>{quoteLabel}</PremiumGoldCTA>
            <PremiumPilotButton href={brokerHref} variant="secondary" showArrow={false}>
              Talk to a Broker
            </PremiumPilotButton>
          </div>
          <div className="mt-3">
            <HeroPhoneLink tone="dark" />
          </div>
          <ul className="mt-6 flex flex-col gap-2 text-[14px] text-white sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2">
            {TRUST.map((point) => (
              <li key={point} className="flex items-center gap-2">
                <Check className="h-4 w-4 shrink-0 text-gold" strokeWidth={2.25} aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
