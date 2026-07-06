import {
  SectionContainer,
  SectionHeader,
  SectionShell,
  SnapCarousel,
  SnapCarouselCard,
} from "@/components/shared";

const playbooks = [
  {
    badge: "Wallet top-ups",
    badgeClass: "bg-warning",
    description:
      "Balance running low? A one-click top-up link reaches the billing owner before anything stops working.",
  },
  {
    badge: "Payment recovery",
    badgeClass: "bg-success",
    description:
      "Insufficient funds, expired card, bank block — each failure gets its own retry timing and message, not a blind schedule.",
  },
  {
    badge: "Expansion signals",
    badgeClass: "bg-highlight-pink",
    description:
      "Accounts burning through commits early get flagged to sales with a drafted offer at the right volume tier.",
  },
  {
    badge: "Churn risk",
    badgeClass: "bg-error",
    description:
      "Usage drops that look like churn — not seasonality — reach the account owner with context, weeks before renewal.",
  },
  {
    badge: "Bill-shock prevention",
    badgeClass: "bg-warning",
    description:
      "Spend alerts reach customers before the surprise invoice does — thresholds theirs to set, defaults yours.",
  },
  {
    badge: "Commit tracking",
    badgeClass: "bg-success",
    description:
      "Enterprise commitments tracked against actual usage — under-consumption flagged early enough to fix the relationship.",
  },
];

export default function AgentPLAYBOOKS() {
  return (
    <SectionShell id="playbooks" variant="soft" padding="standard">
      <SectionContainer className="flex flex-col gap-12">
        <SectionHeader
          className="max-w-[760px]"
          eyebrow="Playbooks"
          title={
            <>
              Six revenue moments. <span className="text-text-muted">Caught every time.</span>
            </>
          }
        />
        <SnapCarousel trackClassName="lg:grid-cols-3">
          {playbooks.map((playbook, index) => (
            <SnapCarouselCard key={playbook.badge} revealDelay={index * 0.05}>
              <div className="flex h-full flex-col gap-3 rounded-lg border border-border bg-white p-6 md:p-7">
                <span className={`self-start rounded px-3 py-1.5 text-xs font-semibold ${playbook.badgeClass}`}>
                  {playbook.badge}
                </span>
                <p className="m-0 text-sm text-text-secondary kb-body">{playbook.description}</p>
              </div>
            </SnapCarouselCard>
          ))}
        </SnapCarousel>
      </SectionContainer>
    </SectionShell>
  );
}
