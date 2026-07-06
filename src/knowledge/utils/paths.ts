import type { ContentNode } from "../types/node";

/** URL paths derived from node slugs — never hardcode internal knowledge links elsewhere. */
export const knowledgePaths = {
  guide: (slug: string) => `/guides/${slug}`,
  glossary: (slug: string) => `/glossary/${slug}`,
  guidesIndex: "/guides",
  glossaryIndex: "/glossary",
  knowledgeJson: "/knowledge.json",
  entitiesJson: "/entities.json",
  glossaryJson: "/glossary.json",
  llmsTxt: "/llms.txt",
} as const;

export function getGuidePath(node: ContentNode): string {
  return knowledgePaths.guide(node.slug);
}

export function getGlossaryPath(node: ContentNode): string {
  return knowledgePaths.glossary(node.slug);
}

export function getDocsPath(node: ContentNode): string | undefined {
  return node.metadata?.docsPath;
}
