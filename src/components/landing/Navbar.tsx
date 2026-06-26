import { useEffect, useState } from "react";
import { Button } from "./primitives/Button";

const LINKS = [
  { href: "#playground", label: "Playground" },
  { href: "#features", label: "Platform" },
  { href: "#command-center", label: "Command Center" },
  { href: "#pricing", label: "Pricing" },
  { href: "#docs", label: "Docs" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[backdrop-filter,background,border-color] duration-300 ${
        scrolled
          ? "border-b border-white/[0.06] bg-[rgba(5,8,22,0.7)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6"
      >
        <a href="#top" className="group inline-flex items-center gap-2.5" aria-label="Nexus home">
          <span className="relative inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#6366f1,#a855f7)] shadow-[0_0_20px_-2px_rgba(124,124,255,0.7)]">
            <span className="absolute inset-0 rounded-lg ring-1 ring-white/30" />
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M4 18 12 4l8 14H4Z" fill="white" />
            </svg>
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-foreground">
            Nexus<span className="text-muted-foreground">.</span>ai
          </span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-lg px-3 py-2 text-[13.5px] text-muted-foreground transition-colors hover:text-foreground"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" asLink href="#login">
            Sign in
          </Button>
          <Button variant="primary" size="sm" asLink href="#cta">
            Start free
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {open && (
        <div className="md:hidden">
          <ul className="space-y-1 border-t border-white/[0.06] bg-[rgba(5,8,22,0.92)] px-4 py-3 backdrop-blur-xl">
            {LINKS.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-sm text-muted-foreground hover:bg-white/[0.04] hover:text-foreground"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="flex gap-2 pt-2">
              <Button size="sm" variant="secondary" asLink href="#login" className="flex-1">
                Sign in
              </Button>
              <Button size="sm" variant="primary" asLink href="#cta" className="flex-1">
                Start free
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
