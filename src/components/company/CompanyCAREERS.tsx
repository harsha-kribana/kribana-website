import { SectionContainer, SectionHeader, SectionShell } from "@/components/shared";

const roles = [
  {
    title: "Staff Engineer, Metering",
    focus: "Distributed systems, real-time aggregation",
    location: "Remote",
  },
  {
    title: "Product Engineer, Agent",
    focus: "LLM systems, decisioning, guardrails",
    location: "Remote",
  },
  {
    title: "Design Engineer, Portal",
    focus: "Checkout & self-serve surfaces",
    location: "Bengaluru",
  },
  {
    title: "Founding GTM",
    focus: "SaaS & AI-native companies",
    location: "San Francisco",
  },
];

export default function CompanyCAREERS() {
  return (
    <SectionShell id="careers" variant="soft" padding="large">
      <SectionContainer className="flex flex-col gap-10 md:gap-12">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            eyebrow="Careers"
            title={
              <>
                Build the billing layer <span className="text-text-muted">the AI economy runs on.</span>
              </>
            }
          />
          <span className="text-sm text-text-secondary">Remote-first · Bengaluru & San Francisco hubs</span>
        </div>
        <div className="flex flex-col">
          {roles.map((role, index) => (
            <a
              key={role.title}
              href="mailto:hello@kribana.com"
              className={`flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-border px-4 py-8 text-ink no-underline transition-colors duration-200 hover:bg-black/5 md:px-0 md:py-[26px] ${
                index === roles.length - 1 ? "border-b" : ""
              }`}
            >
              <span className="min-w-[240px] flex-[2_1_240px] text-lg font-bold">{role.title}</span>
              <span className="min-w-[200px] flex-[1_1_200px] whitespace-nowrap text-sm text-text-secondary md:text-[13px]">
                {role.focus}
              </span>
              <span className="shrink-0 text-sm text-text-muted md:text-[13px]">{role.location}</span>
              <span className="shrink-0 text-sm font-semibold md:ml-auto md:text-[13px]">Apply →</span>
            </a>
          ))}
        </div>
        <span className="text-sm text-text-secondary">
          Don&apos;t see your role? Write to{" "}
          <a href="mailto:hello@kribana.com" className="font-semibold text-ink">
            hello@kribana.com
          </a>{" "}
          anyway.
        </span>
      </SectionContainer>
    </SectionShell>
  );
}
