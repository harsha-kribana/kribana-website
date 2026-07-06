import type { Comparison, Fact, FaqItem } from "./fact";
import type { LocalizedText } from "./i18n";
import type { NodeVersionSnapshot, Provenance } from "./provenance";
import type { RelationshipRef } from "./relationship";

export type EntityType =
  | "organization"
  | "product"
  | "concept"
  | "integration"
  | "policy"
  | "person"
  | "capability";

export type NodeMetadata = {
  keywords?: string[];
  /** When true, node gets a /glossary/[slug] page */
  glossary?: boolean;
  /** When true, node gets a /guides/[slug] page */
  guide?: boolean;
  /** Docs path for primary-source linking (implementation layer) */
  docsPath?: string;
};

export type SchemaHints = {
  schemaOrgType?: string;
  additionalType?: string;
};

/**
 * Canonical knowledge object. One entity = one file = one ContentNode.
 * Pages and exporters are views; this is the source of truth.
 */
export type ContentNode = {
  id: string;
  type: EntityType;
  slug: string;
  name: LocalizedText | string;
  aliases?: string[];

  canonicalDefinition: LocalizedText | string;
  summary: LocalizedText | string;

  facts: Fact[];
  examples?: Fact[];
  comparisons?: Comparison[];
  faq?: FaqItem[];

  /** References to edges in relationships/edges.ts */
  relationships: RelationshipRef[];

  /** Other node ids or fact ids this node cites */
  references?: string[];

  provenance: Provenance;
  versions?: NodeVersionSnapshot[];

  schema?: SchemaHints;
  metadata?: NodeMetadata;
};
