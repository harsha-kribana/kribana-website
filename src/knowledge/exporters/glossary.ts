import type { GlossaryExportBundle } from "../types/renderer";
import { resolveDefinition, resolveNodeName } from "../utils/filter";
import { getGlossaryNodes } from "../utils/registry";

export function exportGlossary(): GlossaryExportBundle {
  return {
    generatedAt: new Date().toISOString(),
    terms: getGlossaryNodes().map((node) => ({
      slug: node.slug,
      name: resolveNodeName(node),
      definition: resolveDefinition(node),
      aliases: node.aliases ?? [],
    })),
  };
}

export function exportGlossaryJson(): string {
  return JSON.stringify(exportGlossary(), null, 2);
}
