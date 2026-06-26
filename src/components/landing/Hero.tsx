import { Button } from "./primitives/Button";
import { ControlCenter } from "./ControlCenter";
import { Terminal } from "./Terminal";

export function Hero() {
  return (
    <section id="top" className="relative mx-auto w-full max-w-7xl px-6 pt-32 sm:pt-36 lg:pt-40">
      <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="reveal">
          <a
            href="#changelog"
            className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[12px] text-muted-foreground transition-colors hover:text-foreground"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[linear-gradient(135deg,#6366f1,#a855f7)] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-white">
              New
            </span>
            Nexus 4 · Multimodal agents and stream-first runtime
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-0.5">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </a>

          <h1 className="mt-6 text-balance text-[40px] font-semibold leading-[1.02] tracking-[-0.02em] text-gradient sm:text-[56px] lg:text-[64px]">
            The operating system for{" "}
            <span className="text-brand">enterprise AI automation</span>.
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-[17px]">
            Nexus turns scattered models, APIs, and data into composable workflows that
            run in production — observable, governed, and built for scale.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" variant="primary" asLink href="#cta">
              Start building free
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Button>
            <Button size="lg" variant="secondary" asLink href="#playground">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M8 5v14l11-7L8 5Z" />
              </svg>
              Watch the demo
            </Button>
          </div>

          <dl className="mt-10 grid max-w-md grid-cols-3 gap-6">
            {[
              { k: "99.99%", v: "uptime SLA" },
              { k: "<150ms", v: "p95 latency" },
              { k: "SOC 2", v: "Type II certified" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">{s.k}</dt>
                <dd className="text-xs text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="reveal relative" style={{ animationDelay: "120ms" }}>
          <div className="absolute -inset-6 -z-10 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(124,124,255,0.25),transparent_70%)] blur-2xl" />
          <ControlCenter />
          <div className="mt-4">
            <Terminal />
          </div>
        </div>
      </div>

      <TrustedBy />
    </section>
  );
}

function TrustedBy() {
  const logos = ["Linear", "Vercel", "Stripe", "Ramp", "Notion", "Datadog", "Snowflake"];
  return (
    <div className="reveal mt-20 sm:mt-24">
      <p className="text-center text-[11px] uppercase tracking-[0.25em] text-muted-foreground">
        Trusted by teams shipping AI in production
      </p>
      <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
        <ul className="flex items-center gap-12 whitespace-nowrap">
          {[...logos, ...logos].map((l, i) => (
            <li
              key={i}
              className="text-xl font-semibold tracking-tight text-foreground/40 transition-colors hover:text-foreground/80"
              style={{ fontVariationSettings: '"wght" 600' }}
            >
              {l}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
