import type { LocaleCode } from "../types/i18n";
import type { ContentNode } from "../types/node";
import type { WebsiteSnippetView } from "../types/renderer";
import { resolveDefinition, resolveNodeName, resolveSummary } from "../utils/filter";
import { getDocsPath, getGlossaryPath, getGuidePath } from "../utils/paths";
import { resolveRetrievalSummary } from "./shared";

export function renderWebsiteSnippet(
  node: ContentNode,
  locale: LocaleCode = "en",
): WebsiteSnippetView {
  const primaryFacts = node.facts
    .filter((fact) => fact.confidence !== "deprecated" && fact.confidence !== "planned")
    .slice(0, 3);

  return {
    nodeId: node.id,
    name: resolveNodeName(node, locale),
    retrievalAnchor: resolveRetrievalSummary(node, locale),
    definition: resolveDefinition(node, locale),
    summary: resolveSummary(node, locale),
    primaryFacts,
    guideHref: node.metadata?.guide ? getGuidePath(node) : undefined,
    glossaryHref: node.metadata?.glossary !== false ? getGlossaryPath(node) : undefined,
    docsHref: getDocsPath(node),
  };
}
