import Image from "next/image";
import { SectionContainer, SectionEyebrow, SectionShell } from "@/components/shared";
import { routes } from "@/lib/routes";

export default function FounderCard() {
  return (
    <SectionShell variant="white" padding="standard" className="border-t border-border">
      <SectionContainer className="mx-auto max-w-[760px]">


        <div className="overflow-hidden rounded-xl border border-border bg-surface-soft">
          <div className="flex flex-col sm:flex-row">
            <div className="flex items-center gap-5 border-b border-border bg-white p-6 sm:w-[240px] sm:shrink-0 sm:flex-col sm:items-start sm:gap-4 sm:border-b-0 sm:border-r sm:p-8">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border border-border">
                <Image
                  src="/assets/images/founder-image.jpeg"
                  alt="Naman Gupta, Founder of Kribana"
                  width={80}
                  height={80}
                  className="h-full w-full object-cover"
                  priority
                  sizes="80px"
                />
              </div>
              <div className="min-w-0">
                <div className="text-lg font-bold tracking-[-0.02em] text-ink">Naman Gupta</div>
                <div className="mt-1 text-sm text-text-secondary">Founder, Kribana</div>
              </div>
            </div>

            <div className="flex min-w-0 flex-1 flex-col justify-center gap-5 p-6 sm:p-8">
              <p className="m-0 text-base leading-relaxed text-text-secondary sm:text-lg kb-body-loose">
                Built Kribana after shipping billing infrastructure at Voiz, Keka, and others — and
                hitting the same gaps every time.
              </p>
              <a
                href={routes.mailto}
                className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-ink no-underline transition-colors hover:text-primary-active"
              >
                hello@kribana.com <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
