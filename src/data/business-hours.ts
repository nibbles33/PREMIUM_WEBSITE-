/**
 * Office hours — owner-confirmed Dec 11, 2026 (matches Google Business Profile).
 * Single source for the footer, contact page, FAQ and LocalBusiness schema.
 */

export type OpeningHoursRow = {
  /** schema.org day names */
  days: readonly (
    | "Monday"
    | "Tuesday"
    | "Wednesday"
    | "Thursday"
    | "Friday"
    | "Saturday"
    | "Sunday"
  )[];
  opens: string; // HH:MM, 24h
  closes: string; // HH:MM, 24h
};

export const OPENING_HOURS: readonly OpeningHoursRow[] = [
  {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:00",
  },
];

/** Customer-facing summary lines. */
export const OPENING_HOURS_DISPLAY = [
  { label: "Monday to Friday", value: "9 a.m. to 5 p.m." },
  { label: "Saturday and Sunday", value: "Closed" },
] as const;

export const OPENING_HOURS_SENTENCE =
  "Our Windsor office is open Monday to Friday, 9 a.m. to 5 p.m., and closed on weekends.";

export function openingHoursSpecification() {
  return OPENING_HOURS.map((row) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [...row.days],
    opens: row.opens,
    closes: row.closes,
  }));
}
