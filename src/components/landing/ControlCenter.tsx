import { memo, useEffect, useState } from "react";
import { BarChart, ProgressRing, Sparkline } from "./Charts";
import { useCountUp } from "./hooks/useCountUp";

interface Stat {
  label: string;
  value: number;
  suffix?: string;
  fmt?: (n: number) => string;
  color: string;
}

function Stat({ label, value, suffix, fmt, color }: Stat) {
  const v = useCountUp(value);
  const display = fmt ? fmt(v) : Math.round(v).toLocaleString();
  return (
    <div className="glass rounded-xl p-3.5">
      <div className="flex items-center justify-between">
        <span className="text-[11px] uppercase tracking-wider text-muted-foreground">{label}</span>
        <span className="h-1.5 w-1.5 rounded-full animate-pulse-glow" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />
      </div>
      <div className="mt-1.5 flex items-baseline gap-1">
        <span className="text-xl font-semibold tabular-nums text-foreground">{display}</span>
        {suffix && <span className="text-xs text-muted-foreground">{suffix}</span>}
      </div>
    </div>
  );
}

const AGENTS = [
  { name: "billing-ops", color: "#a5b4fc" },
  { name: "support-tier1", color: "#67e8f9" },
  { name: "doc-extractor", color: "#c4b5fd" },
  { name: "research-bot", color: "#86efac" },
];

export const ControlCenter = memo(function ControlCenter() {
  const [stats, setStats] = useState({ runs: 482910, tasks: 12483, agents: 24, latency: 142 });
  const [bars, setBars] = useState<number[]>(
    () => Array.from({ length: 14 }, () => 30 + Math.random() * 60),
  );
  const [ring, setRing] = useState(96.4);
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStats((s) => ({
        runs: s.runs + Math.floor(8 + Math.random() * 60),
        tasks: s.tasks + Math.floor(1 + Math.random() * 8),
        agents: Math.max(18, Math.min(40, s.agents + (Math.random() > 0.7 ? (Math.random() > 0.5 ? 1 : -1) : 0))),
        latency: Math.max(80, Math.min(240, s.latency + (Math.random() - 0.5) * 20)),
      }));
      setBars((prev) => [...prev.slice(1), 25 + Math.random() * 70]);
      setRing((r) => Math.max(94, Math.min(99.9, r + (Math.random() - 0.5) * 0.6)));
    }, 1600);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const msgs = [
      "Workflow invoice-router · completed",
      "Agent doc-extractor · scaled to 6",
      "Webhook stripe.charge.succeeded · routed",
      "Pipeline support-triage · 412 tasks ok",
    ];
    let i = 0;
    const id = window.setInterval(() => {
      setToast({ id: Date.now(), msg: msgs[i % msgs.length] });
      i++;
    }, 4200);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="glass-strong relative overflow-hidden rounded-2xl p-4 ring-glow sm:p-5">
      {/* header */}
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="relative inline-flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[--success] opacity-75" style={{ animation: "ping-soft 1.6s ease-out infinite" }} />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[--success]" />
          </span>
          <span className="text-xs font-medium text-foreground">Live · Production</span>
          <span className="text-xs text-muted-foreground">· us-east-1</span>
        </div>
        <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-muted-foreground">
          v4.18.2
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="API requests" value={stats.runs} color="#a5b4fc" />
        <Stat label="Tasks / min" value={stats.tasks} color="#c4b5fd" />
        <Stat label="Live agents" value={stats.agents} color="#67e8f9" />
        <Stat
          label="p95 latency"
          value={stats.latency}
          suffix="ms"
          fmt={(n) => Math.round(n).toString()}
          color="#86efac"
        />
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-[1.4fr_1fr]">
        <div className="glass rounded-xl p-4">
          <div className="mb-2 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-medium text-foreground">Throughput</h4>
              <p className="text-[11px] text-muted-foreground">requests · last 5 minutes</p>
            </div>
            <span className="text-[11px] font-medium text-[--success]">+12.4%</span>
          </div>
          <Sparkline color="#a5b4fc" height={88} />
        </div>

        <div className="glass flex items-center justify-between rounded-xl p-4">
          <div>
            <h4 className="text-sm font-medium text-foreground">Success rate</h4>
            <p className="mt-0.5 text-[11px] text-muted-foreground">rolling 24h</p>
            <ul className="mt-3 space-y-1 text-[11px] text-muted-foreground">
              <li className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-[--success]" /> 0 incidents</li>
              <li className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-[--electric]" /> 412k routed</li>
            </ul>
          </div>
          <ProgressRing value={ring} color="#67e8f9" label="OK" />
        </div>
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-2">
        <div className="glass rounded-xl p-4">
          <div className="mb-2 flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">Active agents</h4>
            <span className="text-[11px] text-muted-foreground">{AGENTS.length} pools</span>
          </div>
          <ul className="space-y-2">
            {AGENTS.map((a) => (
              <li key={a.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 font-mono">
                  <span className="h-1.5 w-1.5 rounded-full animate-pulse-glow" style={{ background: a.color, boxShadow: `0 0 8px ${a.color}` }} />
                  <span className="text-foreground/90">{a.name}</span>
                </span>
                <span className="tabular-nums text-muted-foreground">{Math.floor(2 + Math.random() * 18)} active</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass rounded-xl p-4">
          <div className="mb-2 flex items-center justify-between">
            <h4 className="text-sm font-medium text-foreground">Pipeline runs</h4>
            <span className="text-[11px] text-muted-foreground">per minute</span>
          </div>
          <BarChart values={bars} color="#a78bfa" height={84} />
        </div>
      </div>

      {/* floating notification */}
      <div
        aria-live="polite"
        className="pointer-events-none absolute bottom-4 right-4 max-w-[220px]"
      >
        {toast && (
          <div
            key={toast.id}
            className="glass-strong animate-fade-up rounded-lg px-3 py-2 text-[11px] text-foreground/90 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.6)]"
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[--success]" />
              <span className="truncate">{toast.msg}</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
