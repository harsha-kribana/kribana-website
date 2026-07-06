import type { ContentNode } from "../types/node";
import type { MarkdownExport } from "../types/renderer";
import type { KnowledgeGraph } from "../utils/graph";
import { renderGuide } from "./guide";
import { resolveText } from "../types/i18n";

export function renderMarkdown(node: ContentNode, graph: KnowledgeGraph): MarkdownExport {
  const view = renderGuide(node, graph);
  const lines: string[] = [
    `# ${view.name}`,
    "",
    view.retrievalSummary,
    "",
    "## Definition",
    "",
    view.definition,
    "",
    "## Summary",
    "",
    view.summary,
    "",
  ];

  if (view.examples.length) {
    lines.push("## Examples", "");
    for (const example of view.examples) {
      lines.push(`- ${resolveText(example.claim)}`, "");
    }
  }

  if (view.faq.length) {
    lines.push("## FAQ", "");
    for (const item of view.faq) {
      lines.push(`### ${item.question}`, "", item.answer, "");
    }
  }

  lines.push(
    "---",
    "",
    `Updated: ${view.provenance.updated}`,
    `Version: ${view.provenance.version}`,
    `Status: ${view.provenance.status}`,
  );

  return {
    slug: node.slug,
    title: view.name,
    markdown: lines.join("\n"),
  };
}
