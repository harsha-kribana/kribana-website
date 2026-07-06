export type RelationshipType =
  | "contains"
  | "owns"
  | "depends_on"
  | "integrates_with"
  | "implements"
  | "extends"
  | "related_to"
  | "alternative_to"
  | "replaces";

/** First-class graph edge — stored centrally, never duplicated on pages. */
export type RelationshipEdge = {
  id: string;
  type: RelationshipType;
  source: string;
  target: string;
  metadata?: Record<string, string>;
};

/** Lightweight reference from a node to an edge it participates in. */
export type RelationshipRef = {
  edgeId: string;
};
