import type { ContentNode } from "../types/node";
import type { RelationshipEdge, RelationshipType } from "../types/relationship";
import type { BreadcrumbItem, RelatedLink } from "../types/renderer";
import { resolveNodeName } from "./filter";
import { getGlossaryPath, getGuidePath, knowledgePaths } from "./paths";

export type KnowledgeGraph = {
  nodesById: Map<string, ContentNode>;
  edgesById: Map<string, RelationshipEdge>;
  outgoing: Map<string, RelationshipEdge[]>;
  incoming: Map<string, RelationshipEdge[]>;
};

export function buildGraph(nodes: ContentNode[], edges: RelationshipEdge[]): KnowledgeGraph {
  const nodesById = new Map(nodes.map((node) => [node.id, node]));
  const edgesById = new Map(edges.map((edge) => [edge.id, edge]));
  const outgoing = new Map<string, RelationshipEdge[]>();
  const incoming = new Map<string, RelationshipEdge[]>();

  for (const edge of edges) {
    if (!outgoing.has(edge.source)) outgoing.set(edge.source, []);
    if (!incoming.has(edge.target)) incoming.set(edge.target, []);
    outgoing.get(edge.source)!.push(edge);
    incoming.get(edge.target)!.push(edge);
  }

  return { nodesById, edgesById, outgoing, incoming };
}

export function getEdgesForNode(graph: KnowledgeGraph, nodeId: string): RelationshipEdge[] {
  const outgoing = graph.outgoing.get(nodeId) ?? [];
  const incoming = (graph.incoming.get(nodeId) ?? []).map((edge) => edge);
  const seen = new Set<string>();
  return [...outgoing, ...incoming].filter((edge) => {
    if (seen.has(edge.id)) return false;
    seen.add(edge.id);
    return edge.source === nodeId || edge.target === nodeId;
  });
}

export function getRelatedNodes(
  graph: KnowledgeGraph,
  nodeId: string,
  types?: RelationshipType[],
): Array<{ node: ContentNode; edge: RelationshipEdge }> {
  const edges = getEdgesForNode(graph, nodeId).filter((edge) =>
    types ? types.includes(edge.type) : true,
  );

  const related: Array<{ node: ContentNode; edge: RelationshipEdge }> = [];

  for (const edge of edges) {
    const otherId = edge.source === nodeId ? edge.target : edge.source;
    const node = graph.nodesById.get(otherId);
    if (node) related.push({ node, edge });
  }

  return related;
}

export function toRelatedLinks(
  graph: KnowledgeGraph,
  nodeId: string,
  types?: RelationshipType[],
): RelatedLink[] {
  return getRelatedNodes(graph, nodeId, types).map(({ node, edge }) => ({
    nodeId: node.id,
    name: resolveNodeName(node),
    href: node.metadata?.guide ? getGuidePath(node) : getGlossaryPath(node),
    relationshipType: edge.type,
  }));
}

export function getGuideRelatedLinks(graph: KnowledgeGraph, node: ContentNode): RelatedLink[] {
  return toRelatedLinks(graph, node.id);
}

export function getGlossaryRelatedLinks(graph: KnowledgeGraph, node: ContentNode): RelatedLink[] {
  return toRelatedLinks(graph, node.id, ["related_to", "contains", "implements", "depends_on"]);
}

export function getRelatedGuides(graph: KnowledgeGraph, node: ContentNode): RelatedLink[] {
  return getRelatedNodes(graph, node.id)
    .filter(({ node: related }) => related.metadata?.guide === true)
    .map(({ node: related, edge }) => ({
      nodeId: related.id,
      name: resolveNodeName(related),
      href: getGuidePath(related),
      relationshipType: edge.type,
    }));
}

export function buildGuideBreadcrumbs(node: ContentNode): BreadcrumbItem[] {
  return [
    { name: "Home", href: "/" },
    { name: "Guides", href: knowledgePaths.guidesIndex },
    { name: resolveNodeName(node), href: getGuidePath(node) },
  ];
}

export function buildGlossaryBreadcrumbs(node: ContentNode): BreadcrumbItem[] {
  return [
    { name: "Home", href: "/" },
    { name: "Glossary", href: knowledgePaths.glossaryIndex },
    { name: resolveNodeName(node), href: getGlossaryPath(node) },
  ];
}

export function validateGraph(graph: KnowledgeGraph): string[] {
  const errors: string[] = [];

  for (const edge of graph.edgesById.values()) {
    if (!graph.nodesById.has(edge.source)) {
      errors.push(`Edge ${edge.id} references missing source: ${edge.source}`);
    }
    if (!graph.nodesById.has(edge.target)) {
      errors.push(`Edge ${edge.id} references missing target: ${edge.target}`);
    }
  }

  for (const node of graph.nodesById.values()) {
    for (const ref of node.relationships) {
      if (!graph.edgesById.has(ref.edgeId)) {
        errors.push(`Node ${node.id} references missing edge: ${ref.edgeId}`);
      }
    }
  }

  return errors;
}
