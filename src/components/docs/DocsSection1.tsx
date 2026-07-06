import { HomeButton, SectionContainer, SectionEyebrow, SectionShell, SplitColumn, SplitSection } from "@/components/shared";
import { routes } from "@/lib/routes";

const quickstartComments = `# 1. Send a usage event
curl https://api.kribana.com/v1/events \\
  -H `;

const quickstartJson = `{
    "customer": "acme_labs",
    "event": "gpt4o.completion_tokens",
    "quantity": 48120
  }`;

const quickstartFooter = `

# 2. That's the integration.
# Pricing, wallets, invoices and the portal
# are configured in the dashboard.`;

export default function DocsSection1() {
  return (
    <SectionShell variant="white" padding="standard">
      <SectionContainer>
        <SplitSection>
          <SplitColumn className="flex flex-col items-start gap-6">
          <SectionEyebrow className="kb-rise-fast">Documentation</SectionEyebrow>
          <h1 className="kb-rise kb-rise-delay-08 m-0 font-black uppercase kb-heading-hero">
            One event.
            <br />
            Then billing.
          </h1>
          <p className="kb-rise kb-rise-delay-18 m-0 text-lg text-text-secondary text-pretty kb-body">
            The integration is one event stream. Everything after — pricing, wallets, invoices, portal — is
            configuration, not code.
          </p>
          <div className="kb-rise kb-rise-delay-24 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <HomeButton href={routes.docsGuides}>
              Browse guides <span aria-hidden="true">↓</span>
            </HomeButton>
            <HomeButton href={routes.docsApi} variant="secondary">
              API reference <span aria-hidden="true">→</span>
            </HomeButton>
          </div>
          </SplitColumn>

          <SplitColumn className="flex flex-col gap-5 rounded-lg bg-ink p-6 md:p-8 kb-rise kb-rise-delay-12">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <SectionEyebrow variant="on-dark">Quickstart · send your first event</SectionEyebrow>
            <span className="text-xs text-text-muted">~5 minutes</span>
          </div>
          <pre className="kb-mono m-0 overflow-x-auto whitespace-pre text-xs text-surface-soft kb-body md:text-[13.5px]">
            <span className="text-text-muted">{quickstartComments}</span>
            <span className="text-warning">&quot;Authorization: Bearer $KRIBANA_KEY&quot;</span>
            <span className="text-text-muted">{` \\
  -d '`}</span>
            <span className="text-warning">{quickstartJson}</span>
            <span className="text-warning">&apos;</span>
            <span className="text-text-muted">{quickstartFooter}</span>
          </pre>
          <div className="flex flex-col items-start justify-between gap-2 border-t border-dark-border pt-4 sm:flex-row sm:items-center">
            <span className="text-xs text-text-muted">Node · Python · Go · Ruby · REST</span>
            <span className="text-xs font-semibold text-success">✓ Billable the moment it lands</span>
          </div>
          </SplitColumn>
        </SplitSection>
      </SectionContainer>
    </SectionShell>
  );
}
