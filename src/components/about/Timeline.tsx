import { SectionContainer, SectionShell } from "@/components/shared";

const timelineItems: {
  title: string;
  content: React.ReactNode;
  isLast?: boolean;
}[] = [
  {
    title: "Voiz, Keka, and others",
    content:
      "At every company I worked at, I was the person evaluating billing platforms. Every time, none of them handled what we actually needed. So we built it internally. Maintained it. Debugged it. Quarter after quarter — then I'd join the next company and do the exact same thing all over again.",
  },
  {
    title: "The realization",
    content: (
      <>
        At some point I stopped blaming the individual platforms and realized the entire category had decided
        &quot;ship an API and let the customer build the rest&quot; was good enough.{" "}
        <strong className="font-semibold text-ink">Everyone shipped homework.</strong>
      </>
    ),
  },
  {
    title: "Built on proven ground",
    content:
      "Kribana isn't a first attempt. It runs on technology that has already processed checkout, renewals, upsells, and metering in production — sharpened and repositioned around one idea: billing should ship complete.",
  },
  {
    title: "Today — Kribana",
    content:
      "Kribana is the platform I kept looking for. Complete billing in a box. Every problem I hit across multiple companies — bill shock, pricing changes requiring engineers, credits that confused customers, edge cases that never stopped — is solved by design, not patched on after.",
    isLast: true,
  },
];

export default function Timeline() {
  return (
    <SectionShell variant="soft" padding="standard">
      <SectionContainer className="mx-auto flex max-w-[760px] flex-col">
        {timelineItems.map((item) => (
          <div key={item.title} className="group flex gap-6 sm:gap-8">
            <div className="flex flex-col items-center">
              <span
                className={`mt-1.5 h-3.5 w-3.5 shrink-0 rounded-full transition-colors duration-300 ${
                  item.isLast ? "bg-primary ring-4 ring-primary/15" : "bg-border group-hover:bg-primary"
                }`}
              />
              {!item.isLast ? (
                <div aria-hidden="true" className="my-1.5 w-[2px] flex-1 bg-border/70" />
              ) : null}
            </div>
            <div className={`min-w-0 flex-1 ${item.isLast ? "" : "pb-12"}`}>
              <div
                className={`text-xs font-semibold uppercase tracking-wider transition-colors duration-300 ${
                  item.isLast ? "text-primary-active" : "text-text-secondary group-hover:text-primary"
                }`}
              >
                {item.title}
              </div>
              <p className="mt-4 text-lg text-text-secondary kb-body-loose">{item.content}</p>
            </div>
          </div>
        ))}
      </SectionContainer>
    </SectionShell>
  );
}
