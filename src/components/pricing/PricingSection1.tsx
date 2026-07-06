import {
  PricingTierCard,
  SectionContainer,
  SectionEyebrow,
  SectionShell,
  SnapCarousel,
  SnapCarouselCard,
} from "@/components/shared";
import { getPricingTiers } from "@/data/pricingTiers";

const pricingTiers = getPricingTiers("pricing");

export default function PricingSection1() {
  return (
    <SectionShell variant="white" padding="standard">
      <SectionContainer className="flex flex-col gap-12">
        <div className="flex max-w-[820px] flex-col gap-5">
          <SectionEyebrow className="kb-rise-fast">Pricing</SectionEyebrow>
          <h1 className="kb-rise kb-rise-delay-08 m-0 font-black uppercase kb-heading-hero">
            Priced like
            <br />
            you price.
          </h1>
          <p className="kb-rise kb-rise-delay-18 m-0 max-w-[620px] text-lg text-text-secondary text-pretty kb-body">
            A percentage of billed revenue that shrinks as you scale. No per-event fees, no seat licenses, no
            platform tax.
          </p>
        </div>
        <SnapCarousel revealDelay={0.24}>
          {pricingTiers.map(({ revealDelay, ...tier }) => (
            <SnapCarouselCard key={tier.name} revealDelay={revealDelay}>
              <PricingTierCard {...tier} />
            </SnapCarouselCard>
          ))}
        </SnapCarousel>
      </SectionContainer>
    </SectionShell>
  );
}
