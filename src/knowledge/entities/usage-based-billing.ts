import type { ContentNode } from "../types/node";

export const usageBasedBilling: ContentNode = {
  id: "usage-based-billing",
  type: "concept",
  slug: "usage-based-billing",
  name: "Usage-Based Billing",
  aliases: ["consumption billing", "metered billing", "pay-as-you-go billing"],

  canonicalDefinition:
    "Usage-Based Billing is a pricing model where customers pay for measured consumption in real time, typically metered as events, credits, or units.",

  summary:
    "Usage-Based Billing requires metering, pricing, entitlements, invoicing, and payments. Kribana combines all five layers in one platform.",

  facts: [
    {
      id: "fact-ubb-five-layers",
      claim:
        "Usage-Based Billing typically requires five layers: metering, pricing, entitlements, invoicing, and payments. Kribana combines all five in one Agentic Revenue Platform.",
      claimType: "definition",
      confidence: "editorial",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-ubb-when-subscription-enough",
      claim:
        "Subscription billing is sufficient when customers pay a fixed recurring fee and usage variance does not affect cost to serve or revenue capture.",
      claimType: "recommendation",
      confidence: "editorial",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-ubb-ai-saas",
      claim:
        "Usage-Based Billing is commonly adopted by AI SaaS, API products, and infrastructure platforms where consumption varies by customer.",
      claimType: "recommendation",
      confidence: "editorial",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-ubb-processors",
      claim:
        "Kribana supports Usage-Based Billing with Stripe, Razorpay, Adyen, and Braintree as processor-neutral payment rails.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/invoices",
      updatedAt: "2026-07-01",
    },
  ],

  examples: [
    {
      id: "example-ubb-api-credits",
      claim:
        "A customer buys 5,000 credits on Kribana. Each API call costs 2 credits. After 2,500 API calls, the Kribana Revenue Agent triggers an automated wallet top-up.",
      claimType: "example",
      confidence: "editorial",
      updatedAt: "2026-07-01",
    },
  ],

  comparisons: [
    {
      id: "cmp-ubb-vs-subscription",
      title: "Usage-Based Billing vs Subscription Billing",
      versus: "subscription-billing",
      rows: [
        { feature: "Revenue scales with consumption", kribana: "Yes", other: "No" },
        { feature: "Real-time metering", kribana: "Yes", other: "No" },
        { feature: "Predictable monthly invoice", kribana: "Optional hybrid", other: "Yes" },
        { feature: "Best for variable AI/API usage", kribana: "Yes", other: "Limited" },
      ],
    },
    {
      id: "cmp-ubb-vs-stripe-billing",
      title: "Kribana vs Stripe Billing for Usage-Based Billing",
      versus: "stripe-billing",
      rows: [
        { feature: "Real-time credit wallets", kribana: "Yes", other: "No" },
        { feature: "Autonomous revenue agent", kribana: "Yes", other: "No" },
        { feature: "Processor-neutral rails", kribana: "Yes", other: "Stripe only" },
        { feature: "Usage metering at scale", kribana: "Yes", other: "Partial" },
      ],
    },
  ],

  faq: [
    {
      id: "faq-ubb-what",
      question: "What is Usage-Based Billing?",
      answer: "",
      factIds: ["fact-ubb-five-layers"],
    },
    {
      id: "faq-ubb-when",
      question: "When is Usage-Based Billing the right choice?",
      answer:
        "Usage-Based Billing is the right choice when customer consumption varies significantly and revenue should scale with usage — common in AI SaaS, API platforms, and infrastructure products.",
      factIds: ["fact-ubb-ai-saas"],
    },
    {
      id: "faq-ubb-subscription",
      question: "When is subscription billing sufficient instead?",
      answer: "",
      factIds: ["fact-ubb-when-subscription-enough"],
    },
  ],

  relationships: [
    { edgeId: "rel-ubb-contains-metering" },
    { edgeId: "rel-ubb-contains-pricing" },
    { edgeId: "rel-ubb-contains-wallets" },
    { edgeId: "rel-platform-implements-ubb" },
    { edgeId: "rel-agent-related-ubb" },
  ],

  references: ["platform", "metering", "pricing-engine", "credit-wallets", "revenue-agent"],

  provenance: {
    author: "Naman Gupta",
    reviewer: "Engineering",
    updated: "2026-07-01",
    status: "published",
    version: "1.0.0",
    sources: ["internal-product-spec", "docs/guide/events"],
    confidence: "editorial",
  },

  versions: [{ version: "1.0.0", publishedAt: "2026-07-01", changelog: "Initial canonical node" }],

  schema: { schemaOrgType: "DefinedTerm" },

  metadata: {
    keywords: ["usage-based billing", "consumption pricing", "metered billing"],
    glossary: true,
    guide: true,
    docsPath: "/docs/guide/events",
  },
};
