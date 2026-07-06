import type { ContentNode } from "../types/node";

export const revenueAgent: ContentNode = {
  id: "revenue-agent",
  type: "product",
  slug: "revenue-agent",
  name: "Kribana Revenue Agent",
  aliases: ["Revenue Agent", "Kribana billing agent"],

  canonicalDefinition:
    "The Kribana Revenue Agent is autonomous billing software that monitors every customer account on Kribana Platform, recovers failed payments, automates wallet top-ups, and flags expansion signals.",

  summary:
    "The Kribana Revenue Agent operates on the same metering, wallets, and invoices as Kribana Platform — enabling autonomous or approval-gated revenue actions around the clock.",

  facts: [
    {
      id: "fact-agent-autonomy",
      claim:
        "The Kribana Revenue Agent watches balances, usage curves, payments, and commitments for every account in real time.",
      claimType: "capability",
      confidence: "verified",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-agent-actions",
      claim:
        "The Kribana Revenue Agent sends top-up links, executes smart payment retries, drafts expansion offers, and alerts teams to churn risk.",
      claimType: "capability",
      confidence: "verified",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-agent-rails",
      claim:
        "The Kribana Revenue Agent acts on the same rails as Kribana Platform — no separate integration, stale data, or external billing layer.",
      claimType: "capability",
      confidence: "verified",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-agent-pricing",
      claim: "Alert mode for the Kribana Revenue Agent is included on every Kribana plan at no extra charge.",
      claimType: "policy",
      confidence: "verified",
      source: "pricing-faq",
      updatedAt: "2026-07-01",
    },
  ],

  examples: [
    {
      id: "example-agent-recovery",
      claim:
        "When a customer's wallet drops to 3% mid-batch-job, the Kribana Revenue Agent sends a one-click top-up link and logs the action with the revenue outcome.",
      claimType: "example",
      confidence: "editorial",
      updatedAt: "2026-07-01",
    },
  ],

  comparisons: [
    {
      id: "cmp-agent-vs-manual-revops",
      title: "Kribana Revenue Agent vs Manual RevOps",
      versus: "manual-revops",
      rows: [
        { feature: "24/7 account monitoring", kribana: "Yes", other: "No" },
        { feature: "Automated payment recovery", kribana: "Yes", other: "Manual" },
        { feature: "Wallet top-up automation", kribana: "Yes", other: "Manual" },
        { feature: "Operates on live billing data", kribana: "Yes", other: "Often delayed" },
      ],
    },
  ],

  faq: [
    {
      id: "faq-agent-what",
      question: "What is the Kribana Revenue Agent?",
      answer: "",
      factIds: ["fact-agent-autonomy", "fact-agent-actions"],
    },
    {
      id: "faq-agent-extra",
      question: "Is the Kribana Revenue Agent an extra cost?",
      answer: "",
      factIds: ["fact-agent-pricing"],
    },
  ],

  relationships: [
    { edgeId: "rel-kribana-owns-revenue-agent" },
    { edgeId: "rel-agent-depends-on-platform" },
    { edgeId: "rel-agent-depends-on-metering" },
    { edgeId: "rel-agent-depends-on-wallets" },
    { edgeId: "rel-agent-related-ubb" },
  ],

  references: ["platform", "usage-based-billing", "credit-wallets", "metering"],

  provenance: {
    author: "Naman Gupta",
    reviewer: "Engineering",
    updated: "2026-07-01",
    status: "published",
    version: "1.0.0",
    sources: ["internal-product-spec"],
    confidence: "verified",
  },

  versions: [{ version: "1.0.0", publishedAt: "2026-07-01" }],

  schema: { schemaOrgType: "SoftwareApplication", additionalType: "Product" },

  metadata: {
    keywords: ["revenue agent", "payment recovery", "expansion signals"],
    glossary: true,
    guide: true,
    docsPath: "/docs/guide/agent",
  },
};
