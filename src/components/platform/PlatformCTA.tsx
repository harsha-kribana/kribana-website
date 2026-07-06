import { HomeButton, SectionContainer, SectionShell } from "@/components/shared";
import { routes } from "@/lib/routes";

export default function PlatformCTA() {
  return (
    <SectionShell variant="white" padding="cta">
      <SectionContainer className="flex flex-col gap-7">
        <h2 className="cta-title m-0 max-w-[900px] uppercase kb-heading-hero">
          Send your first event today.
        </h2>
        <div className="flex flex-col gap-3 sm:flex-row">
          <HomeButton href={routes.startFree}>
            Start free <span aria-hidden="true">→</span>
          </HomeButton>
          <HomeButton href={routes.docs} variant="secondary">
            Read the docs <span aria-hidden="true">→</span>
          </HomeButton>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
