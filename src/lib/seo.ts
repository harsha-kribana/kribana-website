import type { Metadata } from "next";
import { docsGuide } from "@/data/docsGuide";
import { routes } from "@/lib/routes";

export const SITE_URL = "https://kribana.com";
export const SITE_NAME = "Kribana";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const defaultKeywords = [
  "agentic revenue platform",
  "usage-based billing",
  "billing in a box",
  "AI revenue agents",
  "RevOps",
  "revenue operations",
  "metering",
  "renewals",
  "subscription billing",
  "credit wallets",
  "billing automation",
] as const;

type PageMetaInput = {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
}: PageMetaInput): Metadata {
  const url = `${SITE_URL}${path}`;
  const fullTitle = path === routes.home ? title : `${title} | ${SITE_NAME}`;

  return {
    title: fullTitle,
    description,
    keywords: [...defaultKeywords, ...keywords],
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
    },
  };
}

export const pageMetadata = {
  home: createPageMetadata({
    title: "Kribana — The Agentic Revenue Platform",
    description:
      "Usage-based billing that grows revenue on its own. Pricing, metering, billing, renewals, and expansion — one platform that runs your entire revenue motion.",
    path: routes.home,
  }),
  platform: createPageMetadata({
    title: "Platform",
    description:
      "Meter every event, price dynamically, manage wallets, and ship a customer portal — complete billing infrastructure without an engineering project.",
    path: routes.platform,
    keywords: ["billing platform", "usage metering", "pricing engine", "customer portal"],
  }),
  agent: createPageMetadata({
    title: "Revenue Agent",
    description:
      "An AI agent that monitors every account, recovers revenue, and flags expansion — running on top of your complete billing stack.",
    path: routes.agent,
    keywords: ["AI revenue agent", "expansion signals", "payment recovery", "churn prevention"],
  }),
  pricing: createPageMetadata({
    title: "Pricing",
    description:
      "Usage-based pricing that steps down as you grow — Startup, Mid-size and Enterprise tiers with no renegotiation.",
    path: routes.pricing,
    keywords: ["billing pricing", "usage-based pricing", "revenue share"],
  }),
  docs: createPageMetadata({
    title: "Documentation",
    description:
      "Guides and API reference for integrating Kribana — send events, configure pricing in the dashboard, and ship billing in days.",
    path: routes.docs,
    keywords: ["billing API", "integration docs", "usage events"],
  }),
  company: createPageMetadata({
    title: "Company",
    description:
      "We're building the billing platform every GTM team wished existed — complete out of the box, with an agent that grows revenue.",
    path: routes.company,
    keywords: ["Kribana company", "careers", "mission"],
  }),
  about: createPageMetadata({
    title: "About",
    description:
      "Why Kribana exists — complete billing in a box, built from years of shipping revenue infrastructure at fast-growing companies.",
    path: routes.about,
  }),
  demo: createPageMetadata({
    title: "Book a Demo",
    description:
      "30 minutes with a solutions engineer — walk through metering, wallets, invoicing and the agent using a pricing model shaped like yours.",
    path: routes.demo,
  }),
} as const;

export function getDocGuideMetadata(slug: string): Metadata | undefined {
  const guide = docsGuide.find((entry) => entry.id === slug);
  if (!guide) return undefined;

  return createPageMetadata({
    title: `${guide.title} — Docs`,
    description: guide.intro,
    path: `/docs/guide/${slug}`,
    keywords: [guide.group, guide.label, "Kribana docs"],
  });
}

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/icon.svg`,
  email: "hello@kribana.com",
  description:
    "The agentic revenue platform — complete usage-based billing with an AI agent that grows revenue.",
  sameAs: [] as string[],
};

export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "Usage-based billing that grows revenue on its own. Pricing, metering, billing, renewals, and expansion in one platform.",
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
};
