import {
  ProblemCard,
  SectionContainer,
  SectionHeader,
  SectionShell,
  SnapCarousel,
  SnapCarouselCard,
} from "../shared";

const problemCards = [
  {
    title: "The homework",
    description:
      "The checkout. The self-serve portal. The upgrade and downgrade flows. The dunning logic. The entitlement checks. All yours to build — and yours to maintain, forever.",
    pattern: "peach" as const,
  },
  {
    title: "The ticket queue",
    description:
      "Every price change, every plan tweak, every credit grant waits on engineering. Your pricing iterates once a quarter because that's when the sprint has room.",
    pattern: "pink" as const,
  },
  {
    title: "The quiet lock-in",
    description:
      "Stripe and Adyen acquired the two biggest independent billing tools this year. Keep stitching on their primitives, and your billing roadmap quietly becomes their corporate strategy.",
    pattern: "mint" as const,
  },
];

export default function HomeSection2() {
  return (
    <SectionShell variant="dark" padding="large">
      <SectionContainer className="flex flex-col gap-12 md:gap-14">
        <SectionHeader
          variant="dark"
          titleSize="problem"
          className="max-w-[760px]"
          eyebrow="01 · The problem"
          title={
            <>
              Every billing platform sells the same thing:{" "}
              <span className="text-white">APIs, primitives and homework.</span>
            </>
          }
          description="Stripe Billing, Chargebee, Orb, Lago, Metronome — they hand you metering and invoicing. You build everything else. Six months of engineering just to make billing work, and another sprint every time you change a price."
        />
        <SnapCarousel>
          {problemCards.map((card, index) => (
            <SnapCarouselCard key={card.title} revealDelay={index * 0.12}>
              <ProblemCard {...card} />
            </SnapCarouselCard>
          ))}
        </SnapCarousel>
      </SectionContainer>
    </SectionShell>
  );
}
