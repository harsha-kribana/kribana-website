"use client";

import { useState } from "react";
import Link from "next/link";
import { getDocGroups } from "@/data/docsGuide";

export default function DocsGuideSidebar({ activeSlug }: { activeSlug: string }) {
  const [isOpen, setIsOpen] = useState(false);
  const groups = getDocGroups();

  const nav = (onNavigate?: () => void) => (
    <div className="flex flex-col gap-6">
      {groups.map((group) => (
        <div key={group.label} className="flex flex-col gap-0.5">
          <span className="kb-eyebrow px-3 pb-2">{group.label}</span>
          {group.items.map((item) => {
            const isActive = item.id === activeSlug;
            return (
              <Link
                key={item.id}
                href={`/docs/guide/${item.id}`}
                onClick={onNavigate}
                className={`flex min-h-11 items-center justify-between gap-2 rounded-md px-3 py-2 text-[13px] text-ink no-underline transition-colors duration-150 hover:bg-black/5 ${
                  isActive ? "bg-surface-soft font-semibold" : "font-normal"
                }`}
              >
                <span>{item.label}</span>
                <span className="text-[11px] text-text-muted">{item.mins}</span>
              </Link>
            );
          })}
        </div>
      ))}
    </div>
  );

  return (
    <>
      <aside className="sticky top-[72px] box-border hidden max-h-[calc(100vh-72px)] flex-col gap-6 overflow-y-auto border-r border-border pr-6 pt-10 pb-16 lg:flex">
        <Link
          href="/docs"
          className="text-xs font-medium text-text-muted no-underline transition-colors duration-150 hover:text-ink"
        >
          ← Docs home
        </Link>
        {nav()}
        <div className="flex flex-col gap-2 border-t border-border pt-5">
          <span className="text-xs text-text-muted kb-body">Stuck? An engineer answers.</span>
          <a
            href="mailto:hello@kribana.com"
            className="text-[13px] font-semibold text-ink no-underline transition-colors duration-150 hover:text-text-secondary"
          >
            hello@kribana.com →
          </a>
        </div>
      </aside>

      <div className="flex flex-col gap-3 pt-5 lg:hidden">
        <Link href="/docs" className="text-xs font-medium text-text-muted no-underline">
          ← Docs home
        </Link>
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          aria-expanded={isOpen}
          className="flex min-h-11 items-center justify-between gap-2 rounded-lg border border-border bg-surface-soft px-3.5 py-2.5 text-[13px] font-semibold text-ink transition-colors duration-150 hover:bg-black/5"
        >
          <span>Guide contents</span>
          <span
            className={`text-sm font-medium text-text-secondary transition-transform duration-200 ${isOpen ? "rotate-45" : ""}`}
          >
            +
          </span>
        </button>
        <div
          className="grid overflow-hidden transition-all duration-300 ease-out"
          style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="rounded-lg border border-border p-3">{nav(() => setIsOpen(false))}</div>
          </div>
        </div>
      </div>
    </>
  );
}
