import Link from "next/link";
import CountUpStat from "@/components/CountUpStat";
import { HOMEPAGE_AUTHORITY } from "@/data/homepage-authority";
import type { GooglePlaceRatingResult } from "@/lib/google/places";

const VALUE_CLASS =
  "text-[36px] font-medium leading-none tracking-[-0.04em] text-gold lg:text-[52px]";
const LABEL_CLASS =
  "mt-2 text-[12px] font-medium uppercase tracking-[0.14em] text-white/70 sm:text-[13px]";
const CELL_CLASS =
  "flex min-h-[72px] flex-col justify-center px-3 py-3 sm:min-h-[84px] sm:px-5 sm:py-4 lg:min-h-[96px] lg:px-7";

/**
 * Editorial authority band under the hero.
 * Continuous proof strip — Google live proof replaces the oversized Oracle cell.
 * Oracle RMS remains in hero / Windsor story / company identity.
 *
 * The Google cell shows the live Places rating and count when available, so it
 * always matches the reviews section further down the page. If the Places
 * request fails it falls back to the owner-published profile figure.
 *
 * Note: "50+ Insurance Carriers" is intentionally NOT shown until owner confirms
 * the claim (repo currently lists 43 unique partners in allPartners).
 */
export default function PilotAuthorityStrip({
  ratingResult,
}: {
  ratingResult?: GooglePlaceRatingResult;
}) {
  const { clients, awards, google } = HOMEPAGE_AUTHORITY;
  const isLive = ratingResult?.status === "live";
  const rating = isLive ? ratingResult.rating : google.baselineRating;
  const reviewCount = isLive
    ? ratingResult.reviewCount
    : google.baselineReviewCount;

  return (
    <section
      className="pilot-authority-strip wow-charcoal border-b border-white/10"
      style={{ backgroundColor: "#202728" }}
      aria-label="Premium Insurance Brokers at a glance"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <ul className="grid grid-cols-2 lg:grid-cols-4">
          <li className={CELL_CLASS}>
            <CountUpStat value={2700} suffix="+" className={VALUE_CLASS} />
            <p className={LABEL_CLASS}>{clients.label}</p>
          </li>

          <li className={`${CELL_CLASS} border-l border-white/10`}>
            <CountUpStat value={31} suffix="+" className={VALUE_CLASS} />
            <p className={LABEL_CLASS}>Years combined experience</p>
          </li>

          <li className={`${CELL_CLASS} border-t border-white/10 lg:border-l lg:border-t-0`}>
            <CountUpStat
              value={Number(awards.value)}
              className={VALUE_CLASS}
            />
            <p className={LABEL_CLASS}>Awards &amp; recognition</p>
          </li>

          <li className={`${CELL_CLASS} border-l border-t border-white/10 lg:border-t-0`}>
            <div className={`flex items-baseline gap-1.5 ${VALUE_CLASS}`}>
              <CountUpStat value={Number(rating.toFixed(1))} decimals={1} />
              <span className="text-[22px] leading-none text-gold lg:text-[28px]" aria-hidden>
                ★
              </span>
            </div>
            <p className={LABEL_CLASS}>
              Google rating · {reviewCount.toLocaleString("en-CA")} reviews
            </p>
            <Link
              href={google.shareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex min-h-6 items-center text-[12px] font-medium text-gold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-[13px]"
            >
              Read on Google →
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
