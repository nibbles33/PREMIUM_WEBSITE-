"use client";

import { useState } from "react";
import {
  CHOOSER_COPY,
  PhotographicField,
  QuoteAssurance,
  QuoteWizard,
  SHOWCASE_PRODUCTS,
  SpecialistPanel,
  getShowcaseProduct,
  useQuoteSession,
} from "@/components/quote/showcase/QuoteShowcaseParts";
import type { QuoteSessionSeed } from "@/lib/quote/showcase";
import type { QuoteCategory } from "@/lib/quote/types";
import shared from "@/components/quote/showcase/showcase.module.css";
import styles from "./cinematic.module.css";

export default function CinematicQuote({ seed }: { seed: QuoteSessionSeed }) {
  const session = useQuoteSession(seed);
  const [preview, setPreview] = useState<QuoteCategory | null>(null);
  const activeId = session.category ?? preview ?? "auto";
  const visual = session.specialist ?? getShowcaseProduct(activeId);
  const committed = session.category;
  const product = committed ? getShowcaseProduct(committed) : null;
  const headline = session.specialist
    ? session.specialist.headline
    : product
      ? product.headline
      : preview
        ? getShowcaseProduct(preview).headline
        : CHOOSER_COPY.headline;
  const kicker = session.specialist
    ? session.specialist.kicker
    : product
      ? product.kicker
      : preview
        ? getShowcaseProduct(preview).kicker
        : CHOOSER_COPY.kicker;
  const lede = session.specialist
    ? session.specialist.lede
    : product
      ? product.lede
      : preview
        ? getShowcaseProduct(preview).lede
        : CHOOSER_COPY.lede;

  return (
    <div
      className={`${styles.page} ${committed ? styles.committed : ""} ${shared.safe}`}
      data-concept="cinematic"
    >
      <section className={styles.stage} aria-label="Get a quote">
        <div className={styles.frame}>
        <div className={styles.photoWrap}>
          <PhotographicField
            product={visual}
            drift={!committed && !session.specialist}
            sizes="100vw"
          />
          <div className={styles.scrim} aria-hidden />
          <div className={styles.copy}>
            <p className={styles.kicker}>{kicker}</p>
            {committed ? (
              <p className={styles.display}>{headline}</p>
            ) : (
              <h1 className={styles.display}>{headline}</h1>
            )}
            <p className={styles.lede}>{lede}</p>
          </div>
        </div>
        <nav
          className={styles.rail}
          aria-label="Insurance lines"
          onMouseLeave={() => setPreview(null)}
        >
          {SHOWCASE_PRODUCTS.map((item) => {
            const selected = session.category === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                className={`${styles.railBtn} ${selected ? styles.railOn : ""} ${
                  preview === item.id && !selected ? styles.railHot : ""
                }`}
                onMouseEnter={() => setPreview(item.id)}
                onFocus={() => setPreview(item.id)}
                onBlur={(event) => {
                  const next = event.relatedTarget;
                  if (
                    next instanceof Node &&
                    event.currentTarget.parentElement?.contains(next)
                  ) {
                    return;
                  }
                  setPreview(null);
                }}
                onClick={() => session.choose(item.id)}
              >
                <span className={styles.railIndex}>{item.index}</span>
                <span className={styles.railLabel}>{item.label}</span>
              </button>
            );
          })}
        </nav>
        </div>

        {session.specialist ? (
          <div className={styles.dock}>
            <div className={styles.dockInner}>
              <SpecialistPanel
                route={session.specialist}
                onShowQuote={session.showChooser}
                showLede={false}
              />
              <QuoteAssurance tone="onLight" productId={null} />
            </div>
          </div>
        ) : null}

        {session.category ? (
          <div className={styles.dock}>
            <div className={styles.dockInner}>
              <QuoteWizard
                category={session.category}
                urlParams={session.urlParams}
              />
              <QuoteAssurance tone="onLight" productId={session.category} />
            </div>
          </div>
        ) : null}

        {!session.category && !session.specialist ? (
          <div className={styles.shelf}>
            <QuoteAssurance tone="onLight" productId={preview} variant="band" />
          </div>
        ) : null}
      </section>
    </div>
  );
}
