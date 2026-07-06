import { resolveText, type LocaleCode } from "../types/i18n";
import type { ContentNode } from "../types/node";
import type { FaqItem } from "../types/fact";
import type { ProvenanceView } from "../types/renderer";
import { getFactById, resolveDefinition } from "../utils/filter";

export function renderProvenance(node: ContentNode): ProvenanceView {
  return {
    author: node.provenance.author,
    reviewer: node.provenance.reviewer,
    updated: node.provenance.updated,
    status: node.provenance.status,
    version: node.provenance.version,
    sources: node.provenance.sources,
  };
}

export function resolveFaqAnswer(
  node: ContentNode,
  item: FaqItem,
  locale: LocaleCode = "en",
): string {
  const direct = resolveText(item.answer, locale);
  if (direct.trim()) return direct;

  if (item.factIds?.length) {
    const parts = item.factIds
      .map((id) => getFactById(node, id))
      .filter(Boolean)
      .map((fact) => resolveText(fact!.claim, locale));
    if (parts.length) return parts.join(" ");
  }

  return resolveDefinition(node, locale);
}

export function resolveRetrievalSummary(node: ContentNode, locale: LocaleCode = "en"): string {
  const definitionFact = node.facts.find((fact) => fact.claimType === "definition");
  if (definitionFact) return resolveText(definitionFact.claim, locale);
  return resolveDefinition(node, locale);
}
