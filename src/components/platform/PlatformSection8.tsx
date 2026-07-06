import FeatureSection from "@/components/shared/FeatureSection";
import { Fragment } from "react";

const recoverySteps = [
  {
    dotClass: "bg-error",
    title: "Card declined",
    time: "Mon 11:40",
    description:
      "Diagnosis: insufficient_funds — not an expired card. Blind retries would fail all week.",
    showLine: true,
  },
  {
    dotClass: "border border-text-soft bg-warning",
    title: "Retry scheduled for payday window",
    time: "Thu 09:00",
    description: "Dunning email sent with a fresh pay link — friendly, branded, one click.",
    showLine: true,
  },
  {
    dotClass: "bg-brand-green",
    title: "$1,240 collected",
    time: "Thu 09:02",
    titleClass: "text-brand-green",
    description: "Invoice settled. Customer never lost access; you never wrote a chasing email.",
    showLine: false,
  },
];

export default function PlatformSection8() {
  return (
    <FeatureSection
      id="recovery"
      reverse
      badge="Alerts & recovery"
      badgeClassName="bg-ink text-warning"
      shellClassName="bg-warning"
      mockupShadow="warning"
      mockupMaxWidth="max-w-[560px]"
      title="Failures, followed up"
      description="Spend alerts reach customers before the invoice surprises them. Failed charges get a diagnosis — insufficient funds, expired card, bank block — and a recovery plan to match, not a blind retry loop."
    >
      <div className="flex flex-col items-start gap-3 border-b border-border px-4 py-4 md:px-6 md:py-[18px] lg:flex-row lg:items-center lg:justify-between">
        <span className="text-sm font-semibold">Recovery · Tokenfold</span>
        <span className="rounded-xl bg-success px-3 py-1 text-xs font-medium">Recovered</span>
      </div>
      <div className="px-4 py-5 md:px-6">
        <div className="grid grid-cols-[20px_minmax(0,1fr)] gap-x-3">
          {recoverySteps.map((step) => (
            <Fragment key={step.title}>
              <div className="flex flex-col items-center">
                <span className={`mt-1 h-[10px] w-[10px] shrink-0 rounded-full ${step.dotClass}`} />
                {step.showLine ? <span className="w-[2px] flex-grow bg-border" /> : null}
              </div>
              <div className={`flex min-w-0 flex-col gap-0.5 ${step.showLine ? "pb-[18px]" : ""}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className={`min-w-0 text-sm font-semibold md:text-[13px] ${step.titleClass ?? ""}`}>
                    {step.title}
                  </span>
                  <span className="shrink-0 text-right text-xs leading-tight text-text-muted">{step.time}</span>
                </div>
                <span className="text-xs text-text-secondary kb-caption">{step.description}</span>
              </div>
            </Fragment>
          ))}
        </div>
      </div>
    </FeatureSection>
  );
}
