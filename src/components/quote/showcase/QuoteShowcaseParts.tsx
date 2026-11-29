"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useState, type CSSProperties } from "react";
import QuoteFlowEngine from "@/components/quote/QuoteFlowEngine";
import {
  CHOOSER_COPY,
  QUOTE_PHONE_DISPLAY,
  QUOTE_PHONE_HREF,
  SHOWCASE_CARRIERS,
  SHOWCASE_PRODUCTS,
  SHOWCASE_TRUST,
  SPECIALIST_LINKS,
  getShowcaseProduct,
  type QuoteSessionSeed,
  type ShowcaseProduct,
  type SpecialistRoute,
} from "@/lib/quote/showcase";
import { TYPE_FROM_CATEGORY, type QuoteCategory } from "@/lib/quote/types";
import styles from "./showcase.module.css";

export function useQuoteSession(seed: QuoteSessionSeed) {
  const [picked, setPicked] = useState<QuoteCategory | null>(null);
  const [chooser, setChooser] = useState(false);
  const category = chooser ? null : (picked ?? seed.category);
  const specialist = category || chooser ? null : seed.specialist;

  const choose = useCallback((next: QuoteCategory) => {
    setChooser(false);
    setPicked(next);
    const url = new URL(window.location.href);
    url.searchParams.set("type", TYPE_FROM_CATEGORY[next]);
    url.searchParams.delete("product");
    window.history.replaceState({}, "", url.toString());
  }, []);

  const showChooser = useCallback(() => {
    setChooser(true);
    setPicked(null);
    const url = new URL(window.location.href);
    url.searchParams.delete("type");
    url.searchParams.delete("product");
    window.history.replaceState({}, "", url.toString());
  }, []);

  return {
    category,
    specialist,
    urlParams: seed.urlParams,
    choose,
    showChooser,
    userChosen: picked !== null && !chooser,
  };
}

export function PhotographicField({
  product,
  drift,
  sizes,
}: {
  product: ShowcaseProduct | SpecialistRoute;
  drift: boolean;
  sizes: string;
}) {
  const [seen, setSeen] = useState<string[]>(() => [product.image]);
  const [visible, setVisible] = useState(product.image);
  const [ready, setReady] = useState<Record<string, boolean>>({});

  if (!seen.includes(product.image)) {
    setSeen((prev) =>
      prev.includes(product.image) ? prev : [...prev, product.image],
    );
  }

  if (ready[product.image] && visible !== product.image) {
    setVisible(product.image);
  }

  return (
    <div className={styles.field}>
      {seen.map((src) => {
        const on = src === visible;
        const known =
          SHOWCASE_PRODUCTS.find((item) => item.image === src) ??
          (product.image === src ? product : null);
        const desktop =
          known && "desktopPosition" in known ? known.desktopPosition : "50% 50%";
        const mobile =
          known && "mobilePosition" in known ? known.mobilePosition : "50% 40%";
        return (
          <Image
            key={src}
            src={src}
            alt={on && known ? known.alt : ""}
            fill
            priority={src === seen[0]}
            quality={82}
            sizes={sizes}
            aria-hidden={!on}
            onLoad={() =>
              setReady((prev) => (prev[src] ? prev : { ...prev, [src]: true }))
            }
            className={`${styles.photo} ${on ? styles.photoOn : ""} ${
              on && drift ? styles.drift : ""
            }`}
            style={
              {
                "--pos-d": desktop,
                "--pos-m": mobile,
              } as CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

export function QuoteWizard({
  category,
  urlParams,
}: {
  category: QuoteCategory;
  urlParams: QuoteSessionSeed["urlParams"];
}) {
  return (
    <div className={`${styles.wizard} ${styles.embed}`}>
      <QuoteFlowEngine
        key={category}
        category={category}
        urlParams={urlParams}
      />
    </div>
  );
}

function CarrierRow({ tone }: { tone: "onLight" | "onDark" }) {
  return (
    <div>
      <p className={styles.kicker} style={{ marginBottom: "0.55rem" }}>
        <span className={tone === "onDark" ? styles.gold : undefined}>
          Markets we work with
        </span>
      </p>
      <ul className={styles.logos}>
        {SHOWCASE_CARRIERS.map((carrier) => (
          <li key={carrier.name} className={styles.logo}>
            <Image src={carrier.src} alt={carrier.alt} width={148} height={52} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function SpecialistLine() {
  return (
    <>
      <p>
        Life, group benefits, and travel are arranged with a specialist — not
        through this quote.
      </p>
      <ul className={styles.inquiries}>
        {SPECIALIST_LINKS.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>
              {link.label}
              <span className="sr-only"> — {link.note}</span>
            </Link>
          </li>
        ))}
      </ul>
      <p>
        Your details are used only to prepare this quote.{" "}
        <Link href={SHOWCASE_TRUST.privacyHref}>Privacy Policy</Link>
      </p>
    </>
  );
}

export function QuoteAssurance({
  tone,
  productId,
  variant = "stack",
}: {
  tone: "onLight" | "onDark";
  productId: QuoteCategory | null;
  variant?: "stack" | "band";
}) {
  const authority =
    productId === "home"
      ? SHOWCASE_TRUST.homeAuthority
      : SHOWCASE_TRUST.authority;
  const toneClass = `${styles.assurance} ${styles[tone]}`;

  if (variant === "band") {
    return (
      <aside className={`${toneClass} ${styles.band}`} aria-label="About this quote">
        <div className={styles.bandCopy}>
          <p>
            <strong>{SHOWCASE_TRUST.afterSubmit}</strong>
          </p>
          <p>
            <a href={QUOTE_PHONE_HREF}>Call {QUOTE_PHONE_DISPLAY}</a>
            {" · "}
            {SHOWCASE_TRUST.affiliation}
          </p>
          <p>{authority}</p>
          <SpecialistLine />
        </div>
        <CarrierRow tone={tone} />
      </aside>
    );
  }

  return (
    <aside className={toneClass} aria-label="About this quote">
      <p>
        <strong>{SHOWCASE_TRUST.afterSubmit}</strong>
      </p>
      <p>
        <a href={QUOTE_PHONE_HREF}>Call {QUOTE_PHONE_DISPLAY}</a>
        {" · "}
        {SHOWCASE_TRUST.affiliation}
      </p>
      <p>{authority}</p>
      <CarrierRow tone={tone} />
      <SpecialistLine />
    </aside>
  );
}

export function SpecialistPanel({
  route,
  onShowQuote,
  showLede = true,
}: {
  route: SpecialistRoute;
  onShowQuote: () => void;
  showLede?: boolean;
}) {
  return (
    <div className={styles.assurance}>
      {showLede ? (
        <p style={{ fontSize: "1.05rem", lineHeight: 1.5 }}>{route.lede}</p>
      ) : null}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
        <Link
          href={route.primaryHref}
          className="btn-primary inline-flex h-11 items-center justify-center rounded-md bg-gold px-5 text-sm font-medium text-charcoal"
        >
          {route.primaryLabel}
        </Link>
        <Link
          href={route.secondaryHref}
          className="inline-flex h-11 items-center justify-center rounded-md border border-current px-5 text-sm font-medium"
        >
          {route.secondaryLabel}
        </Link>
      </div>
      <button
        type="button"
        onClick={onShowQuote}
        className="inline-flex h-11 items-center text-sm font-medium underline-offset-4 hover:underline"
      >
        Quote home, auto, business, fleet, or farm instead
      </button>
    </div>
  );
}

export { CHOOSER_COPY, getShowcaseProduct, SHOWCASE_PRODUCTS };
