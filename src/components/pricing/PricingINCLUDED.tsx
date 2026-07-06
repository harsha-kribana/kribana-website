import {
  SectionContainer,
  SectionHeader,
  SectionShell,
  SnapCarousel,
  SnapCarouselCard,
} from "@/components/shared";

const categories = [
  {
    title: "Meter",
    dotClass: "bg-primary",
    tags: ["Event ingestion", "Token counting", "Real-time aggregation", "Entitlements"],
  },
  {
    title: "Price",
    dotClass: "bg-brand-purple",
    tags: ["Every pricing model", "Experiments", "Regions & currencies", "Packaging"],
  },
  {
    title: "Collect",
    dotClass: "bg-brand-green",
    tags: ["Credit wallets & top-ups", "Invoicing & tax", "Portal & checkout", "Your processor"],
  },
  {
    title: "Grow",
    dotClass: "bg-brand-rust",
    tags: ["Spend alerts", "Usage forecasting", "Payment recovery", "SOC 2 & GDPR"],
  },
];

export default function PricingINCLUDED() {
  return (
    <SectionShell variant="white" padding="standard">
      <SectionContainer className="flex flex-col gap-12">
        <SectionHeader
          className="max-w-[760px]"
          eyebrow="Every plan"
          title={
            <>
              Nothing gated. <span className="text-text-muted">The whole platform, on every tier.</span>
            </>
          }
        />
        <SnapCarousel trackClassName="lg:grid-cols-4">
          {categories.map((category, index) => (
            <SnapCarouselCard key={category.title} revealDelay={index * 0.08}>
              <div className="kb-card-lift flex h-full flex-col gap-4 rounded-lg bg-surface-soft p-6 md:p-7">
                <div className="flex items-center gap-2.5">
                  <span className={`h-3 w-3 rounded-sm ${category.dotClass}`} />
                  <span className="text-sm font-bold">{category.title}</span>
                </div>
                <div className="kb-tag-wrap">
                  {category.tags.map((tag) => (
                    <span key={tag} className="rounded bg-white px-3.5 py-2 text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </SnapCarouselCard>
          ))}
        </SnapCarousel>
      </SectionContainer>
    </SectionShell>
  );
}
