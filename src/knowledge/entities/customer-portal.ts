import type { ContentNode } from "../types/node";

export const customerPortal: ContentNode = {
  id: "customer-portal",
  type: "capability",
  slug: "customer-portal",
  name: "Customer Portal",
  aliases: ["billing portal", "customer billing portal", "self-serve billing"],

  canonicalDefinition:
    "The Kribana Customer Portal is a branded self-serve billing surface — checkout, plan changes, wallet top-ups, payment methods, and invoice history — shipped finished on Kribana Platform.",

  summary:
    "Kribana Customer Portal gives end customers a complete billing UI without custom page development.",

  facts: [
    {
      id: "fact-portal-scope",
      claim:
        "Kribana Customer Portal includes checkout, plan changes, credit top-ups, payment method management, and invoice history out of the box.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/portal",
      updatedAt: "2026-07-01",
    },
    {
      id: "fact-portal-branding",
      claim:
        "Kribana Customer Portal is white-labeled — operators brand it in the dashboard while Kribana runs billing underneath.",
      claimType: "capability",
      confidence: "verified",
      source: "docs/guide/portal",
      updatedAt: "2026-07-01",
    },
  ],

  relationships: [
    { edgeId: "rel-platform-contains-portal" },
    { edgeId: "rel-wallets-related-portal" },
  ],

  references: ["platform", "credit-wallets"],

  provenance: {
    author: "Naman Gupta",
    reviewer: "Engineering",
    updated: "2026-07-01",
    status: "published",
    version: "1.0.0",
    sources: ["docs/guide/portal"],
    confidence: "verified",
  },

  schema: { schemaOrgType: "DefinedTerm" },

  metadata: {
    glossary: true,
    guide: false,
    docsPath: "/docs/guide/portal",
  },
};
