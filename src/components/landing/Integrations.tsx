import { memo } from "react";
import { Section } from "./primitives/Section";

const INTEGRATIONS = [
  "OpenAI", "Anthropic", "Mistral", "Cohere", "Hugging Face", "Pinecone",
  "Postgres", "Snowflake", "BigQuery", "Databricks", "Kafka", "Redis",
  "Stripe", "Salesforce", "HubSpot", "Notion", "Slack", "Linear",
  "GitHub", "Vercel", "AWS", "GCP", "Azure", "Datadog",
];

export const Integrations = memo(function Integrations() {
  return (
    <Section
      id="integrations"
      eyebrow="Integrations"
      title={<>One platform. <span className="text-brand">Every system you run.</span></>}
      description="220+ first-party connectors with schema introspection, vaulted secrets, and built-in retries. Bring your own with one TypeScript file."
    >
      <div className="reveal grid grid-cols-3 gap-2 sm:grid-cols-4 sm:gap-3 md:grid-cols-6 lg:grid-cols-8">
        {INTEGRATIONS.map((name) => (
          <div
            key={name}
            className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.025] p-2 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-white/15 hover:bg-white/[0.05]"
          >
            <span
              aria-hidden
              className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.05] text-[12px] font-semibold text-foreground/80 transition-colors group-hover:text-foreground"
            >
              {name.slice(0, 2)}
            </span>
            <span className="truncate text-[11px] text-muted-foreground">{name}</span>
          </div>
        ))}
      </div>
    </Section>
  );
});
