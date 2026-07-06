import FeatureSection from "@/components/shared/FeatureSection";

const entitlements = [
  {
    key: "api.rate_limit",
    detail: "10k requests / min",
    status: "Allowed",
    statusClass: "bg-success",
    highlight: false,
  },
  {
    key: "seats.active",
    detail: "24 of 25 in use",
    status: "Allowed",
    statusClass: "bg-success",
    highlight: false,
  },
  {
    key: "export.bulk",
    detail: "Requires Mid-size — upgrade shown in portal",
    status: "Blocked",
    statusClass: "bg-error",
    highlight: true,
  },
];

export default function PlatformENTITLEMENTS() {
  return (
    <FeatureSection
      id="entitlements"
      badge="Entitlements"
      badgeClassName="bg-brand-blue"
      shellClassName="bg-brand-blue"
      mockupShadow="float"
      mockupMaxWidth="max-w-[560px]"
      title="Enforced, not promised"
      description="Plans, seats and credit balances enforced at request time — zero added latency, zero drift between what customers pay for and what they can do. Flip a feature for one cohort from the dashboard."
    >
      <div className="flex flex-col items-start justify-between gap-2 border-b border-border px-6 py-[18px] sm:flex-row sm:items-center">
        <span className="text-sm font-semibold">Entitlements · Acme Labs · Pro</span>
        <span className="text-xs text-text-muted">Checked at request time</span>
      </div>
      <div className="flex flex-col gap-3 px-6 py-5">
        {entitlements.map((item) => (
          <div
            key={item.key}
            className={`flex flex-col items-start justify-between gap-3 rounded-lg border px-[18px] py-3.5 sm:flex-row sm:items-center ${
              item.highlight ? "border-ink bg-[#FFFEF0]" : "border-border"
            }`}
          >
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-medium">{item.key}</span>
              <span className="text-xs text-text-muted">{item.detail}</span>
            </div>
            <span className={`rounded-xl px-3 py-1 text-xs font-medium ${item.statusClass}`}>
              {item.status}
            </span>
          </div>
        ))}
        <div className="flex flex-col items-start justify-between gap-2 px-1 pt-2 text-xs text-text-muted sm:flex-row sm:items-center">
          <span>1.2M checks today</span>
          <span className="font-semibold text-ink">+0 ms added latency</span>
        </div>
      </div>
    </FeatureSection>
  );
}
