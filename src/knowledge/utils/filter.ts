import type { LocaleCode } from "../types/i18n";
import { resolveText } from "../types/i18n";
import type { ContentNode } from "../types/node";
import type { LifecycleStatus } from "../types/provenance";

export function isPublished(node: ContentNode): boolean {
  return node.provenance.status === "published";
}

export function isPublicNode(node: ContentNode): boolean {
  return node.provenance.status === "published" || node.provenance.status === "deprecated";
}

export function filterByStatus(nodes: ContentNode[], statuses: LifecycleStatus[]): ContentNode[] {
  return nodes.filter((node) => statuses.includes(node.provenance.status));
}

export function filterGlossaryNodes(nodes: ContentNode[]): ContentNode[] {
  return nodes.filter((node) => isPublished(node) && node.metadata?.glossary !== false);
}

export function filterGuideNodes(nodes: ContentNode[]): ContentNode[] {
  return nodes.filter((node) => isPublished(node) && node.metadata?.guide === true);
}

export function getFactById(node: ContentNode, factId: string) {
  return [...node.facts, ...(node.examples ?? [])].find((fact) => fact.id === factId);
}

export function resolveNodeName(node: ContentNode, locale: LocaleCode = "en"): string {
  return resolveText(node.name, locale);
}

export function resolveDefinition(node: ContentNode, locale: LocaleCode = "en"): string {
  return resolveText(node.canonicalDefinition, locale);
}

export function resolveSummary(node: ContentNode, locale: LocaleCode = "en"): string {
  return resolveText(node.summary, locale);
}
