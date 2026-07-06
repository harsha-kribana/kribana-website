import RevealOnScroll from "../RevealOnScroll";
import { HomeButton, SectionContainer, SectionShell } from "../shared";
import { routes } from "@/lib/routes";

const PROCESSORS = [{ name: "Stripe" }, { name: "Adyen" }, { name: "Braintree" }];

const INTEGRATIONS = [{ name: "HubSpot" }, { name: "QuickBooks" }, { name: "Avalara" }];

function TrustStrip() {
  return (
    <section className="px-4 pt-8 sm:px-7 sm:pt-14">
      <RevealOnScroll className="mx-auto max-w-[1000px] text-center">
        <div className="font-mono text-[11.5px] uppercase tracking-[0.16em] text-text-muted">
          Runs on your processor · syncs with your stack
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-6 transition-all duration-500 sm:gap-14">
          {PROCESSORS.map((p) => (
            <span
              key={p.name}
              className="text-xl font-bold text-text-secondary transition-colors duration-300 hover:text-ink"
            >
              {p.name}
            </span>
          ))}

          <span className="hidden h-5.5 w-px bg-border-strong md:block" />

          {INTEGRATIONS.map((p) => (
            <span
              key={p.name}
              className="text-xl font-bold text-text-muted transition-colors duration-300 hover:text-ink"
            >
              {p.name}
            </span>
          ))}

          <span className="font-mono text-[12.5px] tracking-[0.04em] text-text-muted">+ more</span>
        </div>

        <p className="mx-auto mt-6 max-w-[620px] text-[15px] leading-relaxed text-text-secondary">
          Stripe acquired Metronome. Adyen acquired Orb. Build billing on them and you&apos;re building on
          your payment processor&apos;s roadmap. Kribana is processor-neutral — switch anytime without
          rebuilding billing.
        </p>
      </RevealOnScroll>
    </section>
  );
}

const heroStats = [
  { label: "Billed this month", value: "$482,190", detail: "↑ 12.4% vs June", detailClass: "text-success" },
  { label: "Active credit wallets", value: "1,284", detail: "96 opened this week", detailClass: "text-on-dark-muted" },
  { label: "Recovered by agent", value: "$18,940", detail: "31 actions in July", detailClass: "text-on-dark-muted", valueClass: "text-warning" },
];

const chartHeights = [38, 46, 42, 55, 50, 63, 58, 72, 66, 80, 76, 92];
const chartDelayClasses = [
  "kb-grow-delay-55",
  "kb-grow-delay-60",
  "kb-grow-delay-65",
  "kb-grow-delay-70",
  "kb-grow-delay-75",
  "kb-grow-delay-80",
  "kb-grow-delay-85",
  "kb-grow-delay-90",
  "kb-grow-delay-95",
  "kb-grow-delay-100",
  "kb-grow-delay-105",
  "kb-grow-delay-110",
] as const;

const agentDelayClasses = [
  "kb-rise-delay-75",
  "kb-rise-delay-92",
  "kb-rise-delay-109",
  "kb-rise-delay-126",
] as const;

const agentFeed = [
  { label: "Top-up link sent", time: "2m ago", message: "Vantor AI wallet hit 6% — one-click top-up emailed to billing owner.", tone: "text-warning" },
  { label: "Payment recovered", time: "41m ago", message: "$1,240 collected for Parsegrid — smart retry after card decline.", tone: "text-success" },
  { label: "Expansion signal", time: "1h ago", message: "Cortexa at 94% of committed usage, 11 days early — flagged to sales.", tone: "text-highlight-pink" },
  { label: "Churn risk", time: "3h ago", message: "Modeseven usage down 68% over 14 days — owner notified with context.", tone: "text-error" },
];

const logos = [
  { name: "parsegrid", className: "font-bold tracking-[-0.015em]" },
  { name: "Vantor", className: "font-semibold uppercase tracking-[0.12em]" },
  { name: "CORTEXA", className: "font-extrabold tracking-[-0.03em]" },
  { name: "relaylane", className: "font-medium italic" },
  { name: "mode/seven", className: "font-bold" },
  { name: "tokenfold", className: "font-semibold tracking-[0.06em]" },
];

export default function HomeSection1() {
  return (
    <SectionShell variant="white" padding="hero">
      <SectionContainer className="flex flex-col items-center gap-7">
        <div className="kb-rise-fast flex items-center gap-2.5 rounded-3xl border border-border px-4 py-2">
          <span className="flex h-2 w-2 animate-pulse rounded-full bg-primary" />
          <span className="text-center text-xs font-medium text-text-secondary">
            Processor-neutral — runs on Stripe, Razorpay, Adyen or Braintree
          </span>
        </div>
        <h1 className="kb-rise kb-rise-delay-08 m-0 max-w-[1100px] text-center font-black uppercase leading-none md:leading-[0.98] kb-heading-hero">
          Complete billing.
          <br />
          Zero engineering.
        </h1>
        <p className="kb-rise kb-rise-delay-18 m-0 max-w-[620px] text-center text-lg font-normal text-text-secondary text-pretty kb-body">
          The complete usage-based billing stack, finished out of the box — and an AI agent working every account on top of it. No integration project, no engineering tickets.
        </p>
        <div className="kb-rise kb-rise-delay-28 mt-1 flex w-full flex-row gap-3 sm:w-auto flex-wrap justify-center">
          <HomeButton href={routes.startFree} className="tracking-[-0.015em]">
            Start free <span aria-hidden="true">→</span>
          </HomeButton>
          <HomeButton href={routes.homePlatform} variant="secondary" className="tracking-[-0.015em]">
            See Kribana <span aria-hidden="true">↓</span>
          </HomeButton>
        </div>
      </SectionContainer>

      <SectionContainer className="kb-rise kb-rise-delay-42 mt-16 box-border w-full rounded-md bg-dark p-[clamp(12px,2vw,20px)]">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-4">
          <div className="flex gap-1.5">
            {[0, 1, 2].map((dot) => (
              <span key={dot} className="h-2.5 w-2.5 rounded-full bg-text-secondary" />
            ))}
          </div>
          <span className="rounded-3xl border border-dark-border px-3.5 py-[5px] text-xs text-on-dark-muted">
            app.kribana.com
          </span>
          <span className="flex items-center gap-[7px] text-xs text-success">
            <span className="h-[7px] w-[7px] animate-kb-blink rounded-full bg-success" />
            Live
          </span>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="box-border flex min-w-[280px] flex-[2_1_480px] flex-col gap-7 rounded-lg border border-dark-border bg-dark-soft p-[clamp(16px,3vw,28px)]">
            <div className="grid grid-cols-[repeat(auto-fit,minmax(120px,1fr))] gap-5">
              {heroStats.map((stat, index) => (
                <div
                  key={stat.label}
                  className={`flex flex-col gap-2 ${index > 0 ? "border-l border-dark-border pl-5" : ""}`}
                >
                  <span className="text-xs text-on-dark-muted">{stat.label}</span>
                  <span
                    className={`text-[30px] font-bold tracking-[-0.5px] kb-stat ${stat.valueClass ?? "text-surface-soft"}`}
                  >
                    {stat.value}
                  </span>
                  <span className={`text-xs ${stat.detailClass}`}>{stat.detail}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-grow flex-col gap-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-on-dark-muted">Metered revenue · daily</span>
                <span className="text-xs text-on-dark-muted">July 2026</span>
              </div>
              <div className="flex h-[150px] items-end gap-2">
                {chartHeights.map((height, index) => (
                  <div
                    key={index}
                    className={`flex-1 rounded-t-[3px] origin-bottom kb-grow-bar ${chartDelayClasses[index]} ${index === chartHeights.length - 1 ? "bg-warning" : "bg-primary"}`}
                    style={{ height: `${height}%` }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="box-border flex min-w-[260px] flex-[1_1_320px] flex-col gap-4 rounded-lg border border-dark-border bg-dark-soft p-6">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-surface-soft">Agent activity</span>
              <span className="rounded-xl bg-warning px-2.5 py-[3px] text-xs font-medium text-ink">
                Autopilot on
              </span>
            </div>
            <div className="flex flex-col gap-2.5">
              {agentFeed.map((item, index) => (
                <div
                  key={item.label}
                  className={`kb-rise-fast ${agentDelayClasses[index]} flex flex-col gap-1.5 rounded-lg border border-dark-border bg-dark-elevated px-4 py-3.5`}
                >
                  <div className="flex justify-between">
                    <span className={`text-xs font-semibold ${item.tone}`}>{item.label}</span>
                    <span className="text-xs text-on-dark-muted">{item.time}</span>
                  </div>
                  <span className="text-xs leading-normal text-[#C9C8C5]">{item.message}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </SectionContainer>

      <TrustStrip />

      {/* <SectionContainer className="kb-rise kb-rise-delay-6 mt-12 flex flex-col items-center gap-6 md:mt-14">
        <span className="text-center text-xs text-text-secondary">
          Metering 400M+ events a month for usage-based teams
        </span>
        <div className="w-full overflow-hidden kb-marquee-mask">
          <div className="flex w-max animate-kb-marquee">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex items-center gap-12 pr-12 md:gap-18 md:pr-18">
                {logos.map((logo) => (
                  <span
                    key={`${copy}-${logo.name}`}
                    className={`whitespace-nowrap text-lg text-text-secondary md:text-[17px] ${logo.className}`}
                  >
                    {logo.name}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </SectionContainer> */}
    </SectionShell>
  );
}
