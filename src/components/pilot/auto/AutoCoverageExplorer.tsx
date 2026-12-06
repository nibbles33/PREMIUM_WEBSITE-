"use client";

import { useId, useState } from "react";
import RevealOnScroll from "@/components/RevealOnScroll";
import { AUTO_ACCENT, autoCoverageItems } from "@/data/pilot-auto";
import { useCoverageTabKeyboard } from "@/hooks/useCoverageTabKeyboard";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export default function AutoCoverageExplorer() {
  const baseId = useId();
  const reduceMotion = usePrefersReducedMotion();
  const [activeId, setActiveId] = useState(autoCoverageItems[0].id);
  const active =
    autoCoverageItems.find((item) => item.id === activeId) ?? autoCoverageItems[0];
  const detailTitle = active.detailTitle ?? active.title;
  const detailDescription = active.detailDescription ?? active.detail;
  const ActiveIcon = active.icon;
  const handleTabKeyDown = useCoverageTabKeyboard(
    autoCoverageItems,
    activeId,
    setActiveId,
    baseId,
  );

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
              What does auto insurance actually protect?
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-secondary sm:text-base">
              Ontario coverage building blocks — explore each one visually.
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
              backgroundColor: `color-mix(in srgb, ${AUTO_ACCENT} 14%, #FAFAF8)`,
            }}
          >
            <ActiveIcon
              className="h-5 w-5"
              style={{ color: AUTO_ACCENT }}
              strokeWidth={1.5}
              aria-hidden
            />
          </span>
          <div className="min-w-0">
            <h3 className="text-lg font-medium tracking-tight text-charcoal">{detailTitle}</h3>
            <p className="mt-1.5 text-[14px] leading-relaxed text-secondary sm:text-[15px]">
              {detailDescription}
            </p>
          </div>
        </div>

        <div className="pilot-product-coverage-grid" role="tablist" aria-label="Auto coverage types">
          {autoCoverageItems.map((item, index) => {
            const Icon = item.icon;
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
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span
                    className="pilot-product-coverage-card-icon"
                    style={{
                      backgroundColor: isActive
                        ? "color-mix(in srgb, var(--pilot-gold) 18%, #fff)"
                        : `color-mix(in srgb, ${AUTO_ACCENT} 12%, #FAFAF8)`,
                    }}
                  >
                    <Icon
                      className="h-5 w-5"
                      style={{ color: isActive ? "#b8940f" : AUTO_ACCENT }}
                      strokeWidth={1.5}
                      aria-hidden
                    />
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
      </div>
    </section>
  );
}
