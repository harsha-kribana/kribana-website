import {
  SectionContainer,
  SectionEyebrow,
  SectionHeader,
  SectionShell,
  SnapCarousel,
  SnapCarouselCard,
} from "@/components/shared";

const steps = [
  {
    number: "01",
    title: "Watch",
    description:
      "Every balance, usage curve, payment and commitment — streamed in real time from the platform itself, for every account.",
  },
  {
    number: "02",
    title: "Decide",
    description:
      "It knows why a charge failed, whether a dip is seasonal or churn, and when usage growth is an expansion signal — and picks the right playbook.",
  },
  {
    number: "03",
    title: "Act",
    description:
      "Top-up links, smart retries, offers, alerts — sent in seconds. On autopilot, or queued for one-click approval. Every action logged.",
  },
];

export default function AgentHOWITWORKS() {
  return (
    <SectionShell variant="white" padding="standard">
      <SectionContainer className="flex flex-col gap-10 md:gap-12">
        <SectionHeader
          className="max-w-[760px]"
          eyebrow="How it works"
          title={
            <>
              It acts on the same rails it runs.{" "}
              <span className="text-text-muted">That&apos;s why it can act at all.</span>
            </>
          }
          description="The agent isn't bolted onto your billing — it operates the same metering, wallets and invoices Kribana already runs. No integration, no stale data, no guessing."
        />
        <SnapCarousel>
          {steps.map((step, index) => (
            <SnapCarouselCard key={step.number} revealDelay={index * 0.08}>
              <div className="flex h-full flex-col gap-3.5 rounded-lg border border-border p-6 md:p-8">
                <SectionEyebrow>{step.number}</SectionEyebrow>
                <span className="text-xl font-bold tracking-[-0.005em] md:text-[22px]">{step.title}</span>
                <p className="m-0 text-sm text-text-secondary kb-body">{step.description}</p>
              </div>
            </SnapCarouselCard>
          ))}
        </SnapCarousel>
      </SectionContainer>
    </SectionShell>
  );
}
