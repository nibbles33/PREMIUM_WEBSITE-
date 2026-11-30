/** Displayed step counter. Matches QuoteProgress; never above the total. */
export function quoteProgressLabel(
  current: number,
  total: number,
): { step: number; total: number } {
  const safeTotal = Math.max(total, 1);
  return { step: Math.min(current + 1, safeTotal), total: safeTotal };
}
