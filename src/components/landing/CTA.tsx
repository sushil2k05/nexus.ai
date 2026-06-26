import { memo } from "react";
import { Button } from "./primitives/Button";

export const CTA = memo(function CTA() {
  return (
    <section id="cta" className="relative mx-auto w-full max-w-7xl px-6 py-24 sm:py-28">
      <div className="reveal relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] p-10 text-center sm:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 animate-aurora"
          style={{ background: "var(--gradient-aurora)" }}
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 grid-bg opacity-30" />

        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-gradient sm:text-5xl">
            Ship the AI your roadmap promised.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">
            Free for 14 days. SOC 2 from day one. Production-ready in an afternoon.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button size="lg" variant="primary" asLink href="#start">
              Start building free
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Button>
            <Button size="lg" variant="secondary" asLink href="#sales">
              Talk to sales
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
});
