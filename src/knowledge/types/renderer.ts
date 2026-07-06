import type { Comparison, Fact, FaqItem } from "./fact";
import type { Provenance } from "./provenance";
import type { RelationshipEdge } from "./relationship";

export type BreadcrumbItem = {
  name: string;
  href: string;
};

export type RelatedLink = {
  nodeId: string;
  name: string;
  href: string;
  relationshipType: string;
};

export type ProvenanceView = {
  author?: string;
  reviewer?: string;
  updated: string;
  status: string;
  version: string;
  sources?: string[];
};

export type ResolvedFaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type GuideView = {
  slug: string;
  name: string;
  retrievalSummary: string;
  definition: string;
  summary: string;
  facts: Fact[];
  examples: Fact[];
  comparisons: Comparison[];
  faq: ResolvedFaqItem[];
  related: RelatedLink[];
  provenance: ProvenanceView;
  breadcrumbs: BreadcrumbItem[];
};

export type GlossaryView = {
  slug: string;
  name: string;
  definition: string;
  aliases: string[];
  examples: Fact[];
  related: RelatedLink[];
  relatedGuides: RelatedLink[];
  guideHref?: string;
  relatedDocs?: string;
  provenance: ProvenanceView;
  breadcrumbs: BreadcrumbItem[];
};

export type WebsiteSnippetView = {
  nodeId: string;
  name: string;
  retrievalAnchor: string;
  definition: string;
  summary: string;
  primaryFacts: Fact[];
  guideHref?: string;
  glossaryHref?: string;
  docsHref?: string;
};

export type JsonLdGraph = {
  "@context": "https://schema.org";
  "@graph": Record<string, unknown>[];
};

export type FaqSchemaView = {
  faqPage: Record<string, unknown>;
  breadcrumbs: BreadcrumbItem[];
};

export type MarkdownExport = {
  slug: string;
  title: string;
  markdown: string;
};

export type OpenApiDescription = {
  operationId: string;
  summary: string;
  description: string;
};

export type KnowledgeExportBundle = {
  generatedAt: string;
  version: string;
  entities: Array<{
    id: string;
    slug: string;
    name: string;
    type: string;
    definition: string;
    summary: string;
  }>;
};

export type GlossaryExportBundle = {
  generatedAt: string;
  terms: Array<{
    slug: string;
    name: string;
    definition: string;
    aliases: string[];
  }>;
};

export type EntitiesExportBundle = {
  generatedAt: string;
  nodes: Array<{
    id: string;
    slug: string;
    type: string;
    relationships: RelationshipEdge[];
  }>;
};
