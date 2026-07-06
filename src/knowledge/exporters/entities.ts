import type { EntitiesExportBundle } from "../types/renderer";
import { getKnowledgeGraph, getPublishedNodes } from "../utils/registry";
import { getEdgesForNode } from "../utils/graph";

export function exportEntities(): EntitiesExportBundle {
  const graph = getKnowledgeGraph();
  const nodes = getPublishedNodes();

  return {
    generatedAt: new Date().toISOString(),
    nodes: nodes.map((node) => ({
      id: node.id,
      slug: node.slug,
      type: node.type,
      relationships: getEdgesForNode(graph, node.id),
    })),
  };
}

export function exportEntitiesJson(): string {
  return JSON.stringify(exportEntities(), null, 2);
}
