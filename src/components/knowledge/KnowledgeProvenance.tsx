import type { ProvenanceView } from "@/knowledge/types";

export default function KnowledgeProvenance({ provenance }: { provenance: ProvenanceView }) {
  return (
    <aside className="mt-12 rounded-lg border border-border bg-surface-soft p-6 text-sm text-text-secondary">
      <h2 className="m-0 mb-4 text-xs font-semibold uppercase tracking-wide text-text-muted">
        Provenance
      </h2>
      <dl className="m-0 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div>
          <dt className="text-xs text-text-muted">Updated</dt>
          <dd className="m-0 font-medium text-ink">{provenance.updated}</dd>
        </div>
        <div>
          <dt className="text-xs text-text-muted">Version</dt>
          <dd className="m-0 font-medium text-ink">{provenance.version}</dd>
        </div>
        <div>
          <dt className="text-xs text-text-muted">Status</dt>
          <dd className="m-0 font-medium capitalize text-ink">{provenance.status}</dd>
        </div>
        {provenance.author ? (
          <div>
            <dt className="text-xs text-text-muted">Author</dt>
            <dd className="m-0 font-medium text-ink">{provenance.author}</dd>
          </div>
        ) : null}
        {provenance.reviewer ? (
          <div>
            <dt className="text-xs text-text-muted">Reviewed by</dt>
            <dd className="m-0 font-medium text-ink">{provenance.reviewer}</dd>
          </div>
        ) : null}
        {provenance.sources?.length ? (
          <div className="sm:col-span-2">
            <dt className="text-xs text-text-muted">Sources</dt>
            <dd className="m-0 font-medium text-ink">{provenance.sources.join(" · ")}</dd>
          </div>
        ) : null}
      </dl>
    </aside>
  );
}
