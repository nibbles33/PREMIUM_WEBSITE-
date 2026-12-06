"use client";

import { createElement, useCallback, useId, useState, type CSSProperties } from "react";
import PremiumGoldCTA from "@/components/pilot/PremiumGoldCTA";
import RevealOnScroll from "@/components/RevealOnScroll";
import { coverageIcon } from "@/components/pilot/coverage-icons";
import { useCoverageTabKeyboard } from "@/hooks/useCoverageTabKeyboard";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { track } from "@/lib/analytics";
import type { PilotProductPageConfig } from "@/types/pilot-product";

type ProductCoverageExplorerProps = {
  config: Pick<
    PilotProductPageConfig,
    | "slug"
    | "coverageHeading"
    | "coverageIntro"
    | "coverageItems"
    | "coverageExplorerLabel"
    | "accentColor"
    | "quoteHref"
    | "quoteLabel"
  >;
};

export default function ProductCoverageExplorer({ config }: ProductCoverageExplorerProps) {
  const baseId = useId();
  const reduceMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState(config.coverageItems[0]?.id ?? "");

  const selectCoverage = useCallback(
    (id: string) => {
      setActiveId(id);
      track("coverage_explorer_interact", {
        product_slug: config.slug,
        coverage_id: id,
        action: "select",
      });
    },
    [config.slug],
  );

  const active =
    config.coverageItems.find((item) => item.id === activeId) ??
    config.coverageItems[0];
  const handleTabKeyDown = useCoverageTabKeyboard(
    config.coverageItems,
    activeId,
    selectCoverage,
    baseId,
  );
  if (!active) return null;

  const detailTitle = active.detailTitle ?? active.title;
  const detailDescription = active.detailDescription ?? active.detail;

  return (
    <section
      className="border-b border-border bg-offwhite py-12 sm:py-14 lg:py-[4.5rem]"
      aria-labelledby={`${baseId}-heading`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <RevealOnScroll>
          <div className="mx-auto max-w-3xl text-center">
            <h2
              id={`${baseId}-heading`}
              className="text-[1.65rem] font-medium tracking-[-0.025em] text-charcoal sm:text-[1.9rem] lg:text-[2.15rem]"
            >
              {config.coverageHeading}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary sm:text-base">
              {config.coverageIntro}
            </p>
          </div>
        </RevealOnScroll>

        <div
          id={`${baseId}-panel`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeId}`}
          className="mt-8 flex items-start gap-4 rounded-xl border border-gold/25 bg-[#FBF5E5]/70 px-4 py-4 sm:gap-5 sm:px-6 sm:py-5 lg:mt-10"
        >
          <span
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
            style={{
              backgroundColor: `color-mix(in srgb, ${config.accentColor} 14%, #FAFAF8)`,
            }}
          >
            {createElement(coverageIcon(active.icon), {
              className: "h-5 w-5",
              style: { color: config.accentColor } satisfies CSSProperties,
              strokeWidth: 1.5,
              "aria-hidden": true,
            })}
          </span>
          <div className="min-w-0">
            <h3 className="text-lg font-medium tracking-tight text-charcoal">
              {detailTitle}
            </h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-secondary sm:text-[15px]">
              {detailDescription}
            </p>
          </div>
        </div>

        <div
          className="pilot-product-coverage-grid"
          role="tablist"
          aria-label={config.coverageExplorerLabel}
        >
          {config.coverageItems.map((item, index) => {
            const isActive = item.id === activeId;
            return (
              <RevealOnScroll key={item.id} className="h-full">
                <button
                  type="button"
                  role="tab"
                  id={`${baseId}-tab-${item.id}`}
                  aria-selected={isActive}
                  aria-controls={`${baseId}-panel`}
                  className={`pilot-product-coverage-card h-full ${isActive ? "is-active" : ""}`}
                  style={{
                    transitionDelay: reduceMotion ? undefined : `${index * 40}ms`,
                  }}
                  onClick={() => selectCoverage(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span
                    className="pilot-product-coverage-card-icon"
                    style={{
                      backgroundColor: isActive
                        ? "color-mix(in srgb, var(--pilot-gold) 18%, #fff)"
                        : `color-mix(in srgb, ${config.accentColor} 12%, #FAFAF8)`,
                    }}
                  >
                    {createElement(coverageIcon(item.icon), {
                      className: "h-5 w-5",
                      style: { color: isActive ? "#b8940f" : config.accentColor } satisfies CSSProperties,
                      strokeWidth: 1.5,
                      "aria-hidden": true,
                    })}
                  </span>
                  <span className="pilot-product-coverage-card-copy">
                    <span className="pilot-product-coverage-card-label">{item.title}</span>
                    <span className="pilot-product-coverage-card-desc">{item.description}</span>
                  </span>
                  <span className="pilot-product-coverage-card-ring" aria-hidden />
                </button>
              </RevealOnScroll>
            );
          })}
        </div>

        {config.slug.includes("life") ||
        config.slug === "disability-insurance" ||
        config.slug === "group-benefits" ? (
          <RevealOnScroll className="pilot-product-explorer-cta mt-10 text-center">
            <PremiumGoldCTA href={config.quoteHref}>{config.quoteLabel}</PremiumGoldCTA>
          </RevealOnScroll>
        ) : null}
      </div>
    </section>
  );
}
