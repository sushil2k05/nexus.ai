import { memo, useEffect, useState } from "react";
import { Section } from "./primitives/Section";
import { BarChart, ProgressRing, Sparkline } from "./Charts";

const LOG_TEMPLATES = [
  ["info", "agent.spawn", "billing-ops·worker-12 ready"],
  ["ok", "pipeline.run", "invoice-router · 412 docs · 318ms"],
  ["info", "webhook.in", "stripe.charge.succeeded · evt_1JxA…"],
  ["warn", "policy.flag", "pii_redaction matched 1 field"],
  ["ok", "workflow.deploy", "support-triage@v18 promoted to prod"],
  ["info", "cache.warm", "embeddings index 'kb-2025' · 9.2MB"],
  ["ok", "eval.run", "rag-benchmark · 0.918 (+0.04)"],
];

type Log = { id: number; level: string; tag: string; msg: string };

export const CommandCenter = memo(function CommandCenter() {
  const [cpu, setCpu] = useState(42);
  const [agents, setAgents] = useState(28);
  const [reqs, setReqs] = useState(0);
  const [success, setSuccess] = useState(99.2);
  const [bars, setBars] = useState<number[]>(() =>
    Array.from({ length: 18 }, () => 30 + Math.random() * 60),
  );
  const [logs, setLogs] = useState<Log[]>([]);
  const [pipeline, setPipeline] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCpu((v) => Math.max(18, Math.min(86, v + (Math.random() - 0.5) * 12)));
      setAgents((v) => Math.max(20, Math.min(48, v + (Math.random() > 0.6 ? (Math.random() > 0.5 ? 1 : -1) : 0))));
      setReqs((v) => v + Math.floor(40 + Math.random() * 220));
      setSuccess((v) => Math.max(96, Math.min(99.95, v + (Math.random() - 0.5) * 0.4)));
      setBars((prev) => [...prev.slice(1), 25 + Math.random() * 70]);
      setPipeline((p) => (p + 1) % 5);
    }, 1500);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const id = window.setInterval(() => {
      const t = LOG_TEMPLATES[Math.floor(Math.random() * LOG_TEMPLATES.length)];
      setLogs((prev) => [{ id: Date.now() + Math.random(), level: t[0], tag: t[1], msg: t[2] }, ...prev].slice(0, 7));
    }, 1100);
    return () => window.clearInterval(id);
  }, []);

  const PIPELINE_STEPS = ["Ingest", "Classify", "Extract", "Route", "Deliver"];

  return (
    <Section
      id="command-center"
      eyebrow="Enterprise Command Center"
      title={<>Production AI you can <span className="text-brand">actually operate</span>.</>}
      description="A single pane of glass for every model, workflow, and tenant — with the controls your SRE and security teams require."
    >
      <div className="reveal glass-strong relative overflow-hidden rounded-2xl p-4 sm:p-6 ring-glow">
        {/* top stats */}
        <div className="grid gap-3 sm:grid-cols-4">
          <KpiCard label="CPU usage" value={`${Math.round(cpu)}%`} accent="#a5b4fc" />
          <KpiCard label="Active agents" value={agents.toString()} accent="#67e8f9" />
          <KpiCard label="Requests today" value={reqs.toLocaleString()} accent="#c4b5fd" />
          <KpiCard label="Success rate" value={`${success.toFixed(2)}%`} accent="#86efac" />
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[1.5fr_1fr]">
          {/* charts */}
          <div className="glass rounded-xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h4 className="text-sm font-medium">Latency · last 60s</h4>
                <p className="text-[11px] text-muted-foreground">p50 142ms · p95 318ms · p99 612ms</p>
              </div>
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-muted-foreground">
                live
              </span>
            </div>
            <Sparkline color="#a5b4fc" height={120} />

            <div className="mt-5 grid gap-4 border-t border-white/[0.06] pt-5 sm:grid-cols-[1fr_auto]">
              <div>
                <h4 className="text-sm font-medium">Pipeline · invoice-router</h4>
                <ol className="mt-3 flex items-center gap-2">
                  {PIPELINE_STEPS.map((s, i) => {
                    const done = i < pipeline;
                    const active = i === pipeline;
                    return (
                      <li key={s} className="flex items-center gap-2">
                        <span
                          className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-semibold transition-colors ${
                            done
                              ? "bg-[--success]/20 text-[--success]"
                              : active
                                ? "bg-[--electric]/25 text-[--electric] animate-pulse-glow"
                                : "bg-white/[0.05] text-muted-foreground"
                          }`}
                        >
                          {done ? "✓" : i + 1}
                        </span>
                        <span className={`text-[11.5px] ${active ? "text-foreground" : "text-muted-foreground"}`}>{s}</span>
                        {i < PIPELINE_STEPS.length - 1 && <span className="h-px w-4 bg-white/10" />}
                      </li>
                    );
                  })}
                </ol>
              </div>
              <div className="flex items-center justify-end gap-4">
                <ProgressRing value={success} color="#86efac" label="OK" />
                <ProgressRing value={cpu} color="#a5b4fc" label="CPU" />
              </div>
            </div>
          </div>

          {/* live logs */}
          <div className="glass rounded-xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-medium">Live logs</h4>
              <span className="text-[11px] text-muted-foreground">stream · prod</span>
            </div>
            <ul className="space-y-1.5 font-mono text-[11.5px]">
              {logs.map((l) => (
                <li key={l.id} className="animate-fade-up flex items-start gap-2">
                  <span className="mt-[3px] h-1.5 w-1.5 shrink-0 rounded-full" style={{
                    background: l.level === "ok" ? "#86efac" : l.level === "warn" ? "#fcd34d" : "#a5b4fc",
                  }} />
                  <span className="text-muted-foreground">{l.tag}</span>
                  <span className="truncate text-foreground/90">{l.msg}</span>
                </li>
              ))}
              {logs.length === 0 && (
                <li className="text-muted-foreground">connecting…</li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <div className="glass rounded-xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-medium">Pipeline runs / min</h4>
              <span className="text-[11px] text-[--success]">healthy</span>
            </div>
            <BarChart values={bars} color="#a78bfa" height={100} />
          </div>
          <div className="glass rounded-xl p-5">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-medium">Notifications</h4>
              <span className="text-[11px] text-muted-foreground">past hour</span>
            </div>
            <ul className="space-y-2 text-[12.5px]">
              {[
                ["ok", "Eval rag-benchmark improved by +0.04"],
                ["info", "Region eu-west-1 scaled +4 isolates"],
                ["warn", "Connector hubspot · slow upstream"],
                ["ok", "Workflow support-triage@v18 promoted"],
              ].map(([level, msg], i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{
                      background: level === "ok" ? "#86efac" : level === "warn" ? "#fcd34d" : "#a5b4fc",
                    }}
                  />
                  <span className="text-foreground/90">{msg}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
});

function KpiCard({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="glass rounded-xl p-4">
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="h-1.5 w-1.5 rounded-full animate-pulse-glow" style={{ background: accent, boxShadow: `0 0 10px ${accent}` }} />
      </div>
      <div className="mt-2 text-[22px] font-semibold tabular-nums text-foreground">{value}</div>
    </div>
  );
}
