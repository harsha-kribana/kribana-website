import Link from "next/link";
import type { RelatedLink } from "@/knowledge/types";

export default function KnowledgeRelatedLinks({
  title,
  links,
}: {
  title: string;
  links: RelatedLink[];
}) {
  if (!links.length) return null;

  return (
    <section className="mt-10">
      <h2 className="m-0 mb-4 text-lg font-bold text-ink">{title}</h2>
      <ul className="m-0 flex flex-col gap-2 p-0 list-none">
        {links.map((link) => (
          <li key={link.nodeId}>
            <Link
              href={link.href}
              className="text-sm font-medium text-primary-active no-underline hover:text-primary-hover"
            >
              {link.name}
            </Link>
            <span className="ml-2 text-xs text-text-muted">({link.relationshipType.replace(/_/g, " ")})</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
