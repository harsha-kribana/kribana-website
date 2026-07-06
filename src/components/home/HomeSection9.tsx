import FeatureSection from "../shared/FeatureSection";
import { routes } from "@/lib/routes";

const portalRows = [
  {
    title: "Pro plan",
    subtitle: "$499/mo + usage · renews Aug 1",
    actions: (
      <div className="flex gap-2">
        <span className="rounded-lg bg-ink px-3.5 py-2 text-xs font-medium text-white">Upgrade</span>
        <span className="rounded-lg border border-text-secondary px-3.5 py-2 text-xs font-medium text-text-secondary">
          Change plan
        </span>
      </div>
    ),
  },
  {
    title: "Credits · 12,400 remaining",
    subtitle: "Auto top-up at 1,000",
    actions: (
      <span className="rounded-lg border border-text-secondary px-3.5 py-2 text-xs font-medium text-text-secondary">
        Top up
      </span>
    ),
  },
  {
    title: "Visa ·· 4242",
    subtitle: "Expires 08/28",
    actions: (
      <span className="rounded-lg border border-text-secondary px-3.5 py-2 text-xs font-medium text-text-secondary">
        Update
      </span>
    ),
  },
  {
    title: "Invoices · INV-2041, INV-1988, INV-1902…",
    subtitle: null,
    actions: <span className="text-xs font-semibold">View history →</span>,
  },
];

export default function HomeSection9() {
  return (
    <FeatureSection
      id="portal"
      reverse
      badge="Customer portal"
      badgeClassName="bg-brand-rust"
      shellClassName="bg-brand-rust"
      mockupShadow="rust"
      mockupMaxWidth="max-w-[560px]"
      title="No pages to build"
      description="Checkout, plan changes, top-ups, payment methods, invoice history — your customers handle it all themselves from day one. Branded to you, hosted on your domain or embedded in your app."
      cta={{ label: "See the portal", href: routes.platformPortal }}
    >
      <div className="flex items-center justify-between border-b border-border px-6 py-[18px]">
        <span className="text-sm font-semibold">Billing · Acme Labs</span>
        <span className="text-xs text-text-muted">yourapp.com/billing</span>
      </div>
      <div className="flex flex-col gap-3.5 p-4 md:p-6">
        {portalRows.map((row) => (
          <div
            key={row.title}
            className="flex flex-col items-start justify-between gap-4 rounded-lg border border-border px-[18px] py-4 md:flex-row md:items-center md:gap-0"
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold">{row.title}</span>
              {row.subtitle ? <span className="text-xs text-text-muted">{row.subtitle}</span> : null}
            </div>
            {row.actions}
          </div>
        ))}
      </div>
    </FeatureSection>
  );
}
