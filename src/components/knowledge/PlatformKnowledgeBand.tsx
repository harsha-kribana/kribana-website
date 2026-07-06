import Link from "next/link";
import { renderWebsiteSnippet } from "@/knowledge/renderers/website";
import { getNodeById } from "@/knowledge/utils/registry";
import { SectionContainer, SectionShell } from "@/components/shared";

/**
 * Thin commercial layer — composes canonical knowledge into /platform
 * without duplicating definitions in the hero component.
 */
export default function PlatformKnowledgeBand() {
  const node = getNodeById("platform");
  if (!node) return null;

  const snippet = renderWebsiteSnippet(node);

  return (
    <SectionShell variant="soft" padding="compact" className="border-b border-border">
      <SectionContainer className="mx-auto max-w-[900px]">
        <p className="m-0 text-sm font-medium text-ink kb-body">{snippet.retrievalAnchor}</p>
        <p className="mt-3 mb-4 text-sm text-text-secondary kb-body-loose">{snippet.summary}</p>
        <div className="flex flex-wrap gap-4 text-sm">
          {snippet.guideHref ? (
            <Link href={snippet.guideHref} className="font-semibold text-primary-active no-underline">
              Read the platform guide →
            </Link>
          ) : null}
          {snippet.glossaryHref ? (
            <Link href={snippet.glossaryHref} className="font-semibold text-primary-active no-underline">
              Glossary: {snippet.name} →
            </Link>
          ) : null}
          {snippet.docsHref ? (
            <Link href={snippet.docsHref} className="font-semibold text-text-secondary no-underline">
              API docs →
            </Link>
          ) : null}
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
