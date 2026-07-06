import Link from "next/link";
import {
  SectionContainer,
  SectionHeader,
  SectionShell,
  SnapCarousel,
  SnapCarouselCard,
} from "@/components/shared";

const guides = [
  {
    href: "/docs/guide/quickstart",
    badge: "Start here",
    badgeClass: "bg-error",
    title: "Send your first event",
    description: "Authenticate, send a usage event, and watch it appear in the dashboard in real time.",
    duration: "5 min →",
  },
  {
    href: "/docs/guide/pricing",
    badge: "Pricing",
    badgeClass: "bg-highlight-pink",
    title: "Model your pricing",
    description: "Subscriptions, usage, credits, hybrid, commits — compose any model in the dashboard, no code.",
    duration: "10 min →",
  },
  {
    href: "/docs/guide/invoices",
    badge: "Payments",
    badgeClass: "bg-success",
    title: "Connect your processor",
    description: "Plug in Stripe, Razorpay, Adyen or Braintree — or several. Switch later without re-platforming.",
    duration: "8 min →",
  },
  {
    href: "/docs/guide/portal",
    badge: "Portal",
    badgeClass: "bg-error",
    title: "Launch the customer portal",
    description: "Brand it, put it on your domain or embed it in your app. Checkout to invoice history, zero pages built.",
    duration: "12 min →",
  },
  {
    href: "/docs/guide/entitlements",
    badge: "Access",
    badgeClass: "bg-highlight-pink",
    title: "Enforce entitlements",
    description: "Check plans, seats and credit balances at request time with one call — or our edge SDK.",
    duration: "10 min →",
  },
  {
    href: "/docs/guide/agent",
    badge: "Automation",
    badgeClass: "bg-success",
    title: "Configure the agent",
    description: "Set playbook policies — autopilot, approve-first or alert-only — and wire webhooks into your stack.",
    duration: "15 min →",
  },
];

export default function DocsGUIDES() {
  return (
    <SectionShell id="guides" variant="soft" padding="standard">
      <SectionContainer className="flex flex-col gap-10 md:gap-12">
        <SectionHeader
          className="max-w-[760px]"
          eyebrow="Guides"
          title={
            <>
              From zero to billing, <span className="text-text-muted">one guide at a time.</span>
            </>
          }
        />
        <SnapCarousel trackClassName="lg:grid-cols-3">
          {guides.map((guide, index) => (
            <SnapCarouselCard key={guide.href} revealDelay={index * 0.05}>
              <Link
                href={guide.href}
                className="kb-card-lift group flex h-full flex-col gap-3 rounded-lg border border-border bg-white p-6 text-ink no-underline md:p-7"
              >
                <span className={`self-start rounded px-3 py-1.5 text-xs font-semibold ${guide.badgeClass}`}>
                  {guide.badge}
                </span>
                <span className="text-lg font-bold">{guide.title}</span>
                <p className="m-0 text-sm text-text-secondary kb-body">{guide.description}</p>
                <span className="mt-auto text-sm font-semibold transition-transform duration-200 group-hover:translate-x-1 md:text-[13px]">
                  {guide.duration}
                </span>
              </Link>
            </SnapCarouselCard>
          ))}
        </SnapCarousel>
      </SectionContainer>
    </SectionShell>
  );
}
