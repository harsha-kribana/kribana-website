import FeatureSection from "@/components/shared/FeatureSection";

const portalTags = ["Checkout", "Hosted or embedded", "Your brand"];

export default function PlatformPORTAL() {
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
      tags={portalTags}
      tagClassName="bg-error"
    >
      <div className="flex flex-col items-start justify-between gap-2 border-b border-border px-6 py-[18px] sm:flex-row sm:items-center">
        <span className="text-sm font-semibold">Billing · Acme Labs</span>
        <span className="text-xs text-text-muted">yourapp.com/billing</span>
      </div>
      <div className="flex flex-col gap-3.5 p-4 md:p-6">
        <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-border px-[18px] py-4 md:flex-row md:items-center">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-semibold">Pro plan</span>
            <span className="text-xs text-text-muted">$499/mo + usage · renews Aug 1</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-lg bg-ink px-3.5 py-2 text-xs font-medium text-white">Upgrade</span>
            <span className="rounded-lg border border-text-secondary px-3.5 py-2 text-xs font-medium text-text-secondary">
              Change plan
            </span>
          </div>
        </div>
        <div className="flex flex-col items-start justify-between gap-4 rounded-lg border border-border px-[18px] py-4 md:flex-row md:items-center">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">Credits · 12,400 remaining</span>
            <span className="text-xs text-text-muted">Auto top-up at 1,000</span>
          </div>
          <span className="rounded-lg border border-text-secondary px-3.5 py-2 text-xs font-medium text-text-secondary">
            Top up
          </span>
        </div>
        <div className="flex flex-col items-start justify-between gap-2 px-1 pt-2 md:flex-row md:items-center">
          <span className="text-xs text-text-muted">Invoices · INV-2041, INV-1988, INV-1902…</span>
          <span className="text-xs font-semibold">View history →</span>
        </div>
      </div>
    </FeatureSection>
  );
}
