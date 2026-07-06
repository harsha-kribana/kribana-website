import type { RelationshipEdge } from "../types/relationship";

/**
 * Central relationship store — sole source of truth for graph edges.
 * Nodes reference edges by id via `relationships: [{ edgeId }]`.
 */
export const relationships: RelationshipEdge[] = [
  // Organization
  {
    id: "rel-kribana-owns-platform",
    type: "owns",
    source: "kribana",
    target: "platform",
  },
  {
    id: "rel-kribana-owns-revenue-agent",
    type: "owns",
    source: "kribana",
    target: "revenue-agent",
  },

  // Platform composition
  {
    id: "rel-platform-implements-ubb",
    type: "implements",
    source: "platform",
    target: "usage-based-billing",
  },
  {
    id: "rel-platform-contains-metering",
    type: "contains",
    source: "platform",
    target: "metering",
    metadata: { layer: "1" },
  },
  {
    id: "rel-platform-contains-pricing-engine",
    type: "contains",
    source: "platform",
    target: "pricing-engine",
    metadata: { layer: "2" },
  },
  {
    id: "rel-platform-contains-wallets",
    type: "contains",
    source: "platform",
    target: "credit-wallets",
    metadata: { layer: "3" },
  },
  {
    id: "rel-platform-contains-portal",
    type: "contains",
    source: "platform",
    target: "customer-portal",
    metadata: { layer: "4" },
  },

  // Usage-based billing layers
  {
    id: "rel-ubb-contains-metering",
    type: "contains",
    source: "usage-based-billing",
    target: "metering",
    metadata: { layer: "metering" },
  },
  {
    id: "rel-ubb-contains-pricing",
    type: "contains",
    source: "usage-based-billing",
    target: "pricing-engine",
    metadata: { layer: "pricing" },
  },
  {
    id: "rel-ubb-contains-wallets",
    type: "contains",
    source: "usage-based-billing",
    target: "credit-wallets",
    metadata: { layer: "wallets" },
  },

  // Revenue agent
  {
    id: "rel-agent-depends-on-platform",
    type: "depends_on",
    source: "revenue-agent",
    target: "platform",
  },
  {
    id: "rel-agent-depends-on-metering",
    type: "depends_on",
    source: "revenue-agent",
    target: "metering",
  },
  {
    id: "rel-agent-depends-on-wallets",
    type: "depends_on",
    source: "revenue-agent",
    target: "credit-wallets",
  },
  {
    id: "rel-agent-related-ubb",
    type: "related_to",
    source: "revenue-agent",
    target: "usage-based-billing",
  },

  // Cross-concept relations
  {
    id: "rel-metering-related-pricing",
    type: "related_to",
    source: "metering",
    target: "pricing-engine",
  },
  {
    id: "rel-wallets-related-portal",
    type: "related_to",
    source: "credit-wallets",
    target: "customer-portal",
  },
  {
    id: "rel-pricing-related-wallets",
    type: "related_to",
    source: "pricing-engine",
    target: "credit-wallets",
  },
];

export const relationshipIds = relationships.map((edge) => edge.id);
