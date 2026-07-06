/** Lifecycle states for knowledge objects. Archived nodes stay in git but drop from sitemap/exports. */
export type LifecycleStatus = "draft" | "reviewed" | "published" | "deprecated" | "archived";

/** How strongly a fact should be treated when rendering or exporting. */
export type ConfidenceLevel =
  | "verified"
  | "measured"
  | "derived"
  | "editorial"
  | "opinion"
  | "planned"
  | "deprecated";

export type Provenance = {
  author?: string;
  reviewer?: string;
  updated: string;
  status: LifecycleStatus;
  version: string;
  sources?: string[];
  confidence?: ConfidenceLevel;
};

export type NodeVersionSnapshot = {
  version: string;
  publishedAt: string;
  changelog?: string;
};
