import Link from "next/link";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import HomeButton from "@/components/shared/HomeButton";
import { routes } from "@/lib/routes";

const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { href: routes.platformMetering, label: "Metering" },
      { href: routes.platformPricingEngine, label: "Pricing engine" },
      { href: routes.platformWallets, label: "Wallets & invoicing" },
      { href: routes.agent, label: "The agent" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: routes.about, label: "About" },
      { href: routes.companyCareers, label: "Careers" },
      { href: routes.docs, label: "Blog" },
    ],
  },
  {
    title: "Resources",
    links: [
      { href: routes.docs, label: "Docs" },
      { href: routes.docsApi, label: "API reference" },
      { href: routes.demo, label: "Status" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: routes.demo, label: "Privacy" },
      { href: routes.demo, label: "Terms" },
      { href: routes.demo, label: "DPA" },
    ],
  },
] as const;

const footerLinkClass =
  "py-1.5 text-xs text-text-secondary no-underline transition-colors hover:text-ink";

function FooterLinkColumn({
  title,
  links,
}: {
  title: string;
  links: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className="py-1.5 text-xs font-semibold">{title}</span>
      {links.map(({ href, label }) => (
        <Link key={label} href={href} className={footerLinkClass}>
          {label}
        </Link>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="flex flex-col items-center bg-surface-soft px-4 pb-8 md:px-12 md:pb-12">
      <div className="flex w-full max-w-[1400px] flex-col gap-10 border-t border-border pt-10 md:pt-12">
        <div className="flex flex-col gap-6 border-b border-border pb-8 md:gap-8 md:pb-10 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="m-0 max-w-[18ch] text-[clamp(1.75rem,5vw,2.125rem)] font-extrabold uppercase leading-[1.05] tracking-[-0.06em] sm:max-w-none">
            Complete billing.
            <br className="sm:hidden" />{" "}
            <span className="text-text-secondary">Zero engineering.</span>
          </h2>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <HomeButton href={routes.startFree} className="w-full sm:w-auto">
              Start free <span aria-hidden="true">→</span>
            </HomeButton>
            <HomeButton
              href={routes.mailto}
              variant="secondary"
              className="w-full break-all sm:w-auto sm:break-normal"
            >
              hello@kribana.com
            </HomeButton>
          </div>
        </div>

        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between lg:gap-12">
          <div className="flex min-w-0 flex-col gap-[14px]">
            <div className="flex items-center gap-[10px]">
              <div className="flex h-[26px] w-[26px] items-center justify-center rounded-md bg-ink text-[15px] font-extrabold leading-none text-warning">
                K
              </div>
              <span className="text-base font-bold tracking-[-0.3px]">kribana</span>
            </div>
            <p className="max-w-[280px] text-xs leading-relaxed text-text-secondary">
              Complete billing in a box — built for your GTM team, not your engineering team.
            </p>
          </div>

          <div className="grid min-w-0 grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4 sm:gap-x-10 lg:gap-x-12">
            {FOOTER_COLUMNS.map((column) => (
              <FooterLinkColumn key={column.title} {...column} />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <span className="text-center text-xs text-text-secondary sm:text-left">
            © 2026 Kribana, Inc. · hello@kribana.com ·{" "}
            <CookieSettingsLink className="text-xs text-text-secondary underline-offset-2 transition-colors hover:text-ink hover:underline" />
          </span>
          <span className="text-center text-xs text-text-secondary sm:text-right">
            SOC 2 Type II · GDPR · Processor-neutral
          </span>
        </div>
      </div>
    </footer>
  );
}
