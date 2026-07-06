import { SectionContainer, SectionShell } from "@/components/shared";

const rails = ["Stripe", "Razorpay", "Adyen", "Braintree"];

export default function PlatformRAILS() {
  return (
    <SectionShell variant="soft" padding="compact">
      <SectionContainer className="flex flex-col gap-4 lg:flex-row lg:items-center">
        <span className="text-sm font-semibold">Your rails</span>
        <div className="kb-tag-wrap">
          {rails.map((rail) => (
            <span key={rail} className="rounded bg-warning px-3.5 py-2 text-xs font-medium">
              {rail}
            </span>
          ))}
        </div>
        <span className="text-xs text-text-muted lg:ml-auto">
          Processor-neutral — switch rails without re-platforming your billing.
        </span>
      </SectionContainer>
    </SectionShell>
  );
}
