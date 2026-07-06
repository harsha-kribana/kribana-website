import { routes } from "@/lib/routes";

export type PricingTierCta = {
  label: string;
  href: string;
  variant: "primary" | "secondary" | "warning";
  icon?: string;
};

export interface PricingTier {
  name: string;
  price: string;
  subtitle: string;
  features: string[];
  cta: PricingTierCta;
  highlighted?: boolean;
  badge?: string;
  revealDelay?: number;
}

export const PRICING_TIER_NAMES = {
  launch: "Launch",
  scale: "Scale",
  startup: "Startup",
  midSize: "Mid-size",
  enterprise: "Enterprise",
} as const;

const homePricingTiers: PricingTier[] = [
  {
    name: PRICING_TIER_NAMES.launch,
    price: "Free",
    subtitle: "up to $25k billed / month",
    features: [
      "Full platform, nothing gated",
      "Agent in alert mode",
      "Stripe, Razorpay, Adyen or Braintree",
    ],
    cta: { label: "Start free", href: routes.startFree, variant: "secondary" },
    revealDelay: 0,
  },
  {
    name: PRICING_TIER_NAMES.scale,
    price: "0.6%",
    subtitle: "of billed revenue — rate declines with volume",
    features: [
      "Agent in full autopilot",
      "Recovery, top-ups, expansion offers",
      "Warehouse sync & audit exports",
    ],
    cta: { label: "Talk to us", href: routes.demo, variant: "warning" },
    highlighted: true,
    badge: "Most popular",
    revealDelay: 0.12,
  },
  {
    name: PRICING_TIER_NAMES.enterprise,
    price: "Custom",
    subtitle: "for platforms & regulated industries",
    features: [
      "Dedicated infrastructure & SSO",
      "Custom agent policies",
      "HIPAA-ready deployment",
    ],
    cta: { label: "Contact sales", href: "mailto:hello@kribana.com", variant: "secondary" },
    revealDelay: 0.24,
  },
];

const pricingPageTiers: PricingTier[] = [
  {
    name: PRICING_TIER_NAMES.startup,
    price: "0.6%",
    subtitle: "of billed revenue — full platform from day one",
    features: [
      "Full platform, nothing gated",
      "Agent in alert mode",
      "Stripe, Razorpay, Adyen or Braintree",
    ],
    cta: { label: "Start free", href: routes.startFree, variant: "secondary" },
    revealDelay: 0,
  },
  {
    name: PRICING_TIER_NAMES.midSize,
    price: "0.6%",
    subtitle: "of billed revenue — rate declines with volume",
    features: [
      "Agent in full autopilot",
      "Recovery, top-ups, expansion offers",
      "Warehouse sync & audit exports",
    ],
    cta: {
      label: "Estimate your fee",
      href: routes.pricingCalculator,
      variant: "warning",
      icon: "↓",
    },
    highlighted: true,
    badge: "Most popular",
    revealDelay: 0.12,
  },
  {
    name: PRICING_TIER_NAMES.enterprise,
    price: "Custom",
    subtitle: "for platforms & regulated industries",
    features: [
      "Dedicated infrastructure & SSO",
      "Custom agent policies",
      "HIPAA-ready deployment",
    ],
    cta: { label: "Contact sales", href: "mailto:hello@kribana.com", variant: "secondary" },
    revealDelay: 0.24,
  },
];

export function getPricingTiers(context: "home" | "pricing" = "home"): PricingTier[] {
  return context === "pricing" ? pricingPageTiers : homePricingTiers;
}

export function getPricingPlanForVolume(volume: number): {
  plan: string;
  rate: number;
  fee: number;
  note: string;
} {
  let plan: string = PRICING_TIER_NAMES.startup;
  let rate = 0.006;

  if (volume <= 250_000) {
    plan = PRICING_TIER_NAMES.startup;
    rate = 0.006;
  } else if (volume <= 1_000_000) {
    plan = PRICING_TIER_NAMES.midSize;
    rate = 0.005;
  } else if (volume <= 3_000_000) {
    plan = PRICING_TIER_NAMES.midSize;
    rate = 0.004;
  } else {
    plan = PRICING_TIER_NAMES.enterprise;
    rate = 0.003;
  }

  return {
    plan,
    rate,
    fee: volume * rate,
    note: "The rate steps down automatically at $250k, $1M and $3M — no renegotiation, no tier upgrade calls.",
  };
}
