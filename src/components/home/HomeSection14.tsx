import {
  PricingTierCard,
  SectionContainer,
  SectionHeader,
  SectionShell,
  SnapCarousel,
  SnapCarouselCard,
} from "../shared";
import { getPricingTiers } from "@/data/pricingTiers";

const pricingTiers = getPricingTiers("home");

export default function HomeSection14() {
  return (
    <SectionShell id="pricing" variant="white" padding="large">
      <SectionContainer className="flex flex-col gap-12">
        <SectionHeader
          eyebrow="08 · Pricing"
          title={
            <>
              Priced like you price.{" "}
              <span className="text-text-muted">Usage-based, shrinking as you scale.</span>
            </>
          }
        />
        <SnapCarousel>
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
