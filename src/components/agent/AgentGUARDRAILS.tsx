import { cn } from "@/lib/cn";
import {
  MockupShell,
  SectionContainer,
  SectionHeader,
  SectionShell,
  SplitColumn,
  SplitSection,
  StatList,
} from "@/components/shared";

const stats = [
  { label: "Failed payments recovered", value: "up to 71%" },
  { label: "Median time from signal to action", value: "38 seconds" },
  { label: "Engineering tickets required", value: "0" },
];

const policies = [
  {
    title: "Wallet top-ups",
    detail: "Send link automatically",
    mode: "Autopilot",
    modeClass: "badge-success",
  },
  {
    title: "Payment recovery",
    detail: "Retry + dunning email",
    mode: "Autopilot",
    modeClass: "badge-success",
  },
  {
    title: "Expansion offers",
    detail: "Draft, then wait for you",
    mode: "Approve first",
    modeClass: "badge-warning",
  },
  {
    title: "Churn outreach",
    detail: "Notify account owner only",
    mode: "Alert only",
    modeClass: "badge-error",
  },
];

export default function AgentGUARDRAILS() {
  return (
    <SectionShell variant="white" padding="standard">
      <SectionContainer>
        <SplitSection>
          <SplitColumn className="flex flex-col gap-8">
            <SectionHeader
              eyebrow="Guardrails"
              title={
                <>
                  Autonomous. <span className="text-text-muted">Never unaccountable.</span>
                </>
              }
              description="You choose the mode per playbook: full autopilot, approve-first, or alert-only. Every action lands in an audit log with the signal that triggered it, what was done, and what it recovered."
            />
            <StatList items={stats} />
          </SplitColumn>

          <MockupShell
            className="kb-split-column !p-[clamp(20px,4vw,56px)] bg-warning"
            shadow="warning"
          >
            <div className="flex items-center justify-between border-b border-border px-6 py-[18px]">
              <span className="text-sm font-semibold">Agent policies</span>
              <span className="text-xs text-text-muted">Per playbook</span>
            </div>
            <div className="flex flex-col gap-3 px-6 py-5">
              {policies.map((policy) => (
                <div
                  key={policy.title}
                  className="flex flex-col items-start justify-between gap-3 rounded-lg border border-border px-[18px] py-3.5 sm:flex-row sm:items-center"
                >
                  <div className="flex flex-col gap-0.5">
                    <span className="text-sm font-medium">{policy.title}</span>
                    <span className="text-xs text-text-muted">{policy.detail}</span>
                  </div>
                  <span className={cn("shrink-0 rounded-xl px-3 py-1 text-xs font-medium", policy.modeClass)}>
                    {policy.mode}
                  </span>
                </div>
              ))}
            </div>
          </MockupShell>
        </SplitSection>
      </SectionContainer>
    </SectionShell>
  );
}
