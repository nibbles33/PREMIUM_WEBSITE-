import fs from "node:fs";
import path from "node:path";
import {
  IMAGE_SLOTS,
  PAGE_IMAGE_SLOTS,
  type ImageSlotId,
} from "@/data/photography/image-slots";

/**
 * Server-only resolver. Returns the public URL when the owner file is in
 * `public/images/`, otherwise null so the page keeps its current render.
 */
export function resolveImageSlot(id: ImageSlotId): string | null {
  const slot = IMAGE_SLOTS[id];
  return resolvePublicImage(slot.filename);
}

/** Public URL when `public/images/heroes/<slug>.webp` exists, otherwise null. */
export function resolveFullbleedHero(slug: string): string | null {
  const relative = path.join("heroes", `${slug}.webp`);
  const absolute = path.join(process.cwd(), "public", "images", relative);
  if (!fs.existsSync(absolute)) return null;
  return `/images/heroes/${slug}.webp`;
}

/** Public URL when `public/images/<filename>` exists, otherwise null. */
export function resolvePublicImage(filename: string): string | null {
  const absolute = path.join(process.cwd(), "public", "images", filename);
  if (!fs.existsSync(absolute)) return null;
  return `/images/${filename}`;
}

export function resolvePageImageSlots(slug: string): {
  heroPhotoSrc?: string;
  coveragePhotoSrc?: string;
} {
  const mapping = PAGE_IMAGE_SLOTS[slug];
  if (!mapping) return {};
  const heroPhotoSrc = mapping.hero ? resolveImageSlot(mapping.hero) : null;
  const coveragePhotoSrc = mapping.coverage
    ? resolveImageSlot(mapping.coverage)
    : null;
  return {
    ...(heroPhotoSrc ? { heroPhotoSrc } : {}),
    ...(coveragePhotoSrc ? { coveragePhotoSrc } : {}),
  };
}
