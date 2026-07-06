import {
  DayOnePanel,
  SectionContainer,
  SectionEyebrow,
  SectionShell,
  SnapCarousel,
  SnapCarouselCard,
} from "../shared";

const dayOnePanels = [
  {
    number: 1,
    bgClassName: "bg-primary-active",
    eyebrow: "Your customers get",
    title: (
      <>
        Self-serve
        <br />
        everything
      </>
    ),
    items: [
      "Checkout",
      "Plan management",
      "Upgrades & downgrades",
      "Credit top-ups",
      "Payment method updates",
      "Invoice history",
    ],
    footer: "Branded to you. Hosted or embedded. No pages to build.",
  },
  {
    number: 2,
    bgClassName: "bg-brand-purple",
    eyebrow: "Your team gets",
    title: (
      <>
        One dashboard,
        <br />
        no tickets
      </>
    ),
    items: [
      "Pricing models & packaging",
      "Regions & currencies",
      "Pricing experiments",
      "Entitlements",
      "Alerts & recovery flows",
      "Usage forecasting",
    ],
    footer: "Change pricing in minutes, not sprints. Launch a market without a deploy.",
  },
  {
    number: 3,
    bgClassName: "bg-brand-green",
    eyebrow: "The background runs",
    title: (
      <>
        Nobody thinks
        <br />
        about it
      </>
    ),
    items: [
      "Spend alerts before bill shock",
      "Smart payment recovery",
      "Real-time entitlements",
      "Credits mapped to real actions",
      "Forecasts finance can plan around",
      "Zero silent edge cases",
    ],
    footer: "Autonomous where you allow it. Reviewed where you don't.",
  },
];

export default function HomeSection3() {
  return (
    <SectionShell variant="white" padding="platform">
      <SectionContainer className="flex flex-col gap-10 md:gap-12">
        <div data-reveal={0} className="flex max-w-[820px] flex-col gap-4 md:gap-5">
          <SectionEyebrow>02 · Day one</SectionEyebrow>
          <h2 className="m-0 kb-heading-section">
            Kribana starts where legacy platforms break.{" "}
            <span className="text-text-muted">Everything below is live on day one.</span>
          </h2>
        </div>
        <SnapCarousel flush revealDelay={0.1}>
          {dayOnePanels.map((panel, index) => (
            <SnapCarouselCard key={panel.number} revealDelay={index * 0.05}>
              <DayOnePanel {...panel} />
            </SnapCarouselCard>
          ))}
        </SnapCarousel>
      </SectionContainer>
    </SectionShell>
  );
}
