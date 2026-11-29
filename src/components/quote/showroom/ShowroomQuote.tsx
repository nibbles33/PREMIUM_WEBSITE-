"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import {
  QuoteAssurance,
  QuoteWizard,
  SHOWCASE_PRODUCTS,
  SpecialistPanel,
  getShowcaseProduct,
  useQuoteSession,
} from "@/components/quote/showcase/QuoteShowcaseParts";
import {
  QUOTE_PHONE_DISPLAY,
  QUOTE_PHONE_HREF,
  type QuoteSessionSeed,
  type ShowcaseProduct,
} from "@/lib/quote/showcase";
import shared from "@/components/quote/showcase/showcase.module.css";
import styles from "./showroom.module.css";

const PLACEMENT: Record<ShowcaseProduct["id"], string> = {
  auto: styles.feature,
  home: styles.home,
  business: styles.business,
  commercialAuto: styles.fleet,
  farm: styles.farm,
};

function Panel({
  product,
  priority,
  onChoose,
}: {
  product: ShowcaseProduct;
  priority: boolean;
  onChoose: () => void;
}) {
  const Title = product.id === "auto" ? "h1" : "p";
  return (
    <button
      type="button"
      className={`${styles.panel} ${PLACEMENT[product.id]}`}
      onClick={onChoose}
    >
      <Image
        src={product.image}
        alt=""
        fill
        priority={priority}
        quality={82}
        sizes={
          product.id === "auto"
            ? "(max-width: 800px) 100vw, 58vw"
            : "(max-width: 800px) 50vw, 40vw"
        }
        className={styles.panelPhoto}
        style={
          {
            "--pos-d": product.desktopPosition,
            "--pos-m": product.mobilePosition,
          } as CSSProperties
        }
      />
      <span className={styles.panelShade} aria-hidden />
      <span className={styles.panelCopy}>
        <span className={styles.kicker}>{product.label}</span>
        <Title className={styles.panelTitle}>{product.headline}</Title>
      </span>
    </button>
  );
}

export default function ShowroomQuote({ seed }: { seed: QuoteSessionSeed }) {
  const session = useQuoteSession(seed);
  const [entered, setEntered] = useState(false);
  const product = session.category ? getShowcaseProduct(session.category) : null;
  const inCampaign = Boolean(product || session.specialist);

  return (
    <div className={`${styles.page} ${shared.safe}`} data-concept="showroom">
      {!inCampaign ? (
        <>
          <div className={styles.gallery} aria-label="Insurance lines">
            {SHOWCASE_PRODUCTS.map((item) => (
              <Panel
                key={item.id}
                product={item}
                priority={item.id === "auto"}
                onChoose={() => {
                  setEntered(true);
                  session.choose(item.id);
                }}
              />
            ))}
          </div>
          <div className={styles.galleryNote}>
            <p>
              <a href={QUOTE_PHONE_HREF}>Call {QUOTE_PHONE_DISPLAY}</a>
              {" · "}
              RIBO-licensed · A division of Oracle RMS · Windsor-Essex
            </p>
            <p>A licensed broker reviews what you send. Nothing is bound online.</p>
          </div>
        </>
      ) : (
        <div className={styles.campaign}>
          <div className={styles.campaignPhoto}>
            <Image
              src={(session.specialist ?? product)!.image}
              alt={(session.specialist ?? product)!.alt}
              fill
              priority
              quality={82}
              sizes="(max-width: 900px) 100vw, 54vw"
              className={styles.panelPhoto}
              style={
                {
                  "--pos-d": (session.specialist ?? product)!.desktopPosition,
                  "--pos-m": (session.specialist ?? product)!.mobilePosition,
                } as CSSProperties
              }
            />
            <div className={styles.campaignShade} aria-hidden />
            <div className={styles.campaignCopy}>
              <p className={styles.kicker}>
                {(session.specialist ?? product)!.kicker}
              </p>
              {session.category ? (
                <p className={styles.campaignTitle}>
                  {(session.specialist ?? product)!.headline}
                </p>
              ) : (
                <h1 className={styles.campaignTitle}>
                  {(session.specialist ?? product)!.headline}
                </h1>
              )}
              <p className={styles.campaignLede}>
                {(session.specialist ?? product)!.lede}
              </p>
            </div>
          </div>
          <div className={styles.sheet}>
            <button
              type="button"
              className={styles.back}
              onClick={() => {
                setEntered(false);
                session.showChooser();
              }}
            >
              All lines
            </button>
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
              productId={session.category}
            />
          </div>
        </div>
      )}
      <span className="sr-only" aria-live="polite">
        {entered && product ? `${product.label} quote` : ""}
      </span>
    </div>
  );
}
