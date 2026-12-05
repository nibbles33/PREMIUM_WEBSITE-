import Link from "next/link";
import CountUpStat from "@/components/CountUpStat";
import { HOMEPAGE_AUTHORITY } from "@/data/homepage-authority";
import type { GooglePlaceRatingResult } from "@/lib/google/places";

type Props = {
  googleRating: GooglePlaceRatingResult;
};

const VALUE_CLASS =
  "text-[2.8rem] font-medium leading-none tracking-[-0.04em] text-gold sm:text-[3.4rem] lg:text-[4.25rem]";
const LABEL_CLASS =
  "mt-3 text-[12px] font-medium uppercase tracking-[0.14em] text-white/70 sm:text-[13px]";

/**
 * Editorial authority band under the hero.
 * Continuous proof strip — Google live proof replaces the oversized Oracle cell.
 * Oracle RMS remains in hero / Windsor story / company identity.
 *
 * Live Google rating uses the same typographic prominence as 2,700+ / 31+ / 8.
 * Fallback never presents baseline 4.7 / 82 as live data.
 *
 * Note: "50+ Insurance Carriers" is intentionally NOT shown until owner confirms
 * the claim (repo currently lists 43 unique partners in allPartners).
 */
export default function PilotAuthorityStrip({ googleRating }: Props) {
  const { clients, awards, google } = HOMEPAGE_AUTHORITY;
  const isLive = googleRating.status === "live";

  return (
    <section
      className="pilot-authority-strip wow-charcoal border-b border-white/10"
      style={{ backgroundColor: "#202728" }}
      aria-label="Premium Insurance Brokers at a glance"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <ul className="grid grid-cols-2 lg:grid-cols-4">
          <li className="flex min-h-[140px] flex-col justify-center px-3 py-6 sm:min-h-[168px] sm:px-5 sm:py-8 lg:min-h-[190px] lg:px-7">
            <CountUpStat
              value={2700}
              suffix="+"
              ariaLabel={`${clients.value} ${clients.label}`}
              className={VALUE_CLASS}
            />
            <p className={LABEL_CLASS}>{clients.label}</p>
          </li>

          <li className="flex min-h-[140px] flex-col justify-center border-l border-white/10 px-3 py-6 sm:min-h-[168px] sm:px-5 sm:py-8 lg:min-h-[190px] lg:px-7">
            <CountUpStat
              value={31}
              suffix="+"
              ariaLabel="31+ years combined experience"
              className={VALUE_CLASS}
            />
            <p className={LABEL_CLASS}>Years combined experience</p>
          </li>

          <li className="flex min-h-[140px] flex-col justify-center border-t border-white/10 px-3 py-6 sm:min-h-[168px] sm:px-5 sm:py-8 lg:min-h-[190px] lg:border-l lg:border-t-0 lg:px-7">
            <CountUpStat
              value={Number(awards.value)}
              ariaLabel={`${awards.value} awards and recognition`}
              className={VALUE_CLASS}
            />
            <p className={LABEL_CLASS}>Awards &amp; recognition</p>
          </li>

          <li className="flex min-h-[140px] flex-col justify-center border-l border-t border-white/10 px-3 py-6 sm:min-h-[168px] sm:px-5 sm:py-8 lg:min-h-[190px] lg:border-t-0 lg:px-7">
            {isLive ? (
              <>
                <p className={`flex items-baseline gap-2 ${VALUE_CLASS}`}>
                  <span>{googleRating.rating.toFixed(1)}</span>
                  <span
                    className="text-[1.15rem] leading-none text-[#E2A800] sm:text-[1.35rem] lg:text-[1.5rem]"
                    aria-hidden
                  >
                    ★
                  </span>
                </p>
                <p className={LABEL_CLASS}>
                  {googleRating.reviewCount.toLocaleString("en-CA")} Google
                  reviews
                </p>
              </>
            ) : (
              <>
                {/* Graceful fallback — never show baseline 4.7 / 82 as live */}
                <p className={VALUE_CLASS}>Google</p>
                <p className={LABEL_CLASS}>Client reviews</p>
                <Link
                  href={google.shareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 text-[12px] font-medium text-gold underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:text-[13px]"
                >
                  Read on Google →
                </Link>
              </>
            )}
          </li>
        </ul>
      </div>
    </section>
  );
}
