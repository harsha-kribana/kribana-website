import { HomeButton, SectionContainer, SectionEyebrow, SectionShell } from "@/components/shared";
import { routes } from "@/lib/routes";

export default function PlatformHERO() {
  return (
    <SectionShell variant="white" padding="hero" className="border-b border-border md:pb-[72px]">
      <SectionContainer className="flex flex-col items-start gap-6">
        <SectionEyebrow className="kb-rise-fast">The platform</SectionEyebrow>
        <h1 className="kb-rise kb-rise-delay-08 m-0 max-w-[1000px] font-black uppercase kb-heading-hero">
          The whole stack.
          <br />
          Finished.
        </h1>
        <p className="kb-rise kb-rise-delay-18 m-0 max-w-[640px] text-lg text-text-secondary text-pretty kb-body">
          From metered event to money in the bank — metering, pricing, wallets, invoicing, payments and a
          customer portal, run from one dashboard. No integration project, no engineering tickets.
        </p>
        <div className="kb-rise kb-rise-delay-24 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <HomeButton href={routes.startFree}>
            Start free <span aria-hidden="true">→</span>
          </HomeButton>
          <HomeButton href={routes.pricing} variant="secondary">
            See pricing <span aria-hidden="true">→</span>
          </HomeButton>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
