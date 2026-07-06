import { SITE_URL } from "@/lib/seo";
import type { ContentNode } from "../types/node";
import type { FaqSchemaView } from "../types/renderer";
import type { KnowledgeGraph } from "../utils/graph";
import { buildGuideBreadcrumbs } from "../utils/graph";
import { resolveNodeName } from "../utils/filter";
import { getGuidePath } from "../utils/paths";
import { resolveFaqAnswer } from "./shared";

export function renderFaqSchema(
  node: ContentNode,
  graph: KnowledgeGraph,
): FaqSchemaView | null {
  if (!node.faq?.length) return null;

  const pageUrl = `${SITE_URL}${getGuidePath(node)}`;
  const breadcrumbs = buildGuideBreadcrumbs(node);

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: node.faq.map((item) => ({
      "@type": "Question",
      name: typeof item.question === "string" ? item.question : item.question.default,
      acceptedAnswer: {
        "@type": "Answer",
        text: resolveFaqAnswer(node, item),
      },
    })),
    isPartOf: {
      "@type": "WebPage",
      "@id": pageUrl,
      name: resolveNodeName(node),
      url: pageUrl,
    },
  };

  return { faqPage, breadcrumbs };
}

/** @deprecated Use renderFaqSchema — kept for renderer index compatibility */
export function renderFaq(node: ContentNode, graph: KnowledgeGraph) {
  return renderFaqSchema(node, graph);
}
