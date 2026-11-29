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
import styles from "./signature.module.css";

export default function SignatureQuote({ seed }: { seed: QuoteSessionSeed }) {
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
      data-concept="signature"
    >
      <section className={styles.stage} aria-label="Get a quote">
        <div className={styles.photo}>
          <PhotographicField
            product={visual}
            drift={!committed && !session.specialist}
            sizes="(max-width: 900px) 100vw, 58vw"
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

        <div className={styles.instrument}>
          <div className={styles.instrumentHead}>
            <p className={styles.instrumentKicker}>Configure</p>
          </div>

          <div
            className={styles.switcher}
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
                  className={`${styles.line} ${selected ? styles.lineOn : ""} ${
                    preview === item.id && !selected ? styles.lineHot : ""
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
                  <span className={styles.index}>{item.index}</span>
                  <span className={styles.lineBody}>
                    <span className={styles.lineName}>{item.label}</span>
                    <span className={styles.lineHint}>{item.lede}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {session.specialist ? (
            <SpecialistPanel
              route={session.specialist}
              onShowQuote={session.showChooser}
              showLede={false}
            />
          ) : null}

          {session.category ? (
            <QuoteWizard
              category={session.category}
              urlParams={session.urlParams}
            />
          ) : null}

          <QuoteAssurance
            tone="onLight"
            productId={session.category ?? preview}
          />
        </div>
      </section>
    </div>
  );
}
