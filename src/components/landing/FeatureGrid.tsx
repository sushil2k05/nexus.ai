import { memo, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Section } from "./primitives/Section";
import { useMediaQuery } from "./hooks/useMediaQuery";

interface Feature {
  id: string;
  title: string;
  desc: string;
  long: string;
  span: string; // tailwind classes for desktop grid span
  icon: ReactNode;
  accent: string;
}

const ICON = (d: string) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);

const FEATURES: Feature[] = [
  {
    id: "agents",
    title: "Composable agents",
    desc: "Spin up specialized agents from typed primitives — no orchestrator lock-in.",
    long: "Agents share memory, tools, and policies. Promote a prompt to a workflow in one click; promote a workflow to a service with zero rewrite.",
    span: "lg:col-span-2 lg:row-span-2",
    accent: "#a5b4fc",
    icon: ICON("M12 2a5 5 0 0 0-5 5v3H5a2 2 0 0 0-2 2v2a4 4 0 0 0 4 4h10a4 4 0 0 0 4-4v-2a2 2 0 0 0-2-2h-2V7a5 5 0 0 0-5-5Z"),
  },
  {
    id: "obs",
    title: "Built-in observability",
    desc: "Traces, replays, evals — every run, every step.",
    long: "Stream-first traces capture model calls, tool calls, branch decisions, and cost. Run evals against historical traffic before you ship.",
    span: "lg:col-span-1",
    accent: "#67e8f9",
    icon: ICON("M3 12h3l3-7 4 14 3-7h5"),
  },
  {
    id: "policy",
    title: "Policy & governance",
    desc: "Approvals, PII redaction, model allow-lists — declared once.",
    long: "Define guardrails as code. Block secrets at the egress, enforce model lists per workspace, and require human approval at any node.",
    span: "lg:col-span-1",
    accent: "#c4b5fd",
    icon: ICON("M12 2 4 5v7c0 5 4 9 8 10 4-1 8-5 8-10V5l-8-3Z"),
  },
  {
    id: "edge",
    title: "Edge runtime",
    desc: "Sub-150ms cold starts in 35 regions.",
    long: "Workflows compile to lightweight isolates, scheduled near your users. Bring your own VPC peering for fully private execution.",
    span: "lg:col-span-2",
    accent: "#86efac",
    icon: ICON("M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm0 0v20M2 12h20"),
  },
  {
    id: "data",
    title: "Universal connectors",
    desc: "220+ first-party integrations. Bring your own with one TS file.",
    long: "From Postgres to Snowflake to Salesforce — schemas auto-discovered, secrets vaulted, retries handled. Custom connectors deploy in seconds.",
    span: "lg:col-span-1",
    accent: "#fda4af",
    icon: ICON("M4 7h16M4 12h16M4 17h10"),
  },
  {
    id: "sec",
    title: "Enterprise-grade security",
    desc: "SOC 2 · HIPAA · ISO 27001 · SAML SSO · SCIM.",
    long: "Tenant-isolated keys, customer-managed encryption, complete audit trails. We meet you wherever your security team needs us.",
    span: "lg:col-span-1",
    accent: "#fcd34d",
    icon: ICON("M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"),
  },
];

export const FeatureGrid = memo(function FeatureGrid({
  active,
  onActiveChange,
}: {
  active: string | null;
  onActiveChange: (id: string | null) => void;
}) {
  const isDesktop = useMediaQuery("(min-width: 1024px)", true);

  return (
    <Section
      id="features"
      eyebrow="The platform"
      title={<>Every primitive you need. <span className="text-brand">Nothing you don't.</span></>}
      description="A small set of typed building blocks composes into the most ambitious AI systems your team can imagine."
    >
      {isDesktop ? (
        <BentoGrid active={active} setActive={onActiveChange} />
      ) : (
        <FeatureAccordion active={active} setActive={onActiveChange} />
      )}
    </Section>
  );
});

function BentoGrid({
  active,
  setActive,
}: {
  active: string | null;
  setActive: (id: string | null) => void;
}) {
  return (
    <div
      className="reveal grid gap-4 lg:grid-cols-3 lg:auto-rows-[200px]"
      onMouseLeave={() => setActive(null)}
    >
      {FEATURES.map((f) => (
        <BentoCard key={f.id} feature={f} active={active === f.id} onEnter={() => setActive(f.id)} />
      ))}
    </div>
  );
}

function BentoCard({
  feature,
  active,
  onEnter,
}: {
  feature: Feature;
  active: boolean;
  onEnter: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse-reactive lighting via CSS vars (no re-render).
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - r.left}px`);
        el.style.setProperty("--my", `${e.clientY - r.top}px`);
      });
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      el.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <article
      ref={ref}
      onMouseEnter={onEnter}
      onFocus={onEnter}
      tabIndex={0}
      className={`group relative overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.025] p-5 transition-all duration-300 hover-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[--electric] ${feature.span} ${
        active ? "border-white/15 bg-white/[0.05] -translate-y-0.5" : ""
      }`}
      style={{
        boxShadow: active
          ? `0 30px 60px -30px ${feature.accent}55`
          : "0 10px 30px -20px rgba(0,0,0,0.6)",
      }}
    >
      {/* mouse spotlight */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(280px circle at var(--mx,50%) var(--my,50%), ${feature.accent}22, transparent 70%)`,
        }}
      />
      {/* gradient border on active */}
      <div
        aria-hidden
        className={`pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300 ${
          active ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `linear-gradient(135deg, ${feature.accent}55, transparent 60%)`,
          WebkitMask: "linear-gradient(black,black) content-box, linear-gradient(black,black)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />

      <header className="flex items-start justify-between">
        <span
          className="grid h-9 w-9 place-items-center rounded-lg transition-transform duration-300 group-hover:-translate-y-0.5"
          style={{
            background: `linear-gradient(135deg, ${feature.accent}30, ${feature.accent}10)`,
            color: feature.accent,
            boxShadow: `inset 0 0 0 1px ${feature.accent}30`,
          }}
        >
          {feature.icon}
        </span>
      </header>

      <h3 className="mt-4 text-[17px] font-semibold tracking-tight text-foreground">{feature.title}</h3>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted-foreground">{feature.desc}</p>

      <p
        className={`mt-3 max-w-md text-[13px] leading-relaxed text-muted-foreground transition-all duration-300 ${
          active ? "opacity-100 translate-y-0" : "opacity-0 translate-y-1"
        }`}
      >
        {feature.long}
      </p>
    </article>
  );
}

function FeatureAccordion({
  active,
  setActive,
}: {
  active: string | null;
  setActive: (id: string | null) => void;
}) {
  // ensure something is open initially
  const [open, setOpen] = useState<string>(active ?? FEATURES[0].id);
  useEffect(() => {
    if (active) setOpen(active);
  }, [active]);
  const region = useId();

  return (
    <ul className="reveal divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02]">
      {FEATURES.map((f) => {
        const isOpen = open === f.id;
        return (
          <li key={f.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`${region}-${f.id}`}
              onClick={() => {
                const next = isOpen ? "" : f.id;
                setOpen(next);
                if (next) setActive(next);
              }}
              className="flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-white/[0.03]"
            >
              <span
                className="grid h-8 w-8 shrink-0 place-items-center rounded-md"
                style={{ background: `${f.accent}20`, color: f.accent }}
              >
                {f.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[14.5px] font-medium text-foreground">{f.title}</span>
                <span className="mt-0.5 block truncate text-[12.5px] text-muted-foreground">{f.desc}</span>
              </span>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className={`shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div
              id={`${region}-${f.id}`}
              role="region"
              className="grid transition-[grid-template-rows] duration-300 ease-out"
              style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
            >
              <div className="min-h-0 overflow-hidden">
                <p className="px-4 pb-4 text-[13.5px] leading-relaxed text-muted-foreground">{f.long}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
