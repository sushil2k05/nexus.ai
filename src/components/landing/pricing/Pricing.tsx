import { memo } from "react";
import { Section } from "../primitives/Section";
import { PLANS } from "../constants/pricing";
import { PricingCard } from "./PricingCard";
import { CurrencySwitcher } from "./CurrencySwitcher";
import { BillingToggle } from "./BillingToggle";

/**
 * Pricing section — fully memoized. Currency/billing changes are propagated
 * via a tiny external store, so this component does NOT re-render when the
 * user changes either control. Only the <Price /> inside each card subscribes.
 */
export const Pricing = memo(function Pricing() {
  return (
    <Section
      id="pricing"
      eyebrow="Pricing"
      title={<>Predictable pricing.<br className="hidden sm:block" /> Built for every stage.</>}
      description="Start free. Scale to billions of operations. Yearly billing saves 20%, every plan, every currency."
    >
      <div className="reveal mb-10 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
        <BillingToggle />
        <CurrencySwitcher />
      </div>

      <div className="reveal grid gap-5 lg:grid-cols-3">
        {PLANS.map((p) => (
          <PricingCard key={p.id} plan={p} />
        ))}
      </div>

      <p className="reveal mt-8 text-center text-[12.5px] text-muted-foreground">
        All plans include unlimited seats, full observability, and 14-day free trial. No card required.
      </p>
    </Section>
  );
});
