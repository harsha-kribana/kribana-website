import { SectionContainer, SectionHeader, SectionShell, SplitColumn, SplitSection } from "@/components/shared";

const engineItems = [
  "Checkout — you build it",
  "Portal — you build it",
  "Upgrade flows — you build them",
  "Entitlements — you build them",
  "Recovery — you build it",
];

const kribanaItems = [
  "Checkout — in the box",
  "Portal — in the box",
  "Upgrade flows — in the box",
  "Entitlements — in the box",
  "Recovery — in the box",
];

export default function CompanySTORY() {
  return (
    <SectionShell variant="dark" padding="large">
      <SectionContainer>
        <SplitSection align="start" className="gap-x-16 gap-y-8">
          <SplitColumn>
            <SectionHeader
              variant="dark"
              eyebrow="Why we exist"
              title="Billing platforms ship homework."
            />
          </SplitColumn>
          <SplitColumn className="flex flex-col gap-6 text-base text-border-strong kb-body-loose md:text-[17px]">
          <p className="m-0 text-pretty">
            AI turned pricing into a moving target — tokens, credits, hybrid plans, usage that swings by the hour.
            The billing market&apos;s answer was API-first engines: Orb, Lago, Metronome hand your engineers the
            primitives and leave checkout, the portal, upgrade flows, entitlements and recovery for them to build.
            Six months of homework before you can bill, and a sprint every time GTM wants to change a price.
          </p>
          <p className="m-0 text-pretty">
            We&apos;d already built the finished version. Kribana runs on proven technology from our prior product,
            Simplify, which ran checkout, renewals, upsells and metering in production. We know what complete looks
            like, because we&apos;ve operated it.
          </p>
          <p className="m-0 text-pretty">
            So Kribana is the opposite of an engine:{" "}
            <span className="font-semibold text-white">
              complete billing in a box, operated by the people who own revenue.
            </span>{" "}
            Checkout, portal, pricing, wallets, entitlements and recovery — finished on day one, run from a dashboard
            by non-engineers, with a full API underneath when you want it.
          </p>
          <div className="mt-3 grid grid-cols-1 overflow-hidden rounded-lg border border-dark-border md:grid-cols-2">
            <div className="flex flex-col gap-3 border-b border-dark-border bg-dark-soft px-7 py-6 md:border-b-0 md:border-r">
              <span className="kb-mono text-xs font-semibold tracking-wider text-text-muted">
                API-FIRST ENGINES
              </span>
              <div className="flex flex-col gap-2 text-sm md:text-[13px]">
                {engineItems.map((item) => (
                  <span key={item} className="flex gap-2.5">
                    <span className="text-error">✕</span>
                    {item}
                  </span>
                ))}
              </div>
              <span className="mt-1 text-xs text-text-muted">≈ 6 months of engineering</span>
            </div>
            <div className="flex flex-col gap-3 bg-dark-soft px-7 py-6">
              <span className="kb-mono text-xs font-semibold tracking-wider text-warning">KRIBANA</span>
              <div className="flex flex-col gap-2 text-sm text-surface-soft md:text-[13px]">
                {kribanaItems.map((item) => (
                  <span key={item} className="flex gap-2.5">
                    <span className="text-success">✓</span>
                    {item}
                  </span>
                ))}
              </div>
              <span className="mt-1 text-xs text-success">Day one. Run by GTM.</span>
            </div>
          </div>
          </SplitColumn>
        </SplitSection>
      </SectionContainer>
    </SectionShell>
  );
}
