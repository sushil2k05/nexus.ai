import { memo, useEffect, useState, type ReactElement } from "react";
import { Section } from "./primitives/Section";

interface Node {
  id: string;
  title: string;
  sub: string;
  icon: ReactElement;
}

const NODES: Node[] = [
  {
    id: "upload",
    title: "Ingest",
    sub: "Files · APIs · streams",
    icon: (
      <path d="M12 3v12m0-12 4 4m-4-4-4 4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    ),
  },
  {
    id: "read",
    title: "AI Reads",
    sub: "Vision · OCR · ASR",
    icon: <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12Zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />,
  },
  {
    id: "understand",
    title: "Understand",
    sub: "Embeddings · context",
    icon: <path d="M12 2a7 7 0 0 0-4 12.7V18a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-3.3A7 7 0 0 0 12 2Zm-2 20h4" />,
  },
  {
    id: "decide",
    title: "Decision Engine",
    sub: "Rules · ML · LLM judge",
    icon: <path d="M12 2 2 7l10 5 10-5-10-5Zm0 10L2 17l10 5 10-5-10-5Z" />,
  },
  {
    id: "workflow",
    title: "Workflow",
    sub: "Branch · retry · approve",
    icon: <path d="M6 3v18M18 3v18M6 12h12M6 6h6M12 18h6" />,
  },
  {
    id: "deploy",
    title: "Deploy",
    sub: "Edge · region-aware",
    icon: <path d="m13 2-3 7h6l-3 13M6 6l-3 6 3 6m12-12 3 6-3 6" />,
  },
  {
    id: "analytics",
    title: "Analytics",
    sub: "Trace · cost · drift",
    icon: <path d="M3 3v18h18M7 15l4-4 3 3 6-7" />,
  },
];

export const WorkflowPlayground = memo(function WorkflowPlayground() {
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    if (hover !== null) return;
    const id = window.setInterval(() => {
      setActive((a) => (a + 1) % NODES.length);
    }, 1800);
    return () => window.clearInterval(id);
  }, [hover]);

  const current = hover ?? active;

  return (
    <Section
      id="playground"
      eyebrow="AI Workflow Playground"
      title={<>Compose pipelines that <span className="text-brand">think for themselves</span>.</>}
      description="Drag, branch, and deploy production-grade automation. Every node is a typed contract — observable, retried, and ready for audit."
    >
      <div className="reveal glass-strong relative overflow-hidden rounded-2xl p-5 sm:p-8">
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-30" />

        <ol
          className="relative flex flex-wrap items-stretch justify-center gap-x-2 gap-y-6 sm:gap-x-3"
          onMouseLeave={() => setHover(null)}
        >
          {NODES.map((n, i) => {
            const isActive = i === current;
            return (
              <li key={n.id} className="contents">
                <button
                  type="button"
                  onMouseEnter={() => setHover(i)}
                  onFocus={() => setHover(i)}
                  onClick={() => setActive(i)}
                  aria-pressed={isActive}
                  aria-label={`${n.title} — ${n.sub}`}
                  className={`group relative flex w-[140px] flex-col items-center gap-2 rounded-xl border px-3 py-4 text-center transition-all duration-300 sm:w-[148px] ${
                    isActive
                      ? "border-white/15 bg-white/[0.06] -translate-y-0.5 shadow-[0_20px_50px_-20px_rgba(124,124,255,0.7)]"
                      : "border-white/[0.06] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.05]"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`relative grid h-10 w-10 place-items-center rounded-lg transition-all duration-300 ${
                      isActive
                        ? "bg-[linear-gradient(135deg,#6366f1,#a855f7)] shadow-[0_0_24px_-2px_rgba(124,124,255,0.85)]"
                        : "bg-white/[0.04]"
                    }`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={isActive ? "white" : "currentColor"}
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className={isActive ? "" : "text-muted-foreground"}
                    >
                      {n.icon}
                    </svg>
                    {isActive && (
                      <span className="absolute inset-0 rounded-lg ring-2 ring-white/30 animate-pulse-glow" />
                    )}
                  </span>
                  <span className="text-[13px] font-medium text-foreground">{n.title}</span>
                  <span className="text-[10.5px] leading-tight text-muted-foreground">{n.sub}</span>
                </button>

                {i < NODES.length - 1 && (
                  <span
                    aria-hidden
                    className="hidden self-center sm:inline-flex"
                  >
                    <svg width="28" height="14" viewBox="0 0 28 14" fill="none">
                      <defs>
                        <linearGradient id={`flow-${i}`} x1="0" x2="1" y1="0" y2="0">
                          <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
                          <stop offset="50%" stopColor="rgba(165,180,252,0.9)" />
                          <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M1 7h26"
                        stroke={i < current ? `url(#flow-${i})` : "rgba(255,255,255,0.1)"}
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeDasharray="6 6"
                        style={{
                          animation: i < current ? "flow 1.6s linear infinite" : undefined,
                        }}
                      />
                    </svg>
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div className="reveal mt-8 grid gap-4 sm:grid-cols-3">
          {[
            { k: "Typed I/O", v: "Schemas validated at compile and runtime — no surprises in production." },
            { k: "Replayable", v: "Every run is recorded. Re-run any node against any historical input." },
            { k: "Cost-aware", v: "Per-token, per-run, per-tenant accounting baked into the runtime." },
          ].map((it) => (
            <div key={it.k} className="glass rounded-xl p-4">
              <h4 className="text-sm font-medium text-foreground">{it.k}</h4>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted-foreground">{it.v}</p>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
});
