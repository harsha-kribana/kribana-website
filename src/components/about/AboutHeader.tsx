import { SectionContainer, SectionEyebrow, SectionShell } from "@/components/shared";

export default function AboutHeader() {
  return (
    <SectionShell variant="white" padding="hero" className="border-b border-border">
      <SectionContainer className="flex flex-col items-center text-center">
        <SectionEyebrow className="kb-rise-fast">Why this exists</SectionEyebrow>
        <h1 className="kb-rise kb-rise-delay-08 m-0 mt-6 max-w-[1100px] text-balance font-black uppercase text-ink kb-heading-hero">
          Everyone shipped homework.
          <br />
          Nobody shipped complete billing.
        </h1>
      </SectionContainer>
    </SectionShell>
  );
}
