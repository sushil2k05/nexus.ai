import { memo, useEffect, useRef, useState } from "react";

interface SparklineProps {
  width?: number;
  height?: number;
  color?: string;
  intervalMs?: number;
  points?: number;
}

/** Live area chart. Generates a new value every tick and animates the path. */
export const Sparkline = memo(function Sparkline({
  width = 320,
  height = 80,
  color = "#a5b4fc",
  intervalMs = 1400,
  points = 28,
}: SparklineProps) {
  const [data, setData] = useState<number[]>(() =>
    Array.from({ length: points }, (_, i) => 50 + Math.sin(i / 2) * 14 + Math.random() * 12),
  );

  useEffect(() => {
    let mounted = true;
    const id = window.setInterval(() => {
      if (!mounted) return;
      setData((prev) => {
        const last = prev[prev.length - 1] ?? 50;
        const drift = (Math.random() - 0.5) * 22;
        const next = Math.max(8, Math.min(92, last + drift));
        return [...prev.slice(1), next];
      });
    }, intervalMs);
    return () => {
      mounted = false;
      window.clearInterval(id);
    };
  }, [intervalMs]);

  const step = width / (data.length - 1);
  const toY = (v: number) => height - (v / 100) * (height - 8) - 4;
  const path =
    `M0 ${toY(data[0])} ` +
    data
      .slice(1)
      .map((v, i) => {
        const x = (i + 1) * step;
        const px = i * step;
        const py = toY(data[i]);
        const cx = (px + x) / 2;
        return `C ${cx} ${py}, ${cx} ${toY(v)}, ${x} ${toY(v)}`;
      })
      .join(" ");
  const area = `${path} L ${width} ${height} L 0 ${height} Z`;

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} className="block" aria-hidden>
      <defs>
        <linearGradient id="sl-fill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill="url(#sl-fill)" style={{ transition: "d 800ms ease" }} />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        style={{ transition: "d 800ms ease" }}
      />
    </svg>
  );
});

/** Animated vertical bar chart. */
export const BarChart = memo(function BarChart({
  values,
  color = "#a78bfa",
  height = 90,
}: {
  values: number[];
  color?: string;
  height?: number;
}) {
  return (
    <div className="flex items-end gap-1.5" style={{ height }}>
      {values.map((v, i) => (
        <div key={i} className="flex-1">
          <div
            className="origin-bottom rounded-sm"
            style={{
              height: `${v}%`,
              background: `linear-gradient(180deg, ${color}, ${color}33)`,
              animation: `bar-rise 600ms ${i * 30}ms cubic-bezier(0.2,0.7,0.2,1) both`,
              boxShadow: `0 0 12px -2px ${color}66`,
            }}
          />
        </div>
      ))}
    </div>
  );
});

/** Animated circular progress ring. */
export const ProgressRing = memo(function ProgressRing({
  value,
  size = 84,
  stroke = 8,
  color = "#67e8f9",
  label,
}: {
  value: number;
  size?: number;
  stroke?: number;
  color?: string;
  label?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (value / 100) * c;
  const prev = useRef(0);
  useEffect(() => {
    prev.current = value;
  }, [value]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="rgba(255,255,255,0.08)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={color}
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 800ms cubic-bezier(0.2,0.7,0.2,1)", filter: `drop-shadow(0 0 6px ${color}88)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-sm font-semibold tabular-nums text-foreground">{Math.round(value)}%</span>
        {label && <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>}
      </div>
    </div>
  );
});
