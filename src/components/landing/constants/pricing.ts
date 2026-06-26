export type Currency = "USD" | "EUR" | "INR";
export type Billing = "monthly" | "yearly";
export type PlanId = "starter" | "growth" | "enterprise";

export const CURRENCIES: Record<Currency, { symbol: string; label: string; locale: string }> = {
  USD: { symbol: "$", label: "USD", locale: "en-US" },
  EUR: { symbol: "€", label: "EUR", locale: "de-DE" },
  INR: { symbol: "₹", label: "INR", locale: "en-IN" },
};

// Monthly base prices; yearly is computed as monthly * 12 * 0.8 (exact 20% off).
const MONTHLY: Record<PlanId, Record<Currency, number>> = {
  starter: { USD: 29, EUR: 27, INR: 2400 },
  growth: { USD: 99, EUR: 92, INR: 8200 },
  enterprise: { USD: 399, EUR: 369, INR: 32900 },
};

export const PRICING: Record<PlanId, Record<Currency, Record<Billing, number>>> = (
  Object.keys(MONTHLY) as PlanId[]
).reduce(
  (acc, plan) => {
    acc[plan] = {} as Record<Currency, Record<Billing, number>>;
    (Object.keys(MONTHLY[plan]) as Currency[]).forEach((c) => {
      const m = MONTHLY[plan][c];
      acc[plan][c] = { monthly: m, yearly: Math.round(m * 12 * 0.8) };
    });
    return acc;
  },
  {} as Record<PlanId, Record<Currency, Record<Billing, number>>>,
);

export interface PlanMeta {
  id: PlanId;
  name: string;
  tagline: string;
  features: string[];
  highlight?: boolean;
  cta: string;
}

export const PLANS: PlanMeta[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "For solo builders shipping their first automations.",
    cta: "Start free trial",
    features: [
      "Up to 10k runs / month",
      "5 active workflows",
      "Community connectors",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    tagline: "For teams scaling production AI pipelines.",
    cta: "Start free trial",
    highlight: true,
    features: [
      "1M runs / month",
      "Unlimited workflows",
      "All 220+ connectors",
      "Audit logs & SSO",
      "Priority support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "Custom deployments with dedicated infra and SLAs.",
    cta: "Talk to sales",
    features: [
      "Unlimited runs",
      "Private VPC & on-prem",
      "SAML, SCIM, HIPAA, SOC 2",
      "Dedicated solutions engineer",
      "99.99% SLA",
    ],
  },
];
