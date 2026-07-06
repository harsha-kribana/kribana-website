import FeatureSection from "../shared/FeatureSection";
import { routes } from "@/lib/routes";

const invoices = [
  { id: "INV-2041 · July usage", amount: "$8,412.20", status: "Open", statusClass: "bg-warning" },
  { id: "INV-1988 · June usage", amount: "$7,904.75", status: "Paid", statusClass: "bg-success" },
  { id: "INV-1902 · May usage", amount: "$6,238.90", status: "Paid", statusClass: "bg-success" },
];

const invoiceHeaderGridClassName =
  "grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 lg:grid-cols-[1fr_110px_90px] lg:gap-3";

export default function HomeSection8() {
  return (
    <FeatureSection
      id="wallets"
      badge="Wallets & invoicing"
      badgeClassName="bg-brand-green"
      shellClassName="bg-brand-green"
      mockupShadow="green"
      title="Money, handled"
      description="Credit wallets with auto top-up, invoices that reconcile themselves, payments on the processor you choose, and usage forecasts your finance team can actually plan around."
      cta={{ label: "Learn more", href: routes.platformWallets }}
    >
      <div className="flex flex-col items-start gap-3 border-b border-border p-4 md:px-6 md:py-6 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-xs text-text-muted">Acme Labs · credit wallet</span>
          <span className="text-3xl font-bold tracking-[-0.005em] md:text-[28px]">12,400 credits</span>
        </div>
        <div className="flex flex-col items-start gap-2 lg:items-end">
          <span className="rounded-xl bg-success px-3 py-1 text-xs font-medium">Auto top-up on</span>
          <span className="text-xs text-text-muted">Refills at 1,000 · $500</span>
        </div>
      </div>
      <div className="flex flex-col gap-2 border-b border-border px-4 py-4 md:px-6">
        <div className="flex justify-between gap-3 text-xs text-text-muted">
          <span className="min-w-0">Burn-down · this cycle</span>
          <span className="shrink-0 whitespace-nowrap">62% consumed</span>
        </div>
        <div className="h-2 overflow-hidden rounded bg-surface-soft">
          <div className="h-2 w-[62%] rounded bg-brand-green" />
        </div>
      </div>
      <div
        className={`${invoiceHeaderGridClassName} border-b border-border px-4 py-3 text-xs font-medium text-text-muted md:px-6`}
      >
        <span>Invoice</span>
        <span className="kb-table-col-right">Amount</span>
        <span className="kb-table-col-right hidden lg:block">Status</span>
      </div>
      {invoices.map((invoice) => (
        <div
          key={invoice.id}
          className="flex items-start justify-between gap-3 border-b border-surface-soft px-4 py-[13px] text-xs last:border-b-0 md:px-6 lg:grid lg:items-center lg:gap-3 lg:[grid-template-columns:1fr_110px_90px]"
        >
          <div className="flex min-w-0 flex-1 flex-col gap-2 pr-1">
            <span className="break-words font-medium">{invoice.id}</span>
            <span
              className={`inline-flex w-fit rounded-xl px-2.5 py-0.5 font-medium lg:hidden ${invoice.statusClass}`}
            >
              {invoice.status}
            </span>
          </div>
          <span className="shrink-0 whitespace-nowrap font-semibold lg:font-normal lg:kb-table-col-right">{invoice.amount}</span>
          <span className="kb-table-col-right hidden lg:block">
            <span className={`rounded-xl px-2.5 py-0.5 font-medium ${invoice.statusClass}`}>
              {invoice.status}
            </span>
          </span>
        </div>
      ))}
    </FeatureSection>
  );
}
