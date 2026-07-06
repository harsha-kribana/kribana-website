import type { ContentNode } from "../types/node";
import type { OpenApiDescription } from "../types/renderer";
import { resolveText } from "../types/i18n";

/** Maps capability facts to OpenAPI-style descriptions for future SDK/API doc sync. */
export function renderOpenApiDescriptions(node: ContentNode): OpenApiDescription[] {
  return node.facts
    .filter((fact) => fact.claimType === "capability")
    .map((fact) => ({
      operationId: fact.id.replace(/[^a-zA-Z0-9]/g, "_"),
      summary: resolveText(fact.claim).slice(0, 80),
      description: resolveText(fact.claim),
    }));
}
