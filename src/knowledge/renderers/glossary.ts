import type { LocaleCode } from "../types/i18n";
import type { ContentNode } from "../types/node";
import type { GlossaryView } from "../types/renderer";
import type { KnowledgeGraph } from "../utils/graph";
import {
  buildGlossaryBreadcrumbs,
  getGlossaryRelatedLinks,
  getRelatedGuides,
} from "../utils/graph";
import { resolveDefinition, resolveNodeName } from "../utils/filter";
import { getDocsPath, getGuidePath } from "../utils/paths";
import { renderProvenance } from "./shared";

export function renderGlossary(
  node: ContentNode,
  graph: KnowledgeGraph,
  locale: LocaleCode = "en",
): GlossaryView {
  return {
    slug: node.slug,
    name: resolveNodeName(node, locale),
    definition: resolveDefinition(node, locale),
    aliases: node.aliases ?? [],
    examples: node.examples ?? [],
    related: getGlossaryRelatedLinks(graph, node),
    relatedGuides: getRelatedGuides(graph, node),
    guideHref: node.metadata?.guide ? getGuidePath(node) : undefined,
    relatedDocs: getDocsPath(node),
    provenance: renderProvenance(node),
    breadcrumbs: buildGlossaryBreadcrumbs(node),
  };
}
