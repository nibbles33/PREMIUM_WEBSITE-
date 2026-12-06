"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type RevealOnScrollProps = {
  children: ReactNode;
  className?: string;
  /**
   * When true, content is visible immediately (no opacity-0 phase).
   * Use for above-the-fold hero headings/photos so LCP is measurable.
   */
  eager?: boolean;
  /** Stagger once the element has entered, in milliseconds. */
  delayMs?: number;
};

export default function RevealOnScroll({
  children,
  className = "",
  eager = false,
  delayMs = 0,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();
  const [visible, setVisible] = useState(eager || reduceMotion);

  useEffect(() => {
    // Eager / reduced-motion start visible via useState — no effect setState.
    if (eager || reduceMotion) return;

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager, reduceMotion]);

  return (
    <div
      ref={ref}
      className={`reveal-on-scroll ${visible ? "is-revealed" : ""} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
