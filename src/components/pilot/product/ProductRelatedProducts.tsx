"use client";

import Image from "next/image";
import Link from "next/link";
import { isRepeatedCarPhoto } from "@/components/pilot/MarkedPhotoSlot";
import RelatedProductsScrollRail from "@/components/pilot/RelatedProductsScrollRail";
import RevealOnScroll from "@/components/RevealOnScroll";
import {
  getPageHeroPhotography,
  getPhotographySlugFromHref,
  PILOT_AUTO_RELATED_IMAGE,
} from "@/data/photography";
import type { ProductRelatedItem } from "@/types/pilot-product";

type ProductRelatedProductsProps = {
  heading: string;
  intro: string;
  products: ProductRelatedItem[];
  fromSlug: string;
};

export default function ProductRelatedProducts({
  heading,
  intro,
  products,
  fromSlug,
  autoPhotoSrc = null,
}: ProductRelatedProductsProps & { autoPhotoSrc?: string | null }) {
  return (
    <section
      className="border-b border-border bg-[#FBF5E5] py-11 sm:py-12 lg:py-14"
      aria-labelledby="pilot-product-related-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <RevealOnScroll>
          <div className="max-w-2xl lg:max-w-3xl">
            <h2
              id="pilot-product-related-heading"
              className="text-[1.65rem] font-medium tracking-[-0.025em] text-charcoal sm:text-[1.85rem] lg:text-[2.1rem]"
            >
              {heading}
            </h2>
            <p className="mt-2 max-w-prose text-[14px] leading-relaxed text-secondary sm:text-[15px] lg:text-base">
              {intro}
            </p>
          </div>
        </RevealOnScroll>

        <RelatedProductsScrollRail variant="product" className="mt-8 sm:mt-10 lg:mt-12">
            {products.map((item) => {
              // Prefer explicit card photo; fall back to route placement only when
              // a real placement exists (avoid commercial-hub fallback for agri pages
              // that intentionally have no hero photography yet).
              const hrefSlug = getPhotographySlugFromHref(item.href);
              const photo =
                getPageHeroPhotography(item.photoSlug) ??
                (hrefSlug !== "commercial-insurance" ||
                item.href.includes("commercial-insurance")
                  ? getPageHeroPhotography(hrefSlug)
                  : undefined);
              const useAutoSlot =
                Boolean(autoPhotoSrc) &&
                (hrefSlug === "auto-insurance" ||
                  item.href === "/auto-insurance/" ||
                  isRepeatedCarPhoto(photo?.src));
              const src = useAutoSlot ? autoPhotoSrc : photo?.src;
              return (
                <li key={item.href} className="shrink-0">
                  <Link
                    href={item.href}
                    data-track="related_product_click"
                    data-track-from-slug={fromSlug}
                    data-track-to-slug={
                      item.photoSlug ||
                      (hrefSlug !== "commercial-insurance"
                        ? hrefSlug
                        : item.href.replace(/^\/|\/$/g, ""))
                    }
                    className="pilot-product-related-card group block w-[220px] overflow-hidden rounded-2xl border border-border/80 bg-white shadow-[0_10px_28px_rgba(32,39,40,0.08)] transition-[border-color,box-shadow,transform] duration-200 hover:border-gold/45 hover:shadow-[0_16px_36px_rgba(208,173,38,0.16)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold sm:w-[260px] lg:w-[340px]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[5/4]">
                      {src ? (
                        <Image
                          src={src}
                          alt={photo?.alt ?? `${item.label} insurance`}
                          fill
                          sizes={PILOT_AUTO_RELATED_IMAGE.sizes}
                          quality={PILOT_AUTO_RELATED_IMAGE.quality}
                          loading="lazy"
                          className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                        />
                      ) : null}
                      <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent" />
                      <p className="absolute bottom-3 left-3.5 text-lg font-medium tracking-tight text-white sm:text-xl">
                        {item.label}
                      </p>
                    </div>
                    <p className="flex items-center justify-between px-4 py-3.5 text-[13px] font-medium text-gold-dark sm:text-[14px]">
                      <span>Explore coverage</span>
                      <span
                        aria-hidden
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </p>
                  </Link>
                </li>
              );
            })}
        </RelatedProductsScrollRail>
      </div>
    </section>
  );
}
