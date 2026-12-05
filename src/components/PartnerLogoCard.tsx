import Image from "next/image";
import Link from "next/link";
import type { PartnerLogo } from "@/data/partners";

type PartnerLogoCardProps = {
  partner: PartnerLogo;
  /** Larger cards for homepage marquee / partners directory */
  size?: "marquee" | "directory";
  href?: string;
  tabIndex?: number;
  className?: string;
};

const sizeClasses = {
  marquee: {
    shell:
      "h-[88px] min-w-[160px] px-5 sm:h-[104px] sm:min-w-[188px] sm:px-6 lg:h-[120px] lg:min-w-[210px]",
    img: "max-h-12 max-w-[140px] sm:max-h-16 sm:max-w-[168px] lg:max-h-[72px] lg:max-w-[188px]",
  },
  directory: {
    shell: "h-auto min-h-[168px] flex-col gap-3 px-3 py-4 sm:min-h-[176px] sm:px-4",
    img: "h-16 w-auto max-w-[168px] object-contain sm:h-[72px] sm:max-w-[188px]",
  },
} as const;

export default function PartnerLogoCard({
  partner,
  size = "directory",
  href,
  tabIndex,
  className = "",
}: PartnerLogoCardProps) {
  const dims = sizeClasses[size];
  const showName = size === "directory";
  const inner = (
    <>
      <Image
        src={partner.src}
        alt={showName ? "" : partner.alt}
        width={240}
        height={96}
        quality={90}
        className={`h-auto w-auto object-contain ${dims.img}`}
      />
      {showName ? (
        <span className="line-clamp-2 text-center text-[13px] font-medium leading-snug text-charcoal">
          {partner.name}
        </span>
      ) : null}
    </>
  );

  const shellClass = `partner-logo-card interactive-press flex shrink-0 items-center justify-center rounded-xl border border-border/80 bg-white shadow-[0_4px_16px_rgba(32,39,40,0.05)] transition-[border-color,box-shadow,transform] duration-300 ease-out hover:border-gold/35 hover:shadow-[0_8px_24px_rgba(32,39,40,0.09)] ${dims.shell} ${className}`;

  if (href) {
    return (
      <Link
        href={href}
        tabIndex={tabIndex}
        className={`${shellClass} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold`}
        aria-label={`${partner.name} — see all partners`}
      >
        {inner}
      </Link>
    );
  }

  return (
    <div className={shellClass} title={partner.name}>
      {inner}
    </div>
  );
}
