import type { ContentNode } from "../types/node";
import type { Comparison } from "../types/fact";
import { resolveText } from "../types/i18n";

export function renderComparisons(node: ContentNode): Comparison[] {
  return node.comparisons ?? [];
}

export function renderComparisonTable(comparison: Comparison) {
  return {
    id: comparison.id,
    title: resolveText(comparison.title),
    versus: comparison.versus,
    rows: comparison.rows.map((row) => ({
      feature: resolveText(row.feature),
      kribana: resolveText(row.kribana),
      other: resolveText(row.other),
    })),
  };
}
