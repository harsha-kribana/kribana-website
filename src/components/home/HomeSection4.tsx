import { SectionContainer, SectionHeader, SectionShell, TagGroup } from "../shared";

const featureCategories = [
  {
    title: "Meter",
    colorClassName: "bg-error",
    tags: ["Token counting", "API-call metering", "Event ingestion", "Real-time aggregation", "Credit burn-down"],
    revealDelay: 0,
  },
  {
    title: "Bill",
    colorClassName: "bg-highlight-pink",
    tags: ["Invoicing", "Subscriptions", "Hybrid pricing", "Tax & payments", "Customer portal"],
    revealDelay: 0.1,
  },
  {
    title: "Grow",
    colorClassName: "bg-success",
    tags: ["Low-balance alerts", "One-click top-ups", "Payment recovery", "Expansion signals", "Churn-risk flags"],
    revealDelay: 0.2,
  },
];

const railsTags = ["Stripe", "Razorpay", "Adyen", "Braintree", "Your warehouse"];

export default function HomeSection4() {
  return (
    <SectionShell variant="soft" padding="standard">
      <SectionContainer className="flex flex-col gap-10 md:gap-12">
        <SectionHeader
          className="max-w-[720px]"
          eyebrow="03 · Everything included"
          title="Meter. Bill. Grow."
          description="The complete usage-based billing stack, finished out of the box — and an agent working every account on top of it. No integration project, no engineering tickets."
        />
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {featureCategories.map((category) => (
            <TagGroup key={category.title} {...category} />
          ))}
          <TagGroup
            title="Your rails"
            colorClassName="bg-warning"
            tags={railsTags}
            revealDelay={0.2}
            className="lg:hidden"
          />
          <p className="text-sm text-text-muted lg:hidden">
            Kribana stays neutral — switch processors without re-platforming your billing.
          </p>
        </div>
        <div
          data-reveal={0.1}
          className="hidden flex-row items-center gap-4 border-t border-border pt-8 lg:flex"
        >
          <span className="text-sm font-semibold">Your rails</span>
          <div className="kb-tag-wrap">
            {railsTags.map((tag) => (
              <span key={tag} className="rounded bg-warning px-3.5 py-2 text-xs font-medium">
                {tag}
              </span>
            ))}
          </div>
          <span className="ml-auto text-xs text-text-muted">
            Kribana stays neutral — switch processors without re-platforming your billing.
          </span>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
