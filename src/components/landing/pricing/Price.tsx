import { memo, useEffect, useRef, useState } from "react";
import { CURRENCIES, PRICING, type PlanId } from "../constants/pricing";
import { useBilling, useCurrency } from "./pricingStore";

interface Props {
  plan: PlanId;
}

/**
 * Self-subscribing price block. Re-renders only when currency or billing
 * changes — never when its parent re-renders for unrelated reasons.
 */
export const Price = memo(function Price({ plan }: Props) {
  const currency = useCurrency();
  const billing = useBilling();
  const raw = PRICING[plan][currency][billing];

  // Animate number on change
  const [display, setDisplay] = useState(raw);
  const fromRef = useRef(raw);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDisplay(raw);
      fromRef.current = raw;
      return;
    }
    const from = display;
    const to = raw;
    const start = performance.now();
    const dur = 360;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(from + (to - from) * eased);
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [raw]);

  const meta = CURRENCIES[currency];
  const formatted = new Intl.NumberFormat(meta.locale, {
    maximumFractionDigits: 0,
  }).format(Math.round(display));

  const perUnit = billing === "yearly" ? "/ year" : "/ month";

  return (
    <div className="flex items-baseline gap-1.5" aria-live="polite">
      <span
        key={currency}
        className="animate-fade-in text-2xl font-medium text-muted-foreground"
        aria-hidden
      >
        {meta.symbol}
      </span>
      <span
        key={`${plan}-${billing}-${currency}`}
        className="text-5xl font-semibold tracking-tight text-foreground tabular-nums"
      >
        {formatted}
      </span>
      <span className="ml-1 text-[12.5px] text-muted-foreground">{perUnit}</span>
    </div>
  );
});
