import FeatureSection from "../shared/FeatureSection";
import { routes } from "@/lib/routes";

export default function HomeSection10() {
  return (
    <FeatureSection
      id="agent"
      badge="The agent"
      badgeClassName="bg-ink text-warning"
      shellClassName="bg-warning"
      mockupShadow="warning"
      mockupMaxWidth="max-w-[560px]"
      title="An agent on every account"
      description="Kribana's agent watches every balance and usage curve, around the clock. It tops up wallets, recovers failed payments, flags churn risk, and drafts expansion offers — autonomously, or with your approval."
      secondaryDescription="It only works because the platform underneath is complete — the agent acts on the same metering, wallets and invoices Kribana already runs."
      cta={{ label: "Meet the agent", href: routes.agent }}
    >
      <div className="flex items-center justify-between border-b border-border px-6 py-[18px]">
        <span className="text-sm font-semibold">Agent · today</span>
        <span className="rounded-xl bg-ink px-3 py-1 text-xs font-medium text-warning">14 actions</span>
      </div>
      <div className="flex flex-col gap-3 px-6 py-5">
        <div className="flex flex-col gap-2 rounded-lg border border-border px-[18px] py-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Wallet at 4% — Relaylane</span>
            <span className="text-xs text-text-muted">09:14</span>
          </div>
          <span className="text-xs leading-normal text-text-secondary">
            Sent one-click top-up. Paid within 11 minutes — $2,000 added, zero downtime for their API.
          </span>
          <span className="text-xs font-semibold text-brand-green">✓ Resolved autonomously</span>
        </div>
        <div className="flex flex-col gap-2 rounded-lg border border-border px-[18px] py-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Card declined — Tokenfold</span>
            <span className="text-xs text-text-muted">11:40</span>
          </div>
          <span className="text-xs leading-normal text-text-secondary">
            Scheduled smart retry for Thursday payroll window; dunning email sent with updated pay link.
          </span>
          <span className="text-xs font-semibold text-text-muted">⟳ In progress</span>
        </div>
        <div className="flex flex-col gap-2.5 rounded-lg border-[1.5px] border-ink bg-[#FFFEF0] px-[18px] py-3.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold">Upsell moment — Cortexa</span>
            <span className="text-xs text-text-muted">13:02</span>
          </div>
          <span className="text-xs leading-normal text-text-secondary">
            Hit 94% of committed usage 11 days early, third month running. Drafted an expansion offer at their volume tier.
          </span>
          <div className="flex gap-2">
            <span className="rounded-lg bg-ink px-3.5 py-2 text-xs font-medium text-white">Send offer</span>
            <span className="box-border rounded-lg border border-text-secondary px-3.5 py-2 text-xs font-medium text-text-secondary">
              Review
            </span>
          </div>
        </div>
      </div>
    </FeatureSection>
  );
}
