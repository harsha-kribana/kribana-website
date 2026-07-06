import { getPublishedNodes } from "../utils/registry";
import { renderOpenApiDescriptions } from "../renderers/api";

/** Aggregates OpenAPI-style descriptions from all published nodes. */
export function exportOpenApiDescriptions() {
  const nodes = getPublishedNodes();
  return nodes.flatMap((node) =>
    renderOpenApiDescriptions(node).map((entry) => ({
      ...entry,
      entityId: node.id,
      entitySlug: node.slug,
    })),
  );
}

export function exportOpenApiDescriptionsJson(): string {
  return JSON.stringify(
    { generatedAt: new Date().toISOString(), descriptions: exportOpenApiDescriptions() },
    null,
    2,
  );
}
