import FeatureSection from "../shared/FeatureSection";
import { routes } from "@/lib/routes";

export default function HomeSection7() {
  return (
    <FeatureSection
      id="pricing-engine"
      reverse
      badge="Pricing engine"
      badgeClassName="bg-brand-purple"
      shellClassName="bg-brand-purple"
      mockupShadow="purple"
      mockupMaxWidth="max-w-[560px]"
      title="Reprice without tickets"
      description="Credits, tiers, hybrid seat-plus-usage, per-model rates — composed and published from the dashboard. Test a variant on a cohort, launch a new region and currency, reprice in minutes. Engineering never sees a ticket."
      cta={{ label: "Learn more", href: routes.platformPricingEngine }}
    >
      <div className="flex items-center justify-between border-b border-border px-6 py-[18px]">
        <span className="text-sm font-semibold">Pricing · Pro plan</span>
        <span className="text-xs text-text-muted">Draft · v14</span>
      </div>
      <div className="flex flex-col gap-4 p-4 md:p-6">
        <div className="flex items-center justify-between rounded-lg border border-border px-[18px] py-3.5">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">Completion tokens</span>
            <span className="text-xs text-text-muted">per 1K tokens</span>
          </div>
          <span className="text-base font-bold">$0.0020</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-border px-[18px] py-3.5">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">Agent runtime</span>
            <span className="text-xs text-text-muted">per compute minute</span>
          </div>
          <span className="text-base font-bold">$0.0500</span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-brand-purple bg-surface-purple px-[18px] py-3.5">
          <div className="flex flex-col gap-0.5">
            <span className="text-sm font-medium">Volume tiers</span>
            <span className="text-xs text-text-muted">10M+ tokens → 15% off</span>
          </div>
          <span className="relative block h-[22px] w-10 rounded-xl bg-brand-purple">
            <span className="absolute right-[3px] top-[3px] block h-4 w-4 rounded-full bg-white" />
          </span>
        </div>
        <div className="flex flex-col-reverse items-center justify-between gap-2 pt-2 md:flex-row">
          <span className="text-xs text-text-muted">No deploy. Live in seconds.</span>
          <span className="rounded-lg bg-ink px-[18px] py-2.5 text-xs font-medium text-white">
            Publish pricing
          </span>
        </div>
      </div>
    </FeatureSection>
  );
}
