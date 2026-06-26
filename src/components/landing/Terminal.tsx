import { memo, useEffect, useRef, useState } from "react";

interface Line {
  prompt: string;
  output: string[];
}

const SCRIPT: Line[] = [
  {
    prompt: "nexus deploy --pipeline invoice-router",
    output: [
      "→ compiling 4 nodes",
      "→ provisioning isolates in us-east-1, eu-west-1",
      "✓ live in 412ms",
    ],
  },
  {
    prompt: "nexus run invoice-router --batch q3.zip",
    output: [
      "→ ingested 1,284 documents",
      "→ classified · extracted · validated",
      "✓ 1,283 routed · 1 escalated",
    ],
  },
  {
    prompt: "nexus agents list --status active",
    output: ["billing-ops    · 12 active", "support-tier1  · 4 active", "research-bot   · 2 active"],
  },
];

export const Terminal = memo(function Terminal() {
  const [step, setStep] = useState(0);
  const [typed, setTyped] = useState("");
  const [outIdx, setOutIdx] = useState(-1);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const line = SCRIPT[step];
    let i = 0;
    setTyped("");
    setOutIdx(-1);

    const type = () => {
      if (i <= line.prompt.length) {
        setTyped(line.prompt.slice(0, i));
        i++;
        timer.current = window.setTimeout(type, 28);
      } else {
        let k = 0;
        const emit = () => {
          setOutIdx(k);
          k++;
          if (k <= line.output.length) {
            timer.current = window.setTimeout(emit, 380);
          } else {
            timer.current = window.setTimeout(
              () => setStep((s) => (s + 1) % SCRIPT.length),
              1800,
            );
          }
        };
        timer.current = window.setTimeout(emit, 320);
      }
    };
    type();
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [step]);

  const out = SCRIPT[step].output.slice(0, outIdx + 1);

  return (
    <div className="glass-strong overflow-hidden rounded-xl font-mono text-[12.5px] leading-relaxed">
      <div className="flex items-center gap-2 border-b border-white/[0.06] bg-white/[0.02] px-3 py-2">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 text-[11px] text-muted-foreground">nexus@control — zsh</span>
      </div>
      <div className="space-y-1 p-4 text-foreground/90">
        <div>
          <span className="text-[--cyan]">~</span>{" "}
          <span className="text-muted-foreground">$</span>{" "}
          <span>{typed}</span>
          <span
            className="ml-0.5 inline-block h-3 w-1.5 -translate-y-px bg-foreground/80 align-middle"
            style={{ animation: "caret-blink 1s steps(1) infinite" }}
          />
        </div>
        {out.map((l, i) => (
          <div key={i} className="animate-fade-in text-muted-foreground">
            {l.startsWith("✓") ? <span className="text-[--success]">{l}</span> : l}
          </div>
        ))}
      </div>
    </div>
  );
});
