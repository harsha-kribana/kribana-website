import type { ContentNode } from "../types/node";

export const kribana: ContentNode = {
  id: "kribana",
  type: "organization",
  slug: "kribana",
  name: "Kribana",
  aliases: ["Kribana Technologies"],

  canonicalDefinition:
    "Kribana is the agentic revenue platform — a complete Usage-Based Billing system with an autonomous Kribana Revenue Agent that monitors accounts, recovers revenue, and flags expansion.",

  summary:
    "Kribana provides complete Usage-Based Billing infrastructure and an AI revenue agent for B2B SaaS teams.",

  facts: [
    {
      id: "fact-kribana-category",
      claim: "Kribana is an Agentic Revenue Platform built for Usage-Based Billing.",
      claimType: "definition",
      confidence: "editorial",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-kribana-email",
      claim: "Kribana customer support is available at hello@kribana.com.",
      claimType: "capability",
      confidence: "verified",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-kribana-processors",
      claim:
        "Kribana integrates with Stripe, Razorpay, Adyen, and Braintree as processor-neutral payment rails.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/invoices",
      updatedAt: "2026-07-01",
    },
  ],

  relationships: [
    { edgeId: "rel-kribana-owns-platform" },
    { edgeId: "rel-kribana-owns-revenue-agent" },
  ],

  references: ["platform", "revenue-agent", "usage-based-billing"],

  provenance: {
    author: "Naman Gupta",
    reviewer: "Engineering",
    updated: "2026-07-01",
    status: "published",
    version: "1.0.0",
    sources: ["internal-product-spec"],
    confidence: "editorial",
  },

  versions: [{ version: "1.0.0", publishedAt: "2026-07-01", changelog: "Initial canonical node" }],

  schema: { schemaOrgType: "Organization" },

  metadata: {
    keywords: ["Kribana", "agentic revenue platform", "usage-based billing"],
    glossary: true,
    guide: false,
  },
};
