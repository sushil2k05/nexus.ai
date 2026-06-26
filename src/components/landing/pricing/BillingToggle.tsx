import { memo } from "react";
import { pricingStore, useBilling } from "./pricingStore";
import type { Billing } from "../constants/pricing";

const OPTS: { id: Billing; label: string }[] = [
  { id: "monthly", label: "Monthly" },
  { id: "yearly", label: "Yearly" },
];

export const BillingToggle = memo(function BillingToggle() {
  const current = useBilling();
  return (
    <div
      role="radiogroup"
      aria-label="Billing period"
      className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] p-1"
    >
      {OPTS.map((o) => {
        const active = current === o.id;
        return (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => pricingStore.setBilling(o.id)}
            className={`relative inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors ${
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {active && (
              <span
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full bg-white/[0.08]"
              />
            )}
            {o.label}
            {o.id === "yearly" && (
              <span className="rounded-full bg-[--success]/15 px-1.5 py-0.5 text-[10px] font-semibold text-[--success]">
                −20%
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
});
