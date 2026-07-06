import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import GlossaryPageContent from "@/components/knowledge/GlossaryPageContent";
import { renderGlossary } from "@/knowledge/renderers/glossary";
import { renderNodeJsonLd } from "@/knowledge/renderers/jsonld";
import { metadataFromGlossaryView } from "@/knowledge/renderers/schema";
import {
  getGlossarySlugs,
  getKnowledgeGraph,
  getNodeBySlug,
} from "@/knowledge/utils/registry";

export function generateStaticParams() {
  return getGlossarySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const node = getNodeBySlug(slug);
  if (!node) return {};

  const graph = getKnowledgeGraph();
  const view = renderGlossary(node, graph);
  return metadataFromGlossaryView(node, view);
}

export default async function GlossaryTermPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const node = getNodeBySlug(slug);
  if (!node || node.metadata?.glossary === false) notFound();

  const graph = getKnowledgeGraph();
  const view = renderGlossary(node, graph);
  const jsonLd = renderNodeJsonLd(node, graph, view.breadcrumbs);

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main id="main-content" className="flex w-full flex-col bg-canvas min-w-0">
        <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 box-border">
          <GlossaryPageContent view={view} />
        </div>
      </main>
      <Footer />
    </>
  );
}
