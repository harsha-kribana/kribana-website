import { SectionContainer, SectionHeader, SectionShell } from "@/components/shared";

const principles = [
  {
    number: "01",
    numberClass: "text-primary",
    title: "Ship finished",
    description:
      "If a customer has to build checkout, a portal, or dunning on top of us, we haven't shipped a product — we've shipped homework. Everything billing needs works on day one, on the processor you choose.",
  },
  {
    number: "02",
    numberClass: "text-brand-purple",
    title: "GTM runs it",
    description:
      "Pricing, packaging, experiments and recovery belong to the people who own revenue — operated from a dashboard, no tickets. The full API stays underneath for the day engineering wants it.",
  },
  {
    number: "03",
    numberClass: "text-brand-rust",
    title: "Act, don't report",
    description:
      "A dashboard that watches revenue leak is a spectator. Software that notices the moment and does something about it — that's the standard we build to.",
  },
];

export default function CompanyPRINCIPLES() {
  return (
    <SectionShell variant="white" padding="large">
      <SectionContainer className="flex flex-col gap-10 md:gap-12">
        <SectionHeader
          className="max-w-[760px]"
          eyebrow="Principles"
          title="Three things we won't compromise."
        />
        <div className="flex flex-col">
          {principles.map((principle, index) => (
            <div
              key={principle.number}
              className={`flex flex-wrap w-full items-start justify-between gap-x-10 gap-y-6 border-t border-border px-4 py-8 md:px-0 md:py-10 ${
                index === principles.length - 1 ? "border-b" : ""
              }`}
            >
              <div className="flex flex-wrap items-start gap-x-3 gap-y-2 md:gap-x-10">
                <span
                  className={`shrink-0 text-3xl font-extrabold leading-none tracking-[-0.02em] md:text-[52px] ${principle.numberClass}`}
                >
                  {principle.number}
                </span>
                <span className="min-w-[220px] flex-1 text-3xl font-bold leading-tight tracking-[-0.005em] md:text-[26px]">
                  {principle.title}
                </span>
              </div>
              <p className="m-0 max-w-[640px] flex-[2_1_320px] text-base text-text-secondary text-pretty kb-body-loose">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
