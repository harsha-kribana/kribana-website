import {
  HorizontalScroll,
  SectionContainer,
  SectionEyebrow,
  SectionShell,
  UseCaseCard,
} from "../shared";

const useCases = [
  {
    title: "Engineering",
    description:
      "One event stream to integrate, then done. No checkout to build, no portal to maintain, no billing edge cases accumulating in the backlog. Billing stops being a roadmap item.",
  },
  {
    title: "Finance",
    description:
      "Usage revenue that reconciles itself, forecasts you can actually plan around, and audit-ready exports. Close the month without the spreadsheet.",
  },
  {
    title: "Leadership",
    description:
      "Live revenue, usage trends and forecasts in one place — board-ready numbers without asking anyone to pull them. And a billing stack no processor's roadmap can hold hostage.",
  },
  {
    title: "Sales & RevOps",
    description:
      "Commit tracking, expansion flagged the moment an account outgrows its plan, and enterprise deals priced without an engineering request.",
  },
  {
    title: "Product & growth",
    description:
      "Test a plan variant on a cohort, change packaging in minutes, flip entitlements with a toggle. Pricing becomes something you iterate, not schedule.",
  },
  {
    title: "Support",
    description:
      "Spend alerts before bill shock, credits customers understand, and a portal where they fix plan and payment issues themselves — before the ticket exists.",
  },
];

export default function HomeSection12() {
  return (
    <SectionShell variant="white" padding="use-cases">
      <SectionContainer className="flex flex-col gap-10 px-[clamp(20px,5vw,48px)] md:gap-14">
        <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-[1fr_460px] md:gap-16">
          <div data-reveal={0} className="flex flex-col gap-4 md:gap-5">
            <SectionEyebrow>06 · Use cases</SectionEyebrow>
            <h2 className="m-0 font-extrabold kb-heading-manifesto">Made for every team.</h2>
          </div>
          <p
            data-reveal={0.1}
            className="m-0 text-base text-text-secondary text-pretty kb-body"
          >
            Billing touches everyone — and on most platforms, every team&apos;s piece is an engineering request. Kribana ships complete, so each team gets what it&apos;s been waiting for on day one.
          </p>
        </div>
        <HorizontalScroll revealDelay={0.1} lenisPrevent>
          {useCases.map((useCase) => (
            <UseCaseCard key={useCase.title} useCase={useCase} />
          ))}
        </HorizontalScroll>
      </SectionContainer>
    </SectionShell>
  );
}
