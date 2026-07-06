import type { ContentNode } from "../types/node";

export const metering: ContentNode = {
  id: "metering",
  type: "capability",
  slug: "metering",
  name: "Metering",
  aliases: ["usage metering", "event ingestion", "usage events"],

  canonicalDefinition:
    "Metering is the real-time ingestion and aggregation of usage events — tokens, API calls, compute seconds, or seats — that powers Usage-Based Billing on Kribana Platform.",

  summary:
    "Kribana metering accepts a single event stream, aggregates consumption per customer in real time, and feeds pricing, wallets, and entitlements.",

  facts: [
    {
      id: "fact-metering-events",
      claim:
        "Kribana metering ingests usage events with customer, event name, quantity, and an idempotency key for exactly-once ledger accuracy.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/events",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-metering-scale",
      claim:
        "Kribana metering is designed to ingest high-volume usage events without charging customers for event volume.",
      claimType: "measurement",
      confidence: "editorial",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-metering-late-events",
      claim:
        "Kribana metering folds late events up to 72 hours into the correct billing period automatically.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/events",
      updatedAt: "2026-07-01",
    },
  ],

  examples: [
    {
      id: "example-metering-token",
      claim:
        "A product sends a gpt4o.completion_tokens event with quantity 48,120 for customer acme_labs. Kribana metering aggregates it in real time and converts it to billable credits.",
      claimType: "example",
      confidence: "verified",
      source: "docs/guide/events",
      updatedAt: "2026-07-01",
    },
  ],

  relationships: [
    { edgeId: "rel-platform-contains-metering" },
    { edgeId: "rel-ubb-contains-metering" },
    { edgeId: "rel-agent-depends-on-metering" },
    { edgeId: "rel-metering-related-pricing" },
  ],

  references: ["platform", "usage-based-billing", "pricing-engine"],

  provenance: {
    author: "Naman Gupta",
    reviewer: "Engineering",
    updated: "2026-07-01",
    status: "published",
    version: "1.0.0",
    sources: ["docs/guide/events"],
    confidence: "verified",
  },

  schema: { schemaOrgType: "DefinedTerm" },

  metadata: {
    glossary: true,
    guide: false,
    docsPath: "/docs/guide/events",
  },
};
