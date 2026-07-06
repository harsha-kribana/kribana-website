import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import GuidePageContent from "@/components/knowledge/GuidePageContent";
import { renderGuide } from "@/knowledge/renderers/guide";
import { renderNodeJsonLd } from "@/knowledge/renderers/jsonld";
import { metadataFromGuideView } from "@/knowledge/renderers/schema";
import {
  getGuideSlugs,
  getKnowledgeGraph,
  getNodeBySlug,
} from "@/knowledge/utils/registry";

export function generateStaticParams() {
  return getGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const node = getNodeBySlug(slug);
  if (!node || !node.metadata?.guide) return {};

  const graph = getKnowledgeGraph();
  const view = renderGuide(node, graph);
  return metadataFromGuideView(node, view);
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const node = getNodeBySlug(slug);
  if (!node || !node.metadata?.guide) notFound();

  const graph = getKnowledgeGraph();
  const view = renderGuide(node, graph);
  const jsonLd = renderNodeJsonLd(node, graph, view.breadcrumbs);

  return (
    <>
      <JsonLd data={jsonLd} />
      <Navbar />
      <main id="main-content" className="flex w-full flex-col bg-canvas min-w-0">
        <div className="w-full max-w-[1400px] mx-auto px-4 md:px-8 lg:px-12 box-border">
          <GuidePageContent view={view} />
        </div>
      </main>
      <Footer />
    </>
  );
}
