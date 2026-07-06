import Link from "next/link";
import { resolveText } from "@/knowledge/types";
import type { GuideView } from "@/knowledge/types";
import KnowledgeBreadcrumbs from "./KnowledgeBreadcrumbs";
import KnowledgeComparisonTable from "./KnowledgeComparisonTable";
import KnowledgeProvenance from "./KnowledgeProvenance";
import KnowledgeRelatedLinks from "./KnowledgeRelatedLinks";

export default function GuidePageContent({ view }: { view: GuideView }) {
  return (
    <article className="mx-auto w-full max-w-[820px] py-10 md:py-14">
      <KnowledgeBreadcrumbs items={view.breadcrumbs} />

      <p className="m-0 mb-6 text-base font-medium text-ink kb-body">{view.retrievalSummary}</p>

      <header className="mb-10 flex flex-col gap-4">
        <span className="kb-eyebrow">Guide</span>
        <h1 className="m-0 text-[32px] font-extrabold kb-heading-tight md:text-[44px]">{view.name}</h1>
        <p className="m-0 text-base text-text-secondary kb-body-loose">{view.summary}</p>
      </header>

      <section className="mb-10">
        <h2 className="m-0 mb-3 text-xl font-bold text-ink">Definition</h2>
        <p className="m-0 text-base text-text-secondary kb-body-loose">{view.definition}</p>
      </section>

      {view.examples.length > 0 ? (
        <section className="mb-10">
          <h2 className="m-0 mb-3 text-xl font-bold text-ink">Examples</h2>
          <ul className="m-0 flex flex-col gap-3 p-0 list-none">
            {view.examples.map((example) => (
              <li
                key={example.id}
                className="rounded-lg border border-border bg-surface-soft px-5 py-4 text-sm text-text-secondary kb-body-loose"
              >
                {resolveText(example.claim)}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {view.comparisons.map((comparison) => (
        <KnowledgeComparisonTable key={comparison.id} comparison={comparison} />
      ))}

      {view.faq.length > 0 ? (
        <section className="mt-10">
          <h2 className="m-0 mb-6 text-xl font-bold text-ink">Frequently asked questions</h2>
          <dl className="m-0 flex flex-col gap-0">
            {view.faq.map((item) => (
              <div key={item.id} className="border-t border-border py-6 first:border-t-0">
                <dt className="mb-2 text-base font-semibold text-ink">{item.question}</dt>
                <dd className="m-0 text-sm text-text-secondary kb-body-loose">{item.answer}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

      <KnowledgeRelatedLinks title="Related concepts" links={view.related} />

      <KnowledgeProvenance provenance={view.provenance} />

      <p className="mt-8 text-sm text-text-muted">
        See also:{" "}
        <Link href={`/glossary/${view.slug}`} className="font-medium text-primary-active no-underline">
          Glossary entry
        </Link>
      </p>
    </article>
  );
}
