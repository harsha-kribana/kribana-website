import { SITE_NAME, SITE_URL } from "@/lib/seo";
import type { KnowledgeExportBundle } from "../types/renderer";
import { resolveDefinition, resolveNodeName, resolveSummary } from "../utils/filter";
import { getPublishedNodes } from "../utils/registry";

export function exportKnowledge(): KnowledgeExportBundle {
  const nodes = getPublishedNodes();

  return {
    generatedAt: new Date().toISOString(),
    version: "1.0.0",
    entities: nodes.map((node) => ({
      id: node.id,
      slug: node.slug,
      name: resolveNodeName(node),
      type: node.type,
      definition: resolveDefinition(node),
      summary: resolveSummary(node),
    })),
  };
}

export function exportKnowledgeJson(): string {
  return JSON.stringify(exportKnowledge(), null, 2);
}
