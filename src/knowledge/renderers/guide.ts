import type { LocaleCode } from "../types/i18n";
import { resolveText } from "../types/i18n";
import type { ContentNode } from "../types/node";
import type { GuideView } from "../types/renderer";
import type { KnowledgeGraph } from "../utils/graph";
import {
  buildGuideBreadcrumbs,
  getGuideRelatedLinks,
} from "../utils/graph";
import { resolveDefinition, resolveNodeName, resolveSummary } from "../utils/filter";
import { renderProvenance, resolveFaqAnswer, resolveRetrievalSummary } from "./shared";

export function renderGuide(
  node: ContentNode,
  graph: KnowledgeGraph,
  locale: LocaleCode = "en",
): GuideView {
  const faq = (node.faq ?? []).map((item) => ({
    id: item.id,
    question: resolveText(item.question, locale),
    answer: resolveFaqAnswer(node, item, locale),
  }));

  return {
    slug: node.slug,
    name: resolveNodeName(node, locale),
    retrievalSummary: resolveRetrievalSummary(node, locale),
    definition: resolveDefinition(node, locale),
    summary: resolveSummary(node, locale),
    facts: node.facts,
    examples: node.examples ?? [],
    comparisons: node.comparisons ?? [],
    faq,
    related: getGuideRelatedLinks(graph, node),
    provenance: renderProvenance(node),
    breadcrumbs: buildGuideBreadcrumbs(node),
  };
}
