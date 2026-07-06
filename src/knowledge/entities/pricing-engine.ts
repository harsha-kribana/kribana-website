import type { ContentNode } from "../types/node";

export const pricingEngine: ContentNode = {
  id: "pricing-engine",
  type: "capability",
  slug: "pricing-engine",
  name: "Pricing Engine",
  aliases: ["dynamic pricing", "usage pricing", "plan composer"],

  canonicalDefinition:
    "The Kribana Pricing Engine composes Usage-Based Billing plans in the dashboard — subscriptions, tiered usage, credits, hybrid models, and experiments without code deploys.",

  summary:
    "Kribana Pricing Engine attaches rates to metered events, supports experiments and regional pricing, and publishes changes without engineering tickets.",

  facts: [
    {
      id: "fact-pricing-no-code",
      claim:
        "Kribana Pricing Engine lets GTM teams attach prices to metered events, run experiments, and publish plan changes from the dashboard without code.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/pricing",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-pricing-models",
      claim:
        "Kribana Pricing Engine supports subscriptions, per-seat, tiered, usage, credits, hybrid, and enterprise commit models per plan, region, and currency.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/pricing",
      updatedAt: "2026-07-01",
    },
  ],

  relationships: [
    { edgeId: "rel-platform-contains-pricing-engine" },
    { edgeId: "rel-ubb-contains-pricing" },
    { edgeId: "rel-metering-related-pricing" },
    { edgeId: "rel-pricing-related-wallets" },
  ],

  references: ["metering", "credit-wallets", "usage-based-billing"],

  provenance: {
    author: "Naman Gupta",
    reviewer: "Engineering",
    updated: "2026-07-01",
    status: "published",
    version: "1.0.0",
    sources: ["docs/guide/pricing"],
    confidence: "verified",
  },

  schema: { schemaOrgType: "DefinedTerm" },

  metadata: {
    glossary: true,
    guide: false,
    docsPath: "/docs/guide/pricing",
  },
};
