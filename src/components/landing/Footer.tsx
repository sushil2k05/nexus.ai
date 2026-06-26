import { memo } from "react";

const COLS: { title: string; links: string[] }[] = [
  { title: "Product", links: ["Playground", "Platform", "Pricing", "Changelog", "Roadmap"] },
  { title: "Developers", links: ["Docs", "SDKs", "API Reference", "Status", "GitHub"] },
  { title: "Company", links: ["About", "Customers", "Careers", "Press", "Contact"] },
  { title: "Legal", links: ["Privacy", "Terms", "Security", "DPA", "Subprocessors"] },
];

export const Footer = memo(function Footer() {
  return (
    <footer className="relative mt-12 border-t border-white/[0.06] bg-[rgba(5,8,22,0.6)]">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#6366f1,#a855f7)]">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path d="M4 18 12 4l8 14H4Z" fill="white" />
              </svg>
            </span>
            <span className="text-[15px] font-semibold tracking-tight">Nexus.ai</span>
          </div>
          <p className="mt-4 max-w-sm text-[13.5px] leading-relaxed text-muted-foreground">
            The operating system for enterprise AI automation. Built by ex-Stripe, Vercel, and OpenAI engineers.
          </p>
          <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[12px] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-[--success] animate-pulse-glow" />
            All systems normal
          </div>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-[12px] font-semibold uppercase tracking-[0.16em] text-foreground/80">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[13px] text-muted-foreground transition-colors hover:text-foreground">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-[12px] text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} Nexus Labs, Inc. — Built in San Francisco.</p>
          <p className="font-mono">SOC 2 Type II · ISO 27001 · HIPAA · GDPR</p>
        </div>
      </div>
    </footer>
  );
});
