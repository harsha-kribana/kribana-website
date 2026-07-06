import type { ContentNode } from "../types/node";
import type { NodeVersionSnapshot } from "../types/provenance";

/** Resolve active version — pages reference node.provenance.version by default. */
export function getActiveVersion(node: ContentNode): string {
  return node.provenance.version;
}

export function getVersionHistory(node: ContentNode): NodeVersionSnapshot[] {
  return node.versions ?? [];
}

export function findVersionSnapshot(
  node: ContentNode,
  version: string,
): NodeVersionSnapshot | undefined {
  return node.versions?.find((entry) => entry.version === version);
}
