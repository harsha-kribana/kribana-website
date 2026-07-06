import { kribana } from "../entities/kribana";
import { customerPortal } from "../entities/customer-portal";
import { creditWallets } from "../entities/wallet";
import { metering } from "../entities/metering";
import { platform } from "../entities/platform";
import { pricingEngine } from "../entities/pricing-engine";
import { revenueAgent } from "../entities/revenue-agent";
import { usageBasedBilling } from "../entities/usage-based-billing";
import { relationships } from "../relationships/edges";
import { buildGraph, validateGraph, type KnowledgeGraph } from "./graph";
import type { ContentNode } from "../types/node";
import type { RelationshipEdge } from "../types/relationship";
import {
  filterGlossaryNodes,
  filterGuideNodes,
  isPublished,
} from "./filter";

/** Static entity registry — tree-shaken per import site when using named getters. */
const ALL_NODES: ContentNode[] = [
  kribana,
  usageBasedBilling,
  platform,
  revenueAgent,
  metering,
  creditWallets,
  pricingEngine,
  customerPortal,
];

let cachedGraph: KnowledgeGraph | null = null;

function getGraph(): KnowledgeGraph {
  if (!cachedGraph) {
    cachedGraph = buildGraph(ALL_NODES, relationships);
    if (process.env.NODE_ENV !== "production") {
      const errors = validateGraph(cachedGraph);
      if (errors.length > 0) {
        console.warn("[knowledge] Graph validation warnings:", errors);
      }
    }
  }
  return cachedGraph;
}

export function getAllNodes(): readonly ContentNode[] {
  return ALL_NODES;
}

export function getPublishedNodes(): ContentNode[] {
  return ALL_NODES.filter(isPublished);
}

export function getNodeById(id: string): ContentNode | undefined {
  return getGraph().nodesById.get(id);
}

export function getNodeBySlug(slug: string): ContentNode | undefined {
  return ALL_NODES.find((node) => node.slug === slug);
}

export function getGlossaryNodes(): ContentNode[] {
  return filterGlossaryNodes(ALL_NODES);
}

export function getGuideNodes(): ContentNode[] {
  return filterGuideNodes(ALL_NODES);
}

export function getGuideSlugs(): string[] {
  return getGuideNodes().map((node) => node.slug);
}

export function getGlossarySlugs(): string[] {
  return getGlossaryNodes().map((node) => node.slug);
}

export function getRelationships(): readonly RelationshipEdge[] {
  return relationships;
}

export function getKnowledgeGraph(): KnowledgeGraph {
  return getGraph();
}
