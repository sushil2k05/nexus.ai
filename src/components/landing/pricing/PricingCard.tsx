import { memo } from "react";
import { Button } from "../primitives/Button";
import type { PlanMeta } from "../constants/pricing";
import { Price } from "./Price";

interface Props {
  plan: PlanMeta;
}

export const PricingCard = memo(function PricingCard({ plan }: Props) {
  const highlight = plan.highlight;
  return (
    <article
      className={`relative flex flex-col rounded-2xl border p-6 transition-colors sm:p-7 ${
        highlight
          ? "border-white/15 bg-white/[0.05] shadow-[0_30px_80px_-30px_rgba(124,124,255,0.55)]"
          : "border-white/[0.07] bg-white/[0.02]"
      }`}
    >
      {highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[linear-gradient(135deg,#6366f1,#a855f7)] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-[0_8px_24px_-6px_rgba(124,124,255,0.7)]">
          Most popular
        </span>
      )}

      <header>
        <h3 className="text-base font-medium text-foreground">{plan.name}</h3>
        <p className="mt-1 min-h-[40px] text-[13px] leading-relaxed text-muted-foreground">{plan.tagline}</p>
      </header>

      <div className="mt-5">
        <Price plan={plan.id} />
      </div>

      <Button
        variant={highlight ? "primary" : "secondary"}
        size="md"
        className="mt-6"
        asLink
        href="#cta"
      >
        {plan.cta}
      </Button>

      <ul className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5 text-[13.5px]">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-2.5 text-muted-foreground">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="mt-0.5 shrink-0 text-[--success]"
              aria-hidden
            >
              <path d="m5 12 5 5L20 7" />
            </svg>
            <span className="text-foreground/90">{f}</span>
          </li>
        ))}
      </ul>
    </article>
  );
});
