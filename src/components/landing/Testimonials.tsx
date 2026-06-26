import { memo } from "react";
import { Section } from "./primitives/Section";

const ITEMS = [
  {
    quote:
      "Nexus replaced three internal tools and a 6-person platform team. Our analysts ship workflows in an afternoon.",
    name: "Maya Chen",
    role: "VP Engineering · Helio Financial",
  },
  {
    quote:
      "The observability is unreal. We caught a model regression in production before our first customer noticed.",
    name: "Daniel Park",
    role: "Head of ML · Riverlane",
  },
  {
    quote:
      "Pricing scales linearly, infra is invisible, and the SDK feels like it was designed by someone who actually ships.",
    name: "Sofía Alvarez",
    role: "CTO · Cobalt Robotics",
  },
];

export const Testimonials = memo(function Testimonials() {
  return (
    <Section
      id="testimonials"
      eyebrow="Customers"
      title={<>Teams ship serious AI on <span className="text-brand">Nexus</span>.</>}
    >
      <div className="reveal grid gap-4 lg:grid-cols-3">
        {ITEMS.map((t) => (
          <figure
            key={t.name}
            className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.07] bg-white/[0.025] p-6 transition-colors hover:bg-white/[0.04]"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[--electric]" aria-hidden>
              <path d="M7 7h4v4H7c0 3 1 4 4 4v3c-5 0-8-3-8-8V7Zm10 0h4v4h-4c0 3 1 4 4 4v3c-5 0-8-3-8-8V7Z" fill="currentColor" />
            </svg>
            <blockquote className="mt-4 text-[15px] leading-relaxed text-foreground/90">
              "{t.quote}"
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3 border-t border-white/[0.06] pt-4">
              <span
                className="grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(135deg,#6366f1,#a855f7)] text-[12px] font-semibold text-white"
                aria-hidden
              >
                {t.name.split(" ").map((n) => n[0]).join("")}
              </span>
              <span>
                <span className="block text-[13.5px] font-medium text-foreground">{t.name}</span>
                <span className="block text-[11.5px] text-muted-foreground">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
});
