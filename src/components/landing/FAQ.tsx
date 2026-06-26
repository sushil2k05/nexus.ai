import { memo, useId, useState } from "react";
import { Section } from "./primitives/Section";

const FAQS = [
  {
    q: "How is Nexus different from a workflow tool like Zapier or n8n?",
    a: "Nexus is AI-native: every node is typed, observable, and replayable. Workflows compile to production isolates with built-in evals, policy enforcement, and cost accounting — not just glue between webhooks.",
  },
  {
    q: "Which models can I run?",
    a: "Bring any: OpenAI, Anthropic, Mistral, Gemini, open-weights via vLLM, or your own fine-tunes. Model allow-lists are governed per workspace and routing is policy-driven.",
  },
  {
    q: "Can we self-host?",
    a: "Yes. The Enterprise plan supports private VPC peering, BYO-cloud deployments on AWS, GCP, Azure, and a fully air-gapped on-prem runtime.",
  },
  {
    q: "Is my data used to train models?",
    a: "Never. Customer data is isolated per tenant, encrypted with customer-managed keys, and is never used to train upstream models.",
  },
  {
    q: "What does pricing actually scale on?",
    a: "Successful runs. We don't charge for retries, queue time, or failed steps. Every plan includes unlimited seats, environments, and audit history.",
  },
];

export const FAQ = memo(function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();

  return (
    <Section
      id="faq"
      eyebrow="FAQ"
      title="Questions, answered."
    >
      <ul className="reveal mx-auto max-w-3xl divide-y divide-white/[0.06] overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02]">
        {FAQS.map((f, i) => {
          const isOpen = open === i;
          return (
            <li key={i}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`${id}-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-white/[0.03]"
              >
                <span className="text-[15px] font-medium text-foreground">{f.q}</span>
                <svg
                  width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                  className={`shrink-0 text-muted-foreground transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                  aria-hidden
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
              <div
                id={`${id}-${i}`}
                role="region"
                className="grid transition-[grid-template-rows] duration-300 ease-out"
                style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
              >
                <div className="min-h-0 overflow-hidden">
                  <p className="px-5 pb-5 text-[14px] leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
});
