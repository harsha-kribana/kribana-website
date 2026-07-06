import { SectionContainer, SectionHeader, SectionShell } from "@/components/shared";

export default function PlatformALWAYSONINTRO() {
  return (
    <SectionShell variant="white" padding="platform" className="border-t border-border md:pb-8">
      <SectionContainer>
        <SectionHeader
          className="max-w-[860px]"
          eyebrow="Always on"
          title="Running underneath, without a ticket."
          contentClassName="gap-0"
        />
      </SectionContainer>
    </SectionShell>
  );
}
