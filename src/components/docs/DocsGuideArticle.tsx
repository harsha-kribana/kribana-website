import Link from "next/link";
import type { DocEntry } from "@/data/docsGuide";
import { getAdjacentDocs } from "@/data/docsGuide";

export default function DocsGuideArticle({ doc }: { doc: DocEntry }) {
  const { prev, next } = getAdjacentDocs(doc.id);

  return (
    <main className="flex w-full min-w-0 max-w-[820px] flex-col py-8 lg:py-10 lg:pl-14">
      <div className="flex flex-col gap-3 pb-6">
        <span className="kb-eyebrow">
          {doc.group} · {doc.mins}
        </span>
        <h1 className="m-0 text-[32px] font-extrabold kb-heading-tight md:text-[44px]">{doc.title}</h1>
        <p className="m-0 text-base text-text-secondary text-pretty kb-body-loose">{doc.intro}</p>
      </div>

      {doc.sections.map((sec) => (
        <div key={sec.heading} className="flex flex-col gap-3.5 border-t border-border py-4.5 first:border-t-0">
          <h2 className="m-0 text-xl font-bold tracking-[-0.005em] md:text-[22px]">{sec.heading}</h2>
          <p className="m-0 text-[15px] text-text-secondary text-pretty kb-body-loose">{sec.body}</p>
          {sec.code ? (
            <pre className="kb-mono m-0 mt-1 overflow-x-auto whitespace-pre rounded-lg bg-ink px-6 py-5 text-[13px] text-surface-soft kb-body">
              {sec.code}
            </pre>
          ) : null}
          {sec.note ? (
            <div className="flex items-start gap-3 rounded-lg bg-surface-soft px-4.5 py-3.5">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-sm bg-ink" />
              <span className="text-[13px] text-text-secondary kb-body">{sec.note}</span>
            </div>
          ) : null}
        </div>
      ))}

      <div className="mt-6 flex flex-wrap justify-between gap-3 border-t border-border pt-6">
        {prev ? (
          <Link
            href={`/docs/guide/${prev.id}`}
            className="flex min-h-11 items-center gap-2.5 rounded-lg border border-text-secondary bg-white px-5 text-sm font-medium text-text-secondary no-underline transition-colors duration-200 hover:bg-surface-soft"
          >
            <span>←</span> {prev.label}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            href={`/docs/guide/${next.id}`}
            className="ml-auto flex min-h-11 items-center gap-2.5 rounded-lg bg-ink px-5 text-sm font-medium text-white no-underline transition-colors duration-200 hover:bg-text-secondary"
          >
            Next: {next.label} <span>→</span>
          </Link>
        ) : null}
      </div>
    </main>
  );
}
