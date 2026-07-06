import FeatureSection from "../shared/FeatureSection";
import LiveEventsCounter from "../shared/LiveEventsCounter";
import { routes } from "@/lib/routes";

const tableRows = [
  { time: "14:02:11", event: "gpt4o.completion_tokens", quantity: "48,120", credits: "96.24" },
  { time: "14:02:09", event: "embeddings.api_call", quantity: "1,204", credits: "12.04" },
  { time: "14:01:58", event: "vector.storage_gb_hour", quantity: "312", credits: "3.12" },
  { time: "14:01:44", event: "agent.run_seconds", quantity: "9,860", credits: "49.30" },
  { time: "14:01:31", event: "gpt4o.completion_tokens", quantity: "22,410", credits: "44.82" },
];

const tableGridClassName =
  "grid grid-cols-[64px_minmax(0,1fr)_88px] gap-x-2 md:grid-cols-[90px_minmax(0,1fr)_110px] md:gap-x-3 lg:grid-cols-[90px_minmax(0,1fr)_110px_110px]";

export default function HomeSection6() {
  return (
    <FeatureSection
      id="metering"
      badge="Metering"
      badgeClassName="bg-primary"
      shellClassName="bg-primary"
      mockupShadow="primary"
      title="Meter every event"
      description="Tokens, API calls, compute seconds, seats — one ingestion pipe, aggregated in real time. Every unit your product emits becomes a billable line — and a real-time entitlement check — the moment it happens."
      cta={{ label: "Learn more", href: routes.platformMetering }}
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-4 md:px-6 md:py-[18px]">
        <span className="text-sm font-semibold">Usage events</span>
        <span className="flex items-center gap-[7px] text-xs text-primary-active">
          <span className="h-[7px] w-[7px] animate-kb-blink rounded-full bg-primary" />
          Streaming live
        </span>
      </div>
      <div
        className={`${tableGridClassName} border-b border-border px-4 py-3 text-xs font-medium text-text-muted md:px-6`}
      >
        <span>Time</span>
        <span>Event</span>
        <span className="kb-table-col-right">Quantity</span>
        <span className="kb-table-col-right hidden lg:block">Credits</span>
      </div>
      {tableRows.map((row) => (
        <div
          key={row.time + row.event}
          className={`${tableGridClassName} border-b border-surface-soft px-4 py-[13px] text-xs last:border-b-0 md:px-6`}
        >
          <span className="shrink-0 whitespace-nowrap text-text-muted">{row.time}</span>
          <span className="min-w-0 break-all font-medium">{row.event}</span>
          <span className="shrink-0 whitespace-nowrap tabular-nums kb-table-col-right">{row.quantity}</span>
          <span className="kb-table-col-right hidden font-semibold lg:block">{row.credits}</span>
        </div>
      ))}
      <div className="bg-surface-soft px-4 py-4 text-xs md:px-6 lg:flex lg:justify-between">
        <span className="text-text-secondary kb-stat break-words">
          <LiveEventsCounter />
          <span className="font-semibold text-ink lg:hidden"> 0 dropped</span>
        </span>
        <span className="hidden font-semibold lg:block">0 dropped</span>
      </div>
    </FeatureSection>
  );
}
