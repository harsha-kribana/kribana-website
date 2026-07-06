import {
  SectionContainer,
  SectionEyebrow,
  SectionShell,
} from "@/components/shared";

const boxItems = [
  { label: "Checkout", className: "bg-primary-active text-white", subClass: "text-white" },
  { label: "Customer portal", className: "bg-brand-purple text-white", subClass: "text-white" },
  { label: "Credit wallets", className: "bg-brand-green text-white", subClass: "text-white" },
  { label: "Pricing engine", className: "bg-brand-rust text-white", subClass: "text-white" },
  { label: "Invoicing & tax", className: "bg-warning text-ink", subClass: "text-ink" },
  { label: "Recovery", className: "bg-error text-ink", subClass: "text-ink" },
];

export default function CompanyHERO() {
  return (
    <SectionShell variant="white" padding="hero" className="border-b border-border md:pb-[72px]">
      <SectionContainer className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_500px] lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <SectionEyebrow className="kb-rise-fast">Company</SectionEyebrow>
          <h1 className="kb-rise kb-rise-delay-08 m-0 max-w-[1050px] font-black uppercase kb-heading-hero">
            Billing
            <br />
            in a box.
          </h1>
          <p className="kb-rise kb-rise-delay-18 m-0 max-w-[640px] text-lg text-text-secondary text-pretty kb-body">
            Kribana is complete usage-based billing — built for your GTM team, not your engineering team. It
            replaces Stripe Billing, Chargebee, Orb, Lago and Metronome outright: no layer, no add-on, no homework.
          </p>
        </div>
        <div className="kb-rise kb-rise-delay-24 relative">
          <div className="kb-box-brutal flex flex-col gap-3 rounded-lg border border-ink bg-surface-soft p-6 md:p-7">
            <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
              <span className="kb-mono text-xs font-semibold tracking-wider">kribana/box</span>
              <span className="kb-mono text-xs text-text-secondary">contents: everything</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {boxItems.map((item) => (
                <div key={item.label} className={`flex flex-col gap-1 rounded-lg p-4 md:p-[18px] ${item.className}`}>
                  <span className="text-sm font-bold">{item.label}</span>
                  <span className={`text-[11px] ${item.subClass}`}>finished</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col items-start justify-between gap-3 rounded-lg border border-dashed border-text-muted px-[18px] py-3.5 sm:flex-row sm:items-center">
              <span className="kb-mono text-xs text-text-secondary">your_engineering_team_builds:</span>
              <span className="kb-mono text-xs font-bold">one event stream</span>
            </div>
          </div>
          <span className="kb-float-card absolute -right-3 -top-4 rounded-3xl bg-ink px-[18px] py-2.5 text-xs font-semibold uppercase tracking-wider text-warning">
            Ships finished
          </span>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
