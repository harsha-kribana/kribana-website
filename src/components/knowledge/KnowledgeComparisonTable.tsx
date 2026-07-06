import type { Comparison } from "@/knowledge/types";
import { renderComparisonTable } from "@/knowledge/renderers/comparison";

export default function KnowledgeComparisonTable({ comparison }: { comparison: Comparison }) {
  const table = renderComparisonTable(comparison);

  return (
    <section className="mt-10">
      <h2 className="m-0 mb-4 text-lg font-bold text-ink">{table.title}</h2>
      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[480px] border-collapse text-sm">
          <thead>
            <tr className="border-b border-border bg-surface-soft text-left">
              <th className="px-4 py-3 font-semibold text-ink">Feature</th>
              <th className="px-4 py-3 font-semibold text-ink">Kribana</th>
              <th className="px-4 py-3 font-semibold text-text-secondary">Alternative</th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr key={row.feature} className="border-b border-border last:border-b-0">
                <td className="px-4 py-3 text-text-secondary">{row.feature}</td>
                <td className="px-4 py-3 font-medium text-ink">{row.kribana}</td>
                <td className="px-4 py-3 text-text-secondary">{row.other}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
