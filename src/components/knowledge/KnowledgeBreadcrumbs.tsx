import Link from "next/link";
import type { BreadcrumbItem } from "@/knowledge/types";

export default function KnowledgeBreadcrumbs({ items }: { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className="mb-8">
      <ol className="m-0 flex flex-wrap items-center gap-2 p-0 list-none text-sm text-text-secondary">
        {items.map((item, index) => (
          <li key={item.href} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {index === items.length - 1 ? (
              <span className="font-medium text-ink">{item.name}</span>
            ) : (
              <Link href={item.href} className="text-primary-active no-underline hover:text-primary-hover">
                {item.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
