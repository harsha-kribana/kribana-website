import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { renderGlossaryIndexJsonLd } from "@/knowledge/renderers/jsonld";
import { resolveDefinition, resolveNodeName } from "@/knowledge/utils/filter";
import { getGlossaryPath } from "@/knowledge/utils/paths";
import { getGlossaryNodes } from "@/knowledge/utils/registry";
import { createPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata = createPageMetadata({
  title: "Glossary — Usage-Based Billing Terms",
  description:
    "Canonical definitions for Usage-Based Billing, metering, credit wallets, the Kribana Revenue Agent, and related revenue concepts.",
  path: routes.glossary,
  keywords: ["billing glossary", "usage-based billing definitions"],
});

export default function GlossaryIndexPage() {
  const terms = getGlossaryNodes();
  const jsonLd = renderGlossaryIndexJsonLd(terms.length);

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main id="main-content" className="flex min-h-screen w-full flex-col bg-canvas min-w-0">
        <div className="mx-auto w-full max-w-[900px] px-4 py-14 md:px-8">
          <span className="kb-eyebrow">Glossary</span>
          <h1 className="m-0 mt-4 text-[32px] font-extrabold kb-heading-tight md:text-[44px]">
            Canonical definitions
          </h1>
          <p className="mt-4 max-w-[640px] text-base text-text-secondary kb-body-loose">
            Every term exists once in Kribana&apos;s knowledge graph. Pages here are views — not independent
            definitions.
          </p>
          <dl className="mt-10 flex flex-col gap-0">
            {terms.map((node) => (
              <div key={node.id} className="border-t border-border py-6 first:border-t-0">
                <dt className="mb-1">
                  <Link
                    href={getGlossaryPath(node)}
                    className="text-base font-bold text-ink no-underline hover:text-primary-active"
                  >
                    {resolveNodeName(node)}
                  </Link>
                </dt>
                <dd className="m-0 text-sm text-text-secondary line-clamp-2">
                  {resolveDefinition(node)}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-10 text-sm text-text-muted">
            <Link href={routes.guides} className="font-medium text-primary-active no-underline">
              Read full guides →
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
