import Link from "next/link";
import { resolveText } from "@/knowledge/types";
import type { GlossaryView } from "@/knowledge/types";
import KnowledgeBreadcrumbs from "./KnowledgeBreadcrumbs";
import KnowledgeProvenance from "./KnowledgeProvenance";
import KnowledgeRelatedLinks from "./KnowledgeRelatedLinks";

export default function GlossaryPageContent({ view }: { view: GlossaryView }) {
  return (
    <article className="mx-auto w-full max-w-[820px] py-10 md:py-14">
      <KnowledgeBreadcrumbs items={view.breadcrumbs} />

      <header className="mb-8 flex flex-col gap-4">
        <span className="kb-eyebrow">Glossary</span>
        <h1 className="m-0 text-[32px] font-extrabold kb-heading-tight md:text-[44px]">{view.name}</h1>
      </header>

      <section className="mb-8">
        <h2 className="m-0 mb-3 text-lg font-bold text-ink">Definition</h2>
        <p className="m-0 text-base text-text-secondary kb-body-loose">{view.definition}</p>
      </section>

      {view.aliases.length > 0 ? (
        <section className="mb-8">
          <h2 className="m-0 mb-3 text-lg font-bold text-ink">Also known as</h2>
          <ul className="m-0 flex flex-wrap gap-2 p-0 list-none">
            {view.aliases.map((alias) => (
              <li
                key={alias}
                className="rounded-full border border-border bg-surface-soft px-3 py-1 text-xs text-text-secondary"
              >
                {alias}
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-text-muted">
            Canonical term: <strong>{view.name}</strong>. Use this phrase in product and documentation copy.
          </p>
        </section>
      ) : null}

      {view.examples.length > 0 ? (
        <section className="mb-8">
          <h2 className="m-0 mb-3 text-lg font-bold text-ink">Example</h2>
          <ul className="m-0 flex flex-col gap-3 p-0 list-none">
            {view.examples.map((example) => (
              <li
                key={example.id}
                className="rounded-lg border border-border bg-surface-soft px-5 py-4 text-sm text-text-secondary"
              >
                {resolveText(example.claim)}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <KnowledgeRelatedLinks title="Related entities" links={view.related} />
      <KnowledgeRelatedLinks title="Related guides" links={view.relatedGuides} />

      {view.relatedDocs ? (
        <p className="mt-6 text-sm">
          <Link href={view.relatedDocs} className="font-medium text-primary-active no-underline">
            Implementation docs →
          </Link>
        </p>
      ) : null}

      {view.guideHref ? (
        <p className="mt-6 text-sm">
          <Link href={view.guideHref} className="font-medium text-primary-active no-underline">
            Full guide →
          </Link>
        </p>
      ) : null}

      <KnowledgeProvenance provenance={view.provenance} />
    </article>
  );
}
