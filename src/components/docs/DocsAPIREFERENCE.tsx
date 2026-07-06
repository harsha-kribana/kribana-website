import Link from "next/link";
import { SectionContainer, SectionHeader, SectionShell } from "@/components/shared";

const endpoints = [
  {
    href: "/docs/guide/events",
    path: "/v1/events",
    description: "Ingest usage events — the one endpoint every integration needs.",
  },
  {
    href: "/docs/guide/entitlements",
    path: "/v1/entitlements",
    description: "Check feature access, seats and balances at request time.",
  },
  {
    href: "/docs/guide/wallets",
    path: "/v1/customers",
    description: "Create customers, read balances, plans and usage.",
  },
  {
    href: "/docs/guide/agent",
    path: "webhooks",
    description: "Invoices, payments, agent actions — every billing moment, pushed to you.",
  },
];

const sdks = ["npm i kribana", "pip install kribana", "go get kribana", "gem install kribana"];

export default function DocsAPIREFERENCE() {
  return (
    <SectionShell id="api" variant="white" padding="standard">
      <SectionContainer className="flex flex-col gap-10 md:gap-12">
        <SectionHeader
          className="max-w-[760px]"
          eyebrow="Reference"
          title={
            <>
              A small API, <span className="text-text-muted">on purpose.</span>
            </>
          }
          description="Most billing platforms hand you fifty endpoints and a build plan. Kribana's surface is deliberately small — events in, entitlement checks out, webhooks when things happen."
        />
        <div className="flex flex-col">
          {endpoints.map((endpoint, index) => (
            <Link
              key={endpoint.path}
              href={endpoint.href}
              className={`group grid grid-cols-1 items-center gap-4 border-t border-border px-4 py-8 text-ink no-underline transition-colors duration-200 hover:bg-surface-soft md:grid-cols-[220px_1fr_90px] md:gap-8 md:px-0 md:py-6 ${
                index === endpoints.length - 1 ? "border-b" : ""
              }`}
            >
              <span className="kb-mono text-base font-bold">{endpoint.path}</span>
              <span className="text-sm text-text-secondary">{endpoint.description}</span>
              <span className="text-sm font-semibold transition-transform duration-200 group-hover:translate-x-1 md:text-right md:text-[13px]">
                →
              </span>
            </Link>
          ))}
        </div>
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
          <span className="text-sm font-semibold">SDKs</span>
          <div className="kb-tag-wrap">
            {sdks.map((sdk) => (
              <span key={sdk} className="kb-mono rounded bg-surface-soft px-3.5 py-2 text-xs font-medium">
                {sdk}
              </span>
            ))}
          </div>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
