"use client";

import {
  Compass,
  Handshake,
  HardHat,
  Headset,
  MapPin,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import { HOMEPAGE_AUTHORITY } from "@/data/homepage-authority";

const CARDS: { title: string; body: string; icon: LucideIcon }[] = [
  {
    title: "Independent advice",
    icon: Compass,
    body: "Technology can make insurance easier — but coverage decisions still deserve a licensed broker who will explain the differences. Advice first. Markets second. Coverage that fits how you live and work.",
  },
  {
    title: "40+ insurers",
    icon: Handshake,
    body: "Access to multiple insurance markets and coverage options — so recommendations can be compared, not just quoted. Access to leading Canadian insurers across personal and commercial lines.",
  },
  {
    title: "Commercial expertise",
    icon: HardHat,
    body: "Personal, commercial, and specialty insurance expertise for households and businesses across Windsor-Essex.",
  },
  {
    title: "Real broker support",
    icon: Headset,
    body: "Licensed brokers available to explain coverage and help clients navigate insurance decisions.",
  },
  {
    title: "Claims support",
    icon: ShieldCheck,
    body: "Premium Insurance Brokers helps you understand what to do first, connect with your insurer's claims team, and navigate the process with a licensed broker at your side.",
  },
  {
    title: "Local accountability",
    icon: MapPin,
    body: `A Windsor-Essex brokerage with real people clients can call and visit. Premium combines Windsor-Essex relationships with the broader capabilities of ${HOMEPAGE_AUTHORITY.oracle.name}.`,
  },
];

function GlowCard({
  title,
  body,
  icon: Icon,
  delayMs,
}: {
  title: string;
  body: string;
  icon: LucideIcon;
  delayMs: number;
}) {
  return (
    <RevealOnScroll delayMs={delayMs}>
      <article
        className="wow-card wow-glow h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6"
        onPointerMove={(event) => {
          if (window.matchMedia("(hover: none), (prefers-reduced-motion: reduce)").matches) {
            return;
          }
          const rect = event.currentTarget.getBoundingClientRect();
          event.currentTarget.style.setProperty(
            "--glow-x",
            `${event.clientX - rect.left}px`,
          );
          event.currentTarget.style.setProperty(
            "--glow-y",
            `${event.clientY - rect.top}px`,
          );
        }}
      >
        <Icon className="h-6 w-6 text-gold" strokeWidth={1.75} aria-hidden />
        <h3 className="mt-4 text-[1.15rem] font-medium tracking-[-0.02em] text-white">
          {title}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-white/75">{body}</p>
      </article>
    </RevealOnScroll>
  );
}

export default function PilotWhyPremium() {
  return (
    <section
      className="wow-charcoal border-t border-white/10 py-14 sm:py-[4.5rem] lg:py-[5.25rem]"
      aria-labelledby="pilot-why-premium-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 xl:max-w-7xl">
        <RevealOnScroll>
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
            Why Premium
          </p>
          <h2
            id="pilot-why-premium-heading"
            className="mt-3 max-w-3xl text-[2.15rem] font-medium tracking-[-0.035em] text-white sm:text-[2.65rem] lg:text-[3.05rem]"
          >
            A brokerage built around better advice.
          </h2>
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/70 sm:text-[17px]">
            Built here. Connected beyond here. A Division of{" "}
            {HOMEPAGE_AUTHORITY.oracle.name}.
          </p>
        </RevealOnScroll>
        <ul className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map((card, index) => (
            <li key={card.title}>
              <GlowCard {...card} delayMs={index * 70} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
