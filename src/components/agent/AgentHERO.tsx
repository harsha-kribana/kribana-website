import {
  HomeButton,
  MockupCard,
  SectionContainer,
  SectionEyebrow,
  SectionShell,
} from "@/components/shared";
import { routes } from "@/lib/routes";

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

export default function AgentHERO() {
  return (
    <SectionShell variant="dark" padding="standard">
      <SectionContainer className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1fr_460px] lg:gap-20">
        <div className="flex flex-col items-start gap-6">
          <span className="kb-rise-fast kb-feature-badge bg-warning text-ink">The agent</span>
          <h1 className="kb-rise kb-rise-delay-08 m-0 font-black uppercase text-white kb-heading-hero">
            Revenue&apos;s
            <br />
            <span className="text-warning">night shift.</span>
          </h1>
          <p className="kb-rise kb-rise-delay-18 m-0 max-w-[520px] text-lg text-text-soft text-pretty kb-body">
            An agent on every account, around the clock. It watches balances and usage curves, tops up wallets,
            recovers failed payments, flags churn and drafts expansion offers — autonomously, or with your approval.
          </p>
          <div className="kb-rise kb-rise-delay-24 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <HomeButton href={routes.startFree} variant="warning">
              Turn it on <span aria-hidden="true">→</span>
            </HomeButton>
            <HomeButton
              href={routes.agentPlaybooks}
              variant="secondary"
              className="border-text-secondary text-surface-soft hover:bg-white/10 hover:text-surface-soft"
            >
              See the playbooks <span aria-hidden="true">↓</span>
            </HomeButton>
          </div>
        </div>
        <div className="kb-rise kb-rise-delay-3 flex flex-col gap-3.5">
          {notifications.map((note) => (
            <div key={note.time} className={`w-full kb-float-card ${note.delay}`}>
              <MockupCard
                shadow="float"
                className={`px-5 py-4 ${note.tilt} ${note.variant === "dark" ? "bg-dark-surface" : ""}`}
              >
                <div className="flex flex-col gap-1.5">
                  <div className="flex flex-col items-start justify-between gap-1 sm:flex-row sm:items-center">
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
