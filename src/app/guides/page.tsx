import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { renderGuidesIndexJsonLd } from "@/knowledge/renderers/jsonld";
import { resolveNodeName, resolveSummary } from "@/knowledge/utils/filter";
import { getGuidePath } from "@/knowledge/utils/paths";
import { getGuideNodes } from "@/knowledge/utils/registry";
import { createPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata = createPageMetadata({
  title: "Guides — Usage-Based Billing & Revenue",
  description:
    "In-depth guides on Usage-Based Billing, the Kribana Platform, and the Kribana Revenue Agent — canonical knowledge from Kribana.",
  path: routes.guides,
  keywords: ["usage-based billing guides", "billing education"],
});

export default function GuidesIndexPage() {
  const guides = getGuideNodes();
  const jsonLd = renderGuidesIndexJsonLd(guides.length);

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main id="main-content" className="flex min-h-screen w-full flex-col bg-canvas min-w-0">
        <div className="mx-auto w-full max-w-[900px] px-4 py-14 md:px-8">
          <span className="kb-eyebrow">Guides</span>
          <h1 className="m-0 mt-4 text-[32px] font-extrabold kb-heading-tight md:text-[44px]">
            Canonical guides
          </h1>
          <p className="mt-4 max-w-[640px] text-base text-text-secondary kb-body-loose">
            Educational content rendered from Kribana&apos;s knowledge graph — definitions, comparisons,
            examples, and provenance for Usage-Based Billing concepts.
          </p>
          <ul className="mt-10 flex flex-col gap-4 p-0 list-none">
            {guides.map((node) => (
              <li key={node.id} className="rounded-lg border border-border p-6">
                <Link
                  href={getGuidePath(node)}
                  className="text-lg font-bold text-ink no-underline hover:text-primary-active"
                >
                  {resolveNodeName(node)}
                </Link>
                <p className="mt-2 mb-0 text-sm text-text-secondary">{resolveSummary(node)}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-text-muted">
            <Link href={routes.glossary} className="font-medium text-primary-active no-underline">
              Browse the glossary →
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
