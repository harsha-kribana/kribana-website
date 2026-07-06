import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import type { ContentNode } from "../types/node";
import type { GuideView, GlossaryView } from "../types/renderer";
import { resolveSummary } from "../utils/filter";
import { getGlossaryPath, getGuidePath } from "../utils/paths";

export function renderGuideMetadata(node: ContentNode): Metadata {
  return createPageMetadata({
    title: `${typeof node.name === "string" ? node.name : node.name.default} — Guide`,
    description: resolveSummary(node),
    path: getGuidePath(node),
    keywords: node.metadata?.keywords,
  });
}

export function renderGlossaryMetadata(node: ContentNode): Metadata {
  return createPageMetadata({
    title: `${typeof node.name === "string" ? node.name : node.name.default} — Glossary`,
    description: resolveSummary(node),
    path: getGlossaryPath(node),
    keywords: node.metadata?.keywords,
  });
}

/** Metadata from rendered view — avoids re-fetching node */
export function metadataFromGuideView(node: ContentNode, view: GuideView): Metadata {
  return createPageMetadata({
    title: `${view.name} — Guide`,
    description: view.summary,
    path: getGuidePath(node),
    keywords: node.metadata?.keywords,
  });
}

export function metadataFromGlossaryView(node: ContentNode, view: GlossaryView): Metadata {
  return createPageMetadata({
    title: `${view.name} — Glossary`,
    description: view.definition,
    path: getGlossaryPath(node),
    keywords: node.metadata?.keywords,
  });
}
