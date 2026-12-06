"use client";

import Image from "next/image";
import Link from "next/link";
import PilotInfiniteRail from "@/components/pilot/PilotInfiniteRail";
import RevealOnScroll from "@/components/RevealOnScroll";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { HOMEPAGE_AUTHORITY } from "@/data/homepage-authority";
import type {
  GooglePlaceRatingResult,
  GooglePlaceReview,
} from "@/lib/google/places";

function Stars({ rating, size = "md" }: { rating: number; size?: "md" | "lg" }) {
  const full = Math.floor(rating);
  const hasHalf = rating - full >= 0.4 && rating - full < 0.9;
  const dim = size === "lg" ? "h-7 w-7" : "h-5 w-5";
  return (
    <span className="inline-flex items-center gap-1" aria-hidden>
      {Array.from({ length: 5 }, (_, i) => {
        const filled = i < full || (i === full && hasHalf);
        return (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={`${dim} ${filled ? "text-gold" : "text-white/25"}`}
            fill="currentColor"
          >
            <path d="M10 1.5l2.35 5.1 5.55.7-4.1 3.85 1.1 5.45L10 14.7l-4.9 2.9 1.1-5.45-4.1-3.85 5.55-.7L10 1.5z" />
          </svg>
        );
      })}
    </span>
  );
}

function ReviewCard({ review }: { review: GooglePlaceReview }) {
  return (
    <article className="wow-card wow-glow w-[300px] shrink-0 rounded-[16px] border border-white/10 bg-white/[0.05] px-5 py-5 sm:w-[340px] sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[14px] font-medium text-white">{review.authorName}</p>
        <Stars rating={review.rating} />
      </div>
      {review.relativeTime ? (
        <p className="mt-1 text-[12px] text-white/60">{review.relativeTime}</p>
      ) : null}
      <p className="mt-3 text-[14px] leading-relaxed text-white/75 sm:text-[15px]">
        “{review.text}”
      </p>
    </article>
  );
}

function ReviewRail({ reviews }: { reviews: GooglePlaceReview[] }) {
  const reduceMotion = usePrefersReducedMotion();
  const cards = reviews.map((review, index) => (
    <ReviewCard key={`${review.authorName}-${index}`} review={review} />
  ));
  if (reduceMotion || reviews.length < 2) {
    return <div className="flex flex-col gap-4">{cards}</div>;
  }
  const sequence = (
    <div className="flex w-max gap-4 pr-4">{cards}</div>
  );
  return (
    <PilotInfiniteRail
      durationSeconds={36}
      measureFirstChildShift
      ariaLabel="Google reviews"
    >
      {sequence}
      <div className="flex w-max gap-4 pr-4" aria-hidden>
        {reviews.map((review, index) => (
          <ReviewCard key={`b-${review.authorName}-${index}`} review={review} />
        ))}
      </div>
      <div className="flex w-max gap-4 pr-4" aria-hidden>
        {reviews.map((review, index) => (
          <ReviewCard key={`c-${review.authorName}-${index}`} review={review} />
        ))}
      </div>
      <div className="flex w-max gap-4 pr-4" aria-hidden>
        {reviews.map((review, index) => (
          <ReviewCard key={`d-${review.authorName}-${index}`} review={review} />
        ))}
      </div>
    </PilotInfiniteRail>
  );
}

type Props = {
  ratingResult: GooglePlaceRatingResult;
  /** Owner reviews photograph. Omitted when the file is not in public/images. */
  photoSrc?: string | null;
};

/**
 * Concept F — major Google social-proof section.
 * Live rating/reviews when Places succeeds; polished customer fallback otherwise.
 * Never fabricates rating, count, or review text. Never exposes API/dev messaging.
 */
export default function PilotGoogleReviews({ ratingResult, photoSrc }: Props) {
  const { google } = HOMEPAGE_AUTHORITY;
  const isLive = ratingResult.status === "live";
  const reviews = isLive ? ratingResult.reviews : [];

  return (
    <section
      className="wow-charcoal border-t border-white/10 py-14 sm:py-[4.5rem] lg:py-[5.25rem]"
      aria-labelledby="pilot-google-reviews-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <RevealOnScroll>
          <div className="grid min-h-[450px] items-stretch gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-14 lg:min-h-[500px]">
            <div className="flex flex-col justify-center">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
                Google reviews
              </p>
              <h2
                id="pilot-google-reviews-heading"
                className="mt-4 max-w-lg text-[2.15rem] font-medium tracking-[-0.035em] text-white sm:text-[2.7rem] lg:text-[3.2rem]"
              >
                What our clients say about Premium.
              </h2>
              <h3 className="mt-6 text-[13px] font-medium uppercase tracking-[0.14em] text-gold">
                How reviews are shown
              </h3>
              <ul className="mt-3 max-w-md list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-white/90">
                <li>The rating and review count come from Google when the profile is available.</li>
                <li>Review excerpts are the text Google returns.</li>
                <li>The full set of reviews stays on the Google profile.</li>
              </ul>
              {photoSrc ? (
                <div className="relative mt-6 aspect-[16/9] max-h-52 overflow-hidden rounded-2xl">
                  <Image
                    src={photoSrc}
                    alt="Bright office interior with a desk and windows"
                    fill
                    sizes="(min-width: 1024px) 480px, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : null}

              {isLive ? (
                <div className="mt-8">
                  <p className="text-[4rem] font-medium leading-none tracking-[-0.04em] text-white sm:text-[4.5rem]">
                    {ratingResult.rating.toFixed(1)}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                    <Stars rating={ratingResult.rating} size="lg" />
                    <p className="text-[15px] text-white/65">
                      {ratingResult.reviewCount.toLocaleString("en-CA")} Google
                      reviews
                    </p>
                  </div>
                </div>
              ) : (
                <div className="mt-8 max-w-md">
                  <p className="text-[1.4rem] font-medium leading-snug tracking-[-0.025em] text-white sm:text-[1.55rem]">
                    See what our clients are saying on Google.
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/60 sm:text-[15px]">
                    Open our verified Google Business Profile for authentic
                    ratings and reviews from Windsor-Essex clients.
                  </p>
                </div>
              )}

              <p className="mt-6 max-w-md text-[14px] leading-relaxed text-white/70">
                Reviews for {google.businessName}. Ratings provided by Google.
              </p>

              <div className="mt-8">
                <Link
                  href={google.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-[14px] font-medium text-charcoal transition-colors hover:bg-gold/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {isLive ? "Read all Google reviews" : "View Google reviews"}
                  <span aria-hidden>→</span>
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-4">
              {reviews.length > 0 ? (
                <ReviewRail reviews={reviews} />
              ) : (
                <div className="rounded-[18px] border border-white/10 bg-white/[0.04] px-6 py-8 sm:px-8 sm:py-10">
                  <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-gold">
                    Google Business Profile
                  </p>
                  <p className="mt-4 text-[1.35rem] font-medium tracking-[-0.02em] text-white sm:text-[1.55rem]">
                    {google.businessName}
                  </p>
                  <p className="mt-3 text-[14px] leading-relaxed text-white/60">
                    {google.address}
                  </p>
                  <p className="mt-8 max-w-md text-[14px] leading-relaxed text-white/70">
                    Authentic client reviews from Google appear here when
                    available. We never invent testimonials.
                  </p>
                  <Link
                    href={google.shareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex min-h-11 items-center text-[14px] font-medium text-gold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    Open Google profile →
                  </Link>
                </div>
              )}
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
