import type { ContentNode } from "../types/node";

export const creditWallets: ContentNode = {
  id: "credit-wallets",
  type: "capability",
  slug: "credit-wallets",
  name: "Credit Wallets",
  aliases: ["credit wallet", "prepaid credits", "usage credits"],

  canonicalDefinition:
    "Credit Wallets on Kribana Platform are prepaid balances that sit between payments and usage — customers prepay, consumption burns credits down, and top-ups keep billing moving.",

  summary:
    "Kribana Credit Wallets provide real-time burn-down, automated top-ups, and portal-visible balances for Usage-Based Billing.",

  facts: [
    {
      id: "fact-wallets-burn-down",
      claim:
        "Kribana Credit Wallets decrement in real time as usage events are metered, with the same balance visible in the customer portal and operator dashboard.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/wallets",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-wallets-top-up",
      claim:
        "Kribana Credit Wallets support threshold-based top-up links and optional auto-charge when balances fall below configured limits.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/wallets",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-wallets-agent",
      claim:
        "The Kribana Revenue Agent automates Credit Wallet top-ups when balances drop during active usage.",
      claimType: "capability",
      confidence: "verified",
      updatedAt: "2026-07-01",
    },
  ],

  examples: [
    {
      id: "example-wallets-top-up",
      claim:
        "When a Credit Wallet hits 1,000 credits, Kribana emails a one-click top-up link or auto-charges the card on file if the customer opted in.",
      claimType: "example",
      confidence: "verified",
      source: "docs/guide/wallets",
      updatedAt: "2026-07-01",
    },
  ],

  relationships: [
    { edgeId: "rel-platform-contains-wallets" },
    { edgeId: "rel-ubb-contains-wallets" },
    { edgeId: "rel-agent-depends-on-wallets" },
    { edgeId: "rel-wallets-related-portal" },
    { edgeId: "rel-pricing-related-wallets" },
  ],

  references: ["platform", "revenue-agent", "customer-portal"],

  provenance: {
    author: "Naman Gupta",
    reviewer: "Engineering",
    updated: "2026-07-01",
    status: "published",
    version: "1.0.0",
    sources: ["docs/guide/wallets"],
    confidence: "verified",
  },

  schema: { schemaOrgType: "DefinedTerm" },

  metadata: {
    glossary: true,
    guide: false,
    docsPath: "/docs/guide/wallets",
  },
};
