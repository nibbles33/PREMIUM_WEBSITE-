"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import QuoteFlowEngine from "@/components/quote/QuoteFlowEngine";
import { SpecialistPanel, useQuoteSession } from "@/components/quote/showcase/QuoteShowcaseParts";
import {
  CONCEPT_PRODUCTS,
  INSURED_FAST_LANE,
  OPENING_IMAGES,
  fastLaneCopy,
  getConceptProduct,
  resolveQuoteStage,
  type FastLaneCategoryId,
} from "@/lib/quote/concept-d";
import {
  QUOTE_PHONE_DISPLAY,
  QUOTE_PHONE_HREF,
  SHOWCASE_TRUST,
  SPECIALIST_LINKS,
  type QuoteSessionSeed,
} from "@/lib/quote/showcase";
import type { FastLaneMode } from "@/lib/quote/fastLane";
import type { QuoteCategory } from "@/lib/quote/types";
import FastLane from "./FastLane";
import styles from "./concept-d.module.css";

type Stage = "opening" | "showroom" | "guided" | "fastlane" | "specialist";

function scrollQuoteToTop() {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, left: 0, behavior: reduce ? "auto" : "smooth" });
  document.querySelectorAll<HTMLElement>("[data-scroll-panel]").forEach((panel) => {
    panel.scrollTo({ top: 0, behavior: "auto" });
  });
}

function armScriptFocusEscape() {
  const host = window as Window & { __pibScriptFocus?: boolean };
  if (host.__pibScriptFocus) return;
  host.__pibScriptFocus = true;
  window.addEventListener(
    "keydown",
    (event) => {
      if (event.key !== "Tab") return;
      document.querySelectorAll<HTMLElement>("[data-script-focus]").forEach((el) => {
        delete el.dataset.scriptFocus;
      });
    },
    true,
  );
}

function focusHeadingQuietly(heading: HTMLElement) {
  armScriptFocusEscape();
  heading.dataset.scriptFocus = "true";
  heading.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
}

function presetFor(category: QuoteCategory | null): FastLaneCategoryId {
  if (!category) return "unsure";
  return category;
}

export default function ConceptDQuote({
  seed,
  view,
  fastLaneMode,
  uploadsEnabled,
}: {
  seed: QuoteSessionSeed;
  view: string | null;
  fastLaneMode: FastLaneMode;
  uploadsEnabled: boolean;
}) {
  const session = useQuoteSession(seed);
  const stageRef = useRef<HTMLDivElement>(null);
  const [stage, setStage] = useState<Stage>(() =>
    resolveQuoteStage(view, Boolean(seed.category), Boolean(seed.specialist)),
  );
  const [fastFrom, setFastFrom] = useState<"opening" | "guided">(
    view === "renewal" || !seed.category ? "opening" : "guided",
  );
  const [fastPreset, setFastPreset] = useState<FastLaneCategoryId>(
    presetFor(seed.category),
  );
  const [insured, setInsured] = useState<string | null>(null);
  const [inviteDismissed, setInviteDismissed] = useState(false);
  const [quoteComplete, setQuoteComplete] = useState(false);

  useEffect(() => {
    scrollQuoteToTop();
    const focusHeading = () => {
      const heading = stageRef.current?.querySelector("h1");
      if (heading instanceof HTMLElement) focusHeadingQuietly(heading);
    };
    focusHeading();
    const retry = window.setTimeout(focusHeading, 400);
    return () => window.clearTimeout(retry);
  }, [stage]);

  function goGuided(category: QuoteCategory) {
    setInviteDismissed(false);
    setQuoteComplete(false);
    setInsured(null);
    scrollQuoteToTop();
    session.choose(category);
    const url = new URL(window.location.href);
    url.searchParams.delete("view");
    window.history.replaceState({}, "", url.toString());
    setStage("guided");
  }

  useEffect(() => {
    if (stage !== "guided" || !session.category) return;
    const key = `quote-flow-${session.category}`;
    const read = () => {
      try {
        const raw = sessionStorage.getItem(key);
        const answers = raw
          ? (JSON.parse(raw) as { currentlyInsured?: string })
          : {};
        setInsured(
          typeof answers.currentlyInsured === "string"
            ? answers.currentlyInsured
            : null,
        );
      } catch {
        setInsured(null);
      }
    };
    read();
    const timer = window.setInterval(read, 400);
    return () => window.clearInterval(timer);
  }, [stage, session.category]);

  useEffect(() => {
    if (stage !== "guided") return;
    const root = document.querySelector("[data-concept='fast-lane']");
    if (!root) return;
    const check = () =>
      setQuoteComplete(Boolean(root.querySelector("[data-quote-complete]")));
    const observer = new MutationObserver(check);
    observer.observe(root, { childList: true, subtree: true });
    check();
    return () => observer.disconnect();
  }, [stage, session.category]);

  function goOpening() {
    scrollQuoteToTop();
    session.showChooser();
    const url = new URL(window.location.href);
    url.searchParams.delete("view");
    window.history.replaceState({}, "", url.toString());
    setStage("opening");
  }

  function goShowroom() {
    scrollQuoteToTop();
    session.showChooser();
    const url = new URL(window.location.href);
    url.searchParams.set("view", "showroom");
    window.history.replaceState({}, "", url.toString());
    setStage("showroom");
  }

  function goFastLane(from: "opening" | "guided") {
    scrollQuoteToTop();
    setFastFrom(from);
    setFastPreset(from === "guided" ? presetFor(session.category) : "unsure");
    const url = new URL(window.location.href);
    url.searchParams.set("view", "renewal");
    if (from === "opening") url.searchParams.delete("type");
    window.history.replaceState({}, "", url.toString());
    setStage("fastlane");
  }

  function backFromFastLane() {
    scrollQuoteToTop();
    const url = new URL(window.location.href);
    url.searchParams.delete("view");
    window.history.replaceState({}, "", url.toString());
    if (fastFrom === "guided" && session.category) {
      setStage("guided");
      return;
    }
    session.showChooser();
    setStage("opening");
  }

  const product = session.category ? getConceptProduct(session.category) : null;
  const showInvite =
    stage === "guided" &&
    !quoteComplete &&
    !inviteDismissed &&
    insured !== null &&
    INSURED_FAST_LANE.has(insured);
  const showQuietLink =
    stage === "guided" && !quoteComplete && !showInvite && insured !== "new";

  return (
    <div className={styles.stage} data-concept="fast-lane" ref={stageRef}>
      {stage === "opening" ? (
        <section className={styles.opening} aria-label="Choose how to start">
          <div className={styles.diptych}>
            <article className={styles.panel}>
              <div
                className={styles.photo}
                style={
                  {
                    "--pos-d": OPENING_IMAGES.renewal.desktopPosition,
                    "--pos-m": OPENING_IMAGES.renewal.mobilePosition,
                  } as CSSProperties
                }
              >
                <Image
                  src={OPENING_IMAGES.renewal.src}
                  alt={OPENING_IMAGES.renewal.alt}
                  fill
                  priority
                  sizes="(max-width: 799px) 100vw, 50vw"
                />
              </div>
              <div className={styles.scrim} />
              <div className={styles.copy}>
                <p className={styles.kicker}>01 — Renewal Fast Lane</p>
                <h1 tabIndex={-1} className={styles.display}>
                  Already insured?
                </h1>
                <p className={styles.lede}>
                  Send us your current policy, or just ask for a callback. A
                  licensed broker takes it from there.
                </p>
                <button
                  type="button"
                  className={`${styles.cta} ${styles.ctaGold}`}
                  onClick={() => goFastLane("opening")}
                >
                  Review my existing insurance →
                </button>
                <p className={styles.note}>About a minute · Documents optional</p>
              </div>
            </article>
            <div className={styles.seam} aria-hidden="true">
              <span className={styles.or}>or</span>
            </div>
            <article className={styles.panel}>
              <div
                className={styles.photo}
                style={
                  {
                    "--pos-d": OPENING_IMAGES.fresh.desktopPosition,
                    "--pos-m": OPENING_IMAGES.fresh.mobilePosition,
                  } as CSSProperties
                }
              >
                <Image
                  src={OPENING_IMAGES.fresh.src}
                  alt={OPENING_IMAGES.fresh.alt}
                  fill
                  priority
                  sizes="(max-width: 799px) 100vw, 50vw"
                />
              </div>
              <div className={styles.scrim} />
              <div className={styles.copy}>
                <p className={styles.kicker}>02 — Guided quote</p>
                <p className={styles.display}>Or starting fresh?</p>
                <p className={styles.lede}>
                  New car, new home, new business. Answer a few simple questions
                  and our brokers find the options.
                </p>
                <button
                  type="button"
                  className={`${styles.cta} ${styles.ctaLight}`}
                  onClick={goShowroom}
                >
                  Start my quote →
                </button>
                <p className={styles.note}>
                  Auto · Home · Business · Commercial Auto · Farm
                </p>
              </div>
            </article>
          </div>
          <p className={styles.trust}>
            RIBO-licensed independent brokerage · A division of Oracle RMS ·
            Serving Windsor-Essex · 2,700+ clients ·{" "}
            <a href={QUOTE_PHONE_HREF} style={{ color: "inherit" }}>
              {QUOTE_PHONE_DISPLAY}
            </a>
          </p>
        </section>
      ) : null}

      {stage === "showroom" ? (
        <section className={styles.showroom}>
          <div className={styles.showHead}>
            <div>
              <button type="button" className={styles.back} onClick={goOpening}>
                ← Back
              </button>
              <p className={styles.showKicker}>02 — Start my quote</p>
              <h1 tabIndex={-1} className={styles.showTitle}>
                What are we protecting?
              </h1>
            </div>
            <p className={styles.specialists}>
              Life insurance, group benefits or travel?
              <br />
              {SPECIALIST_LINKS.map((link, index) => (
                <span key={link.href}>
                  {index > 0 ? " · " : null}
                  <Link href={link.href}>{link.label}</Link>
                </span>
              ))}{" "}
              — with a specialist
            </p>
          </div>
          <div className={styles.gallery}>
            {CONCEPT_PRODUCTS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.panelBtn} ${item.id === "auto" ? styles.feature : ""}`}
                style={
                  {
                    "--pos-d": item.desktopPosition,
                    "--pos-m": item.mobilePosition,
                  } as CSSProperties
                }
                onClick={() => goGuided(item.id)}
              >
                <Image
                  src={item.image}
                  alt=""
                  fill
                  priority={item.id === "auto"}
                  sizes={
                    item.id === "auto"
                      ? "(max-width: 799px) 100vw, 42vw"
                      : "(max-width: 799px) 100vw, 28vw"
                  }
                />
                <span className={styles.panelScrim} />
                <span className={styles.panelCopy}>
                  <span className={styles.index}>{item.index}</span>
                  <span className={styles.panelName}>{item.name}</span>
                  <span className={styles.panelLife}>{item.life}</span>
                  <span className={styles.panelDetail}>{item.detail}</span>
                  <span className={styles.arrow} aria-hidden>
                    →
                  </span>
                </span>
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {stage === "guided" && product && session.category ? (
        <section className={styles.split}>
          <div
            className={styles.visual}
            style={
              {
                "--pos-d": product.desktopPosition,
                "--pos-m": product.mobilePosition,
              } as CSSProperties
            }
          >
            <Image
              src={product.image}
              alt={product.alt}
              fill
              priority
              sizes="(max-width: 799px) 100vw, 50vw"
            />
            <div className={styles.scrim} />
            <button type="button" className={styles.back} onClick={goShowroom}>
              ← All lines
            </button>
            <div className={styles.visualCopy}>
              <p className={styles.kicker}>{product.kicker}</p>
              <p className={styles.display}>
                {quoteComplete ? "We've received your request." : product.headline}
              </p>
              <p className={styles.lede}>
                {quoteComplete ? SHOWCASE_TRUST.afterSubmit : product.lede}
              </p>
            </div>
          </div>
          <div className={styles.sheet} data-scroll-panel>
            <div className={styles.switcher} aria-label="Insurance lines">
              {CONCEPT_PRODUCTS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={styles.pill}
                  aria-pressed={item.id === session.category}
                  onClick={() => goGuided(item.id)}
                >
                  {item.index}{" "}
                  {item.name === "Home & Property" ? "Home" : item.name}
                </button>
              ))}
            </div>
            <div className={styles.embed}>
              <QuoteFlowEngine
                category={session.category}
                urlParams={session.urlParams}
              />
            </div>
            {showInvite ? (
              <aside className={styles.invite} aria-label="Renewal Fast Lane">
                <p>
                  <strong>
                    Already have a policy? You may be able to skip the remaining
                    questions.
                  </strong>
                </p>
                <div className={styles.inviteRow}>
                  <button
                    type="button"
                    className={`${styles.cta} ${styles.ctaGold}`}
                    onClick={() => goFastLane("guided")}
                  >
                    Review my existing policy
                  </button>
                  <button
                    type="button"
                    className={`${styles.cta} ${styles.ctaLight}`}
                    onClick={() => setInviteDismissed(true)}
                  >
                    Continue answering questions
                  </button>
                </div>
                <p className={styles.inviteNote}>{fastLaneCopy(fastLaneMode).inviteNote}</p>
              </aside>
            ) : null}
            {showQuietLink ? (
              <button
                type="button"
                className={styles.quiet}
                onClick={() => goFastLane("guided")}
              >
                Already insured? Review an existing policy in the Fast Lane
              </button>
            ) : null}
          </div>
        </section>
      ) : null}

      {stage === "fastlane" ? (
        <FastLane
          key={`${fastFrom}-${fastPreset}`}
          preset={fastPreset}
          mode={fastLaneMode}
          uploadsEnabled={uploadsEnabled}
          onBack={backFromFastLane}
        />
      ) : null}

      {stage === "specialist" && session.specialist ? (
        <section className={styles.split}>
          <div
            className={styles.visual}
            style={
              {
                "--pos-d": session.specialist.desktopPosition,
                "--pos-m": session.specialist.mobilePosition,
              } as CSSProperties
            }
          >
            <Image
              src={session.specialist.image}
              alt={session.specialist.alt}
              fill
              priority
              sizes="(max-width: 799px) 100vw, 50vw"
            />
            <div className={styles.scrim} />
            <div className={styles.visualCopy}>
              <p className={styles.kicker}>{session.specialist.kicker}</p>
              <h1 tabIndex={-1} className={styles.display}>
                {session.specialist.headline}
              </h1>
              <p className={styles.lede}>{session.specialist.lede}</p>
            </div>
          </div>
          <div className={styles.sheet} data-scroll-panel>
            <SpecialistPanel
              route={session.specialist}
              onShowQuote={goShowroom}
              showLede={false}
            />
          </div>
        </section>
      ) : null}
    </div>
  );
}
