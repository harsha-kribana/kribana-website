import { SITE_NAME, SITE_URL } from "@/lib/seo";
import { knowledgePaths } from "../utils/paths";
import { getGuideNodes, getGlossaryNodes, getPublishedNodes } from "../utils/registry";
import { resolveDefinition, resolveNodeName } from "../utils/filter";
import { getGuidePath, getGlossaryPath } from "../utils/paths";

/**
 * llms.txt — machine-oriented site map for AI crawlers.
 * Generated from canonical nodes, not hand-maintained.
 */
export function exportLlmsTxt(): string {
  const guides = getGuideNodes();
  const glossary = getGlossaryNodes();
  const nodes = getPublishedNodes();

  const lines: string[] = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_NAME} is the agentic revenue platform for Usage-Based Billing.`,
    "",
    `Canonical site: ${SITE_URL}`,
    "",
    "## Knowledge exports",
    "",
    `- ${SITE_URL}${knowledgePaths.knowledgeJson}`,
    `- ${SITE_URL}${knowledgePaths.entitiesJson}`,
    `- ${SITE_URL}${knowledgePaths.glossaryJson}`,
    "",
    "## Guides",
    "",
  ];

  for (const node of guides) {
    lines.push(
      `- [${resolveNodeName(node)}](${SITE_URL}${getGuidePath(node)}): ${resolveDefinition(node).slice(0, 120)}…`,
    );
  }

  lines.push("", "## Glossary", "");

  for (const node of glossary) {
    lines.push(`- [${resolveNodeName(node)}](${SITE_URL}${getGlossaryPath(node)})`);
  }

  lines.push("", "## Entities", "");

  for (const node of nodes) {
    lines.push(`- ${node.id} (${node.type}): ${resolveNodeName(node)}`);
  }

  lines.push("");
  return lines.join("\n");
}
