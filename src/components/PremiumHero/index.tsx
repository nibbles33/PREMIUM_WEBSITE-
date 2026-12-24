"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { scenes } from "./scenes";
import s from "./hero.module.css";

type Scene = (typeof scenes)[number];
type Spot = Scene["spots"][number];
type Panel = "explore" | "checklist" | Spot;
const key = "premium:hero-checklist:v3";
const topics = scenes.flatMap((scene) => scene.spots);
const stored = () => {
  try {
    const ids: unknown = JSON.parse(sessionStorage.getItem(key) ?? "[]");
    return Array.isArray(ids)
      ? topics.filter((t) => ids.includes(t.id)).map((t) => t.id)
      : [];
  } catch {
    return [];
  }
};
function download(items: Spot[]) {
  const body = [
    "Premium Insurance Brokers — Questions for my broker",
    "226-782-6000",
    "",
    ...items.map(
      (t) => t.id.split("-")[0] + " · " + t.title + "\n" + t.question + "\n",
    ),
  ].join("\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([body], { type: "text/plain;charset=utf-8" }),
  );
  a.download = "Premium-broker-checklist.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
export default function PremiumHero({
  initialScene = "Business",
  availableScenes = scenes,
}: {
  initialScene?: string;
  availableScenes?: Scene[];
}) {
  const choices = availableScenes.length ? availableScenes : scenes;
  const [active, setActive] = useState(initialScene);
  const scene = choices.find((t) => t.name === active) ?? choices[0];
  const [saved, setSaved] = useState<string[]>([]);
  const [panel, setPanel] = useState<Panel>("explore");
  const dialog = useRef<HTMLDialogElement>(null);
  const items = topics.filter((t) => saved.includes(t.id));
  useEffect(() => {
    const timer = setTimeout(() => setSaved(stored()), 0);
    return () => clearTimeout(timer);
  }, []);
  function toggle(t: Spot) {
    const next = saved.includes(t.id)
      ? saved.filter((i) => i !== t.id)
      : [...saved, t.id];
    setSaved(next);
    try {
      sessionStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* In-memory mode when browser storage is disabled */
    }
  }
  function show(p: Panel) {
    setPanel(p);
    const d = dialog.current;
    if (!d) return;
    if (!d.open) d.showModal();
    d.scrollTop = 0;
    d.querySelector("button")?.focus();
  }
  const save = (t: Spot) => (
    <button type="button" className={s.link} onClick={() => toggle(t)}>
      {saved.includes(t.id) ? "Remove from checklist" : "Add to checklist"}
    </button>
  );
  return (
    <section className={s.hero} aria-label="Interactive coverage overview">
      <div className={s.view}>
        <div className={s.land}>
          <Image
            key={scene.image}
            className={s.photo}
            src={scene.image}
            alt={scene.alt}
            width={1774}
            height={887}
            unoptimized
            loading="eager"
            fetchPriority="high"
          />
          {scene.spots.map((t) => (
            <button
              type="button"
              key={t.id}
              className={s.pin}
              style={{ left: t.x + "%", top: t.y + "%" }}
              aria-label={t.title}
              aria-haspopup="dialog"
              onClick={() => show(t)}
            >
              +<span>{t.title}</span>
            </button>
          ))}
        </div>
      </div>
      <div className={s.copy}>
        <div className={s.label}>
          Windsor-Essex &nbsp; / &nbsp; Serving Ontario
        </div>
        <div aria-live="polite">
          <h1>
            Protect what
            <br />
            <em>{scene.phrase}</em>
          </h1>
          <p>{scene.intro}</p>
        </div>
        <div className={s.actions}>
          <button
            type="button"
            className={s.gold}
            onClick={() => show("explore")}
          >
            Explore Coverage
          </button>
          <a className={s.glass} href="/contact/?intent=broker">
            Talk to a Broker
          </a>
        </div>
      </div>
      <div className={s.lower}>
        <div className={s.tabs} role="group" aria-label="Select coverage scene">
          {choices.map((c) => (
            <button
              type="button"
              key={c.name}
              aria-pressed={c.name === scene.name}
              onClick={() => setActive(c.name)}
            >
              {c.name}
            </button>
          ))}
        </div>
        <div className={s.hint}>
          <span aria-hidden="true">+</span> Select a point to explore
        </div>
        <button
          type="button"
          className={s.notes}
          onClick={() => show("checklist")}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="4" y="4" width="16" height="18" rx="3" />
            <path d="M8 4V2h8v2H8ZM8 10h8M8 15h6" />
          </svg>
          My checklist <b>{items.length}</b>
        </button>
      </div>
      <dialog
        ref={dialog}
        className={s.drawer}
        aria-label={
          panel === "explore"
            ? scene.name + " coverage"
            : panel === "checklist"
              ? "My checklist"
              : panel.title
        }
        onClick={(e) => {
          if (
            e.target === e.currentTarget &&
            e.clientX < e.currentTarget.getBoundingClientRect().left
          )
            e.currentTarget.close();
        }}
      >
        <button
          type="button"
          className={s.close}
          aria-label="Close"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        {panel === "explore" ? (
          <>
            <h2>{scene.name} coverage</h2>
            <p>Choose a topic to prepare questions for your broker.</p>
            {scene.spots.map((t) => (
              <button
                key={t.id}
                type="button"
                className={s.row}
                onClick={() => show(t)}
              >
                {t.title}
              </button>
            ))}
            <a className={s.gold} href={scene.href}>
              Get a quote
            </a>
          </>
        ) : panel === "checklist" ? (
          <>
            <h2>My checklist</h2>
            <p>
              Saved in this tab only. Questions are not sent with a quote
              request.
            </p>
            {items.length === 0 ? (
              <p>Select a point in the scene to add a question.</p>
            ) : (
              <>
                {items.map((t) => (
                  <article key={t.id}>
                    <strong>
                      {t.id.split("-")[0]} · {t.title}
                    </strong>
                    <p>{t.question}</p>
                    {save(t)}
                  </article>
                ))}
                <button
                  type="button"
                  className={s.gold}
                  onClick={() => download(items)}
                >
                  Download checklist
                </button>
              </>
            )}
            <button
              type="button"
              className={s.row}
              onClick={() => show("explore")}
            >
              Explore {scene.name.toLowerCase()}
            </button>
            <a className={s.row} href="/contact/?intent=broker">
              Talk to a broker
            </a>
          </>
        ) : (
          <>
            <h2>{panel.title}</h2>
            <p>{panel.question}</p>
            {save(panel)}
            <button
              type="button"
              className={s.row}
              onClick={() => show("checklist")}
            >
              View my checklist ({items.length})
            </button>
            <button
              type="button"
              className={s.row}
              onClick={() => show("explore")}
            >
              All {scene.name.toLowerCase()} topics
            </button>
            <a className={s.gold} href={panel.href}>
              Start a quote
            </a>
          </>
        )}
      </dialog>
    </section>
  );
}
