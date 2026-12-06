"use client";

import Link from "next/link";
import { Search } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { searchProducts, type ProductSearchEntry } from "@/lib/search/product-index";
import { BROKERAGE_PHONE_DISPLAY } from "@/lib/seo/structured-data";

const PHONE_HREF = "tel:+12267826000";
const QUOTE_HREF = "/get-a-quote/";

type ProductFinderProps = {
  mode: "desktop" | "mobile";
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export default function ProductFinder({
  mode,
  open = false,
  onOpenChange,
}: ProductFinderProps) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const results = searchProducts(query);
  const showPanel = mode === "mobile" || open;

  useEffect(() => {
    if (mode === "desktop" && open) inputRef.current?.focus();
  }, [mode, open]);

  if (mode === "desktop" && !open) return null;

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((index) => Math.min(index + 1, Math.max(results.length - 1, 0)));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((index) => Math.max(index - 1, 0));
    } else if (event.key === "Escape") {
      onOpenChange?.(false);
    } else if (event.key === "Enter" && results[activeIndex]) {
      event.preventDefault();
      window.location.assign(results[activeIndex].href);
    }
  };

  return (
    <div className={mode === "desktop" ? "absolute inset-x-0 top-full z-50 border-b border-border bg-[#FAFAF8]/95 shadow-[0_18px_40px_rgba(32,39,40,0.12)] backdrop-blur-md" : ""}>
      <div className={mode === "desktop" ? "mx-auto max-w-3xl px-4 py-4 sm:px-6" : ""}>
        <label className="sr-only" htmlFor={`${listId}-input`}>
          Search insurance pages
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-secondary" aria-hidden />
          <input
            ref={inputRef}
            id={`${listId}-input`}
            role="combobox"
            aria-expanded={query.trim().length >= 2}
            aria-controls={listId}
            aria-autocomplete="list"
            aria-activedescendant={
              results[activeIndex] ? `${listId}-option-${activeIndex}` : undefined
            }
            value={query}
            placeholder="Search coverage, a trade, or a vehicle"
            className="h-12 w-full rounded-md border border-border bg-white pl-10 pr-3 text-[15px] text-charcoal outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={onKeyDown}
          />
        </div>
        {query.trim().length >= 2 ? (
          <ul
            id={listId}
            role="listbox"
            aria-label="Matching pages"
            className="mt-2 overflow-hidden rounded-md border border-border bg-white"
          >
            {results.length > 0 ? (
              results.map((result, index) => (
                <ResultRow
                  key={result.href}
                  id={`${listId}-option-${index}`}
                  result={result}
                  active={index === activeIndex}
                />
              ))
            ) : (
              <li className="px-4 py-4 text-[14px] leading-relaxed text-secondary">
                <p className="font-medium text-charcoal">Can&apos;t find it? Talk to a broker.</p>
                <p className="mt-1">
                  <a href={PHONE_HREF} className="font-medium text-gold-dark underline-offset-4 hover:underline">
                    {BROKERAGE_PHONE_DISPLAY}
                  </a>
                  {" · "}
                  <Link href="/contact/" className="font-medium text-gold-dark underline-offset-4 hover:underline">
                    Contact
                  </Link>
                </p>
              </li>
            )}
          </ul>
        ) : (
          <p className="mt-2 text-[12px] text-secondary">
            Try a trade, a vehicle, or a coverage name.
            <span className="finder-esc"> Press Esc to close.</span>
          </p>
        )}
      </div>
    </div>
  );
}

function ResultRow({
  id,
  result,
  active,
}: {
  id: string;
  result: ProductSearchEntry;
  active: boolean;
}) {
  return (
    <li
      id={id}
      role="option"
      aria-selected={active}
      className={`flex items-center gap-3 border-t border-border/70 px-3 py-2 first:border-t-0 ${
        active ? "bg-[#FAFAF8]" : ""
      }`}
    >
      <Link href={result.href} className="min-w-0 flex-1 rounded-sm py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold">
        <span className="block truncate text-[15px] font-medium text-charcoal">{result.name}</span>
        <span className="mt-0.5 inline-flex rounded-full bg-charcoal/5 px-2 py-0.5 text-[11px] font-medium uppercase tracking-[0.08em] text-secondary">
          {result.line}
        </span>
      </Link>
      <Link
        href={QUOTE_HREF}
        className="shrink-0 text-[13px] font-medium text-gold-dark underline-offset-4 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
      >
        Get a quote
      </Link>
    </li>
  );
}
