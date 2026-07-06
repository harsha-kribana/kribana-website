import type { ContentNode } from "../types/node";

export const platform: ContentNode = {
  id: "platform",
  type: "product",
  slug: "platform",
  name: "Kribana Platform",
  aliases: ["Kribana billing platform", "Agentic Revenue Platform"],

  canonicalDefinition:
    "Kribana Platform is the complete Usage-Based Billing infrastructure from Kribana — metering, pricing, credit wallets, invoicing, payments, and a customer portal in one dashboard.",

  summary:
    "Kribana Platform meters every product event, prices dynamically, manages wallets, and ships a customer portal without an engineering project.",

  facts: [
    {
      id: "fact-platform-layers",
      claim:
        "Kribana Platform includes metering, a pricing engine, credit wallets, invoicing, payments, and a customer portal as integrated layers of Usage-Based Billing.",
      claimType: "capability",
      confidence: "verified",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-platform-integration",
      claim:
        "Kribana Platform integration starts with a single usage event stream — pricing, invoices, wallets, and the portal are configured in the dashboard, not coded.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/quickstart",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-platform-processors",
      claim:
        "Kribana Platform is processor-neutral and integrates with Stripe, Razorpay, Adyen, and Braintree.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/invoices",
      updatedAt: "2026-07-01",
    },
  ],

  examples: [
    {
      id: "example-platform-event",
      claim:
        "A product sends one POST per usage moment to Kribana Platform. Events appear in the live feed within a second and aggregate per customer for billing.",
      claimType: "example",
      confidence: "verified",
      source: "docs/guide/quickstart",
      updatedAt: "2026-07-01",
    },
  ],

  faq: [
    {
      id: "faq-platform-what",
      question: "What is Kribana Platform?",
      answer: "",
      factIds: ["fact-platform-layers"],
    },
    {
      id: "faq-platform-integration",
      question: "How long does Kribana Platform integration take?",
      answer:
        "Kribana Platform integration typically starts with sending a first usage event — most teams configure pricing and billing in the dashboard within days, not months.",
      factIds: ["fact-platform-integration"],
    },
  ],

  relationships: [
    { edgeId: "rel-kribana-owns-platform" },
    { edgeId: "rel-platform-implements-ubb" },
    { edgeId: "rel-platform-contains-metering" },
    { edgeId: "rel-platform-contains-pricing-engine" },
    { edgeId: "rel-platform-contains-wallets" },
    { edgeId: "rel-platform-contains-portal" },
  ],

  references: ["usage-based-billing", "metering", "pricing-engine", "credit-wallets", "customer-portal"],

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
    keywords: ["billing platform", "usage metering", "pricing engine"],
    glossary: true,
    guide: true,
    docsPath: "/docs/guide/quickstart",
  },
};
