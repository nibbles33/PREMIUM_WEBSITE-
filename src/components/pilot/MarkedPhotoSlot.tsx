type MarkedPhotoSlotProps = {
  label: string;
  /** Tighter label for rails and thumbnails. */
  compact?: boolean;
  className?: string;
};

/** Stand-in for a photo that is not approved for this slot. */
export default function MarkedPhotoSlot({
  label,
  compact = false,
  className = "",
}: MarkedPhotoSlotProps) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center bg-[#E4DDD0] ${className}`}
      role="img"
      aria-label={label}
    >
      <span
        className={`px-2 text-center font-semibold uppercase tracking-[0.12em] text-charcoal/75 ${
          compact ? "text-[9px] leading-tight" : "text-[11px] leading-snug"
        }`}
      >
        Photo coming soon
      </span>
    </div>
  );
}

/** Personal auto hero. Keep it on the Auto page only. */
export const REPEATED_CAR_PHOTO_SRC =
  "/images/photography/personal/auto-insurance.webp";

export function isRepeatedCarPhoto(src: string | undefined | null): boolean {
  return src === REPEATED_CAR_PHOTO_SRC;
}
