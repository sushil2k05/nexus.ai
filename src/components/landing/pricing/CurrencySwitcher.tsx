import { memo } from "react";
import { CURRENCIES, type Currency } from "../constants/pricing";
import { pricingStore, useCurrency } from "./pricingStore";

const ORDER: Currency[] = ["USD", "EUR", "INR"];

export const CurrencySwitcher = memo(function CurrencySwitcher() {
  const current = useCurrency();
  return (
    <div
      role="radiogroup"
      aria-label="Currency"
      className="inline-flex rounded-full border border-white/10 bg-white/[0.03] p-1"
    >
      {ORDER.map((c) => {
        const active = current === c;
        return (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => pricingStore.setCurrency(c)}
            className={`relative inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium tracking-tight transition-colors ${
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active && (
              <span
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full bg-[linear-gradient(135deg,#6366f1,#a855f7)] opacity-90 shadow-[0_8px_24px_-8px_rgba(124,124,255,0.7)]"
              />
            )}
            <span className="tabular-nums">{CURRENCIES[c].symbol}</span>
            <span>{c}</span>
          </button>
        );
      })}
    </div>
  );
});
