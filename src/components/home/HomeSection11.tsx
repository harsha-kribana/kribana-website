import {
  MockupCard,
  SectionContainer,
  SectionEyebrow,
  SectionShell,
  StatList,
} from "../shared";

const stats = [
  { label: "Failed payments recovered", value: "up to 71%", highlight: false },
  { label: "Median time from signal to action", value: "38 seconds", highlight: false },
  { label: "Engineering tickets required", value: "0", highlight: true },
];

const notifications = [
  {
    time: "6:03 AM — Saturday",
    tag: "wallet.low_balance",
    message: "Parsegrid's wallet dropped to 3% mid-batch-job. Top-up link sent.",
    variant: "light" as const,
    tilt: "kb-float-tilt-left",
    delay: "",
  },
  {
    time: "6:09 AM",
    tag: "wallet.topped_up",
    message: "Paid in 6 minutes. $4,200 added. Their pipeline never stopped.",
    variant: "light" as const,
    tilt: "kb-float-tilt-right",
    delay: "kb-float-card--2",
  },
  {
    time: "9:30 AM — your inbox",
    tag: "digest",
    message: '"While you were out: 3 top-ups, 1 recovery, 1 expansion flagged. Net +$7,120."',
    variant: "dark" as const,
    tilt: "kb-float-tilt-subtle",
    delay: "kb-float-card--4",
  },
];

export default function HomeSection11() {
  return (
    <SectionShell variant="dark" padding="standard">
      <SectionContainer className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2 md:gap-20">
        <div data-reveal={0} className="flex flex-col gap-6">
          <SectionEyebrow variant="dark">05 · Why it matters</SectionEyebrow>
          <h2 className="m-0 font-extrabold uppercase text-white kb-heading-manifesto">
            Dashboards report.
            <br />
            <span className="text-warning">Kribana acts.</span>
          </h2>
          <p className="m-0 max-w-[480px] text-base text-text-soft text-pretty kb-body">
            Bill shock, failed charges, wallets that quietly hit zero — by the time they reach a report, the money is already gone. Kribana catches each moment as it happens and acts within seconds, while it&apos;s still worth something.
          </p>
          <StatList items={stats} variant="dark" />
        </div>
        <div
          data-reveal={0.15}
          className="flex flex-col items-center gap-3.5 rounded-lg bg-brand-blue px-4 py-14 md:px-12"
        >
          {notifications.map((note) => (
            <div
              key={note.time}
              className={`w-full max-w-[440px] kb-float-card ${note.delay}`}
            >
              <MockupCard
                shadow="float"
                className={`px-5 py-4 ${note.tilt} ${note.variant === "dark" ? "bg-ink" : ""}`}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between">
                    <span
                      className={`text-xs font-semibold ${note.variant === "dark" ? "text-warning" : ""}`}
                    >
                      {note.time}
                    </span>
                    <span className="text-xs text-text-muted">{note.tag}</span>
                  </div>
                  <span
                    className={`text-sm kb-caption ${note.variant === "dark" ? "text-surface-soft" : "text-text-secondary"}`}
                  >
                    {note.message}
                  </span>
                </div>
              </MockupCard>
            </div>
          ))}
        </div>
      </SectionContainer>
    </SectionShell>
  );
}
