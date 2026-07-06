import {
  SectionContainer,
  SectionHeader,
  SectionShell,
  SnapCarousel,
  SnapCarouselCard,
  TestimonialCard,
} from "../shared";

const testimonials = [
  {
    stat: "3×",
    statLabel: "Repriced in one quarter",
    statColorClassName: "text-primary",
    quote:
      "We repriced three times in one quarter without a single engineering ticket. Our old stack ate a sprint each time.",
    initials: "MC",
    name: "Maya Chen",
    role: "COO, Parsegrid",
    avatarColorClassName: "bg-error",
    revealDelay: 0,
  },
  {
    stat: "1 month",
    statLabel: "To out-recover a year of dunning",
    statColorClassName: "text-brand-green",
    quote:
      "The agent recovered more failed payments in its first month than our dunning emails did all year.",
    initials: "TR",
    name: "Tomás Rivera",
    role: "Founder, Vantor AI",
    avatarColorClassName: "bg-success",
    revealDelay: 0.12,
  },
  {
    stat: "1 week",
    statLabel: "To switch payment processors",
    statColorClassName: "text-brand-rust",
    quote:
      "When our processor got acquired, we switched rails in a week. Billing didn't blink. That alone paid for Kribana.",
    initials: "PN",
    name: "Priya Nair",
    role: "RevOps Lead, Cortexa",
    avatarColorClassName: "bg-highlight-pink",
    revealDelay: 0.24,
  },
];

export default function HomeSection13() {
  return (
    <SectionShell variant="soft" padding="standard">
      <SectionContainer className="flex flex-col gap-12">
        <SectionHeader
          eyebrow="07 · Proof"
          title={
            <>
              Less engineering. More revenue.{" "}
              <span className="text-text-muted">
                From teams who stopped waiting on billing tickets.
              </span>
            </>
          }
        />
        <SnapCarousel>
          {testimonials.map(({ revealDelay, ...testimonial }) => (
            <SnapCarouselCard key={testimonial.name} revealDelay={revealDelay}>
              <TestimonialCard {...testimonial} />
            </SnapCarouselCard>
          ))}
        </SnapCarousel>
      </SectionContainer>
    </SectionShell>
  );
}
