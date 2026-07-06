import { HomeButton, SectionContainer, SectionShell } from "../shared";
import { routes } from "@/lib/routes";

export default function HomeSection15() {
  return (
    <SectionShell variant="soft" padding="cta">
      <SectionContainer data-reveal={0} className="flex flex-col gap-7">
        <h2 className="cta-title m-0 max-w-[1000px]">
          Ships finished. Grows on its own.
        </h2>
        <p className="m-0 max-w-[560px] text-lg text-text-secondary text-pretty kb-body">
          Send your first event today. Bill your first customer this week. Let the agent take the night shift.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <HomeButton href={routes.startFree}>
            Start free <span aria-hidden="true">→</span>
          </HomeButton>
          <HomeButton href={routes.demo} variant="secondary">
            Book a demo <span aria-hidden="true">↗</span>
          </HomeButton>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
