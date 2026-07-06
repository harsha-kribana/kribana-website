import { SectionContainer, SectionEyebrow, SectionShell } from "../shared";
import { routes } from "@/lib/routes";

const pricingModels = [
  { label: "Usage-based", href: routes.homeMetering },
  { label: "Subscriptions", href: routes.homePricingEngine },
  { label: "Per-seat", href: routes.homePricingEngine },
  { label: "Tiered", href: routes.homePricingEngine },
  { label: "Hybrid", href: routes.homePricingEngine },
  { label: "Enterprise commits", href: routes.homePricingEngine },
  { label: "Credits", href: routes.homeWallets },
  { label: "Wallets", href: routes.homeWallets },
];

export default function HomeSection5() {
  return (
    <SectionShell id="platform" variant="white" padding="platform">
      <SectionContainer className="flex flex-col gap-5" data-reveal={0}>
        <SectionEyebrow>04 · The platform</SectionEyebrow>
        <h2 className="m-0 max-w-[860px] kb-heading-section">
          One platform, from metered event to money in the bank.{" "}
          <span className="text-text-muted">Shipped finished, run by your ops team.</span>
        </h2>
        <div className="mt-2 flex flex-col flex-wrap gap-2">
          <span className="mr-2 text-sm font-semibold">Every model, natively</span>
          <div className="kb-tag-wrap">
            {pricingModels.map((model) => (
              <a key={model.label} href={model.href} className="kb-anchor-chip">
                {model.label}
              </a>
            ))}
          </div>
          <span className="ml-0 text-xs text-text-muted md:ml-2">
            Mix them across products, regions and currencies — all from the dashboard.
          </span>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
