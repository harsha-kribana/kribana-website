import { SITE_URL, SITE_NAME } from "@/lib/seo";
import type { ContentNode } from "../types/node";
import type { JsonLdGraph } from "../types/renderer";
import type { KnowledgeGraph } from "../utils/graph";
import { getRelatedNodes } from "../utils/graph";
import { resolveDefinition, resolveNodeName, resolveSummary } from "../utils/filter";
import { getGlossaryPath, getGuidePath } from "../utils/paths";
import { renderFaqSchema } from "./faq";

function nodeUrl(path: string): string {
  return `${SITE_URL}${path}`;
}

function mapSchemaType(node: ContentNode): string {
  return node.schema?.schemaOrgType ?? "Thing";
}

function buildDefinedTerm(node: ContentNode) {
  return {
    "@type": "DefinedTerm",
    "@id": nodeUrl(getGlossaryPath(node)),
    name: resolveNodeName(node),
    description: resolveDefinition(node),
    inDefinedTermSet: nodeUrl("/glossary"),
  };
}

function buildProduct(node: ContentNode) {
  return {
    "@type": node.schema?.additionalType === "Product" ? ["Product", "SoftwareApplication"] : "SoftwareApplication",
    "@id": nodeUrl(node.metadata?.guide ? getGuidePath(node) : `/platform`),
    name: resolveNodeName(node),
    description: resolveDefinition(node),
    applicationCategory: "BusinessApplication",
    operatingSystem: "Cloud",
    provider: { "@id": nodeUrl("/") + "#organization" },
  };
}

function buildOrganization(kribanaNode: ContentNode | undefined) {
  if (!kribanaNode) {
    return {
      "@type": "Organization",
      "@id": nodeUrl("/") + "#organization",
      name: SITE_NAME,
      url: SITE_URL,
    };
  }

  return {
    "@type": "Organization",
    "@id": nodeUrl("/") + "#organization",
    name: resolveNodeName(kribanaNode),
    url: SITE_URL,
    logo: `${SITE_URL}/icon.svg`,
    email: "hello@kribana.com",
    description: resolveDefinition(kribanaNode),
    sameAs: [] as string[],
  };
}

function buildWebSite(kribanaNode: ContentNode | undefined) {
  return {
    "@type": "WebSite",
    "@id": nodeUrl("/") + "#website",
    name: SITE_NAME,
    url: SITE_URL,
    description: kribanaNode ? resolveSummary(kribanaNode) : undefined,
    publisher: { "@id": nodeUrl("/") + "#organization" },
  };
}

function buildArticle(node: ContentNode) {
  return {
    "@type": "Article",
    "@id": nodeUrl(getGuidePath(node)),
    headline: resolveNodeName(node),
    description: resolveSummary(node),
    author: {
      "@type": "Organization",
      name: SITE_NAME,
    },
    publisher: { "@id": nodeUrl("/") + "#organization" },
    dateModified: node.provenance.updated,
    mainEntityOfPage: nodeUrl(getGuidePath(node)),
  };
}

function buildBreadcrumbList(items: Array<{ name: string; href: string }>) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: nodeUrl(item.href),
    })),
  };
}

function buildCollectionPage(name: string, path: string, description: string) {
  return {
    "@type": "CollectionPage",
    "@id": nodeUrl(path),
    name,
    description,
    url: nodeUrl(path),
    isPartOf: { "@id": nodeUrl("/") + "#website" },
  };
}

export function renderNodeJsonLd(
  node: ContentNode,
  graph: KnowledgeGraph,
  breadcrumbs?: Array<{ name: string; href: string }>,
): JsonLdGraph {
  const graphNodes: Record<string, unknown>[] = [];
  const kribana = graph.nodesById.get("kribana");

  graphNodes.push(buildOrganization(kribana));
  graphNodes.push(buildWebSite(kribana));

  const schemaType = mapSchemaType(node);

  if (schemaType === "DefinedTerm" || node.metadata?.glossary) {
    graphNodes.push(buildDefinedTerm(node));
  }

  if (node.type === "product" || schemaType === "SoftwareApplication") {
    graphNodes.push(buildProduct(node));
  }

  if (node.metadata?.guide) {
    graphNodes.push(buildArticle(node));
    const faq = renderFaqSchema(node, graph);
    if (faq) graphNodes.push(faq.faqPage);
  }

  graphNodes.push({
    "@type": "WebPage",
    "@id": nodeUrl(node.metadata?.guide ? getGuidePath(node) : getGlossaryPath(node)),
    name: resolveNodeName(node),
    description: resolveSummary(node),
    isPartOf: { "@id": nodeUrl("/") + "#website" },
  });

  if (breadcrumbs?.length) {
    graphNodes.push(buildBreadcrumbList(breadcrumbs));
  }

  // Related entities from graph edges
  for (const { node: related, edge } of getRelatedNodes(graph, node.id)) {
    graphNodes.push({
      "@type": "WebPage",
      name: resolveNodeName(related),
      url: nodeUrl(
        related.metadata?.guide ? getGuidePath(related) : getGlossaryPath(related),
      ),
      description: `${edge.type}: ${resolveNodeName(related)}`,
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graphNodes,
  };
}

export function renderSiteJsonLd(graph: KnowledgeGraph): JsonLdGraph {
  const kribana = graph.nodesById.get("kribana");
  return {
    "@context": "https://schema.org",
    "@graph": [buildOrganization(kribana), buildWebSite(kribana)],
  };
}

export function renderGlossaryIndexJsonLd(termCount: number): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSite(undefined),
      buildCollectionPage(
        "Kribana Glossary",
        "/glossary",
        `Canonical definitions for ${termCount} Usage-Based Billing and revenue concepts.`,
      ),
    ],
  };
}

export function renderGuidesIndexJsonLd(guideCount: number): JsonLdGraph {
  return {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSite(undefined),
      buildCollectionPage(
        "Kribana Guides",
        "/guides",
        `${guideCount} in-depth guides on Usage-Based Billing and the Kribana platform.`,
      ),
    ],
  };
}

/** Alias for jsonld.ts consumer naming */
export const renderJsonLd = renderNodeJsonLd;
