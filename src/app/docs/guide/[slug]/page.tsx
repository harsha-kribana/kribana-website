import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DocsGuideSidebar from "@/components/docs/DocsGuideSidebar";
import DocsGuideArticle from "@/components/docs/DocsGuideArticle";
import { docsGuide, getDoc } from "@/data/docsGuide";
import { getDocGuideMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return docsGuide.map((doc) => ({ slug: doc.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return getDocGuideMetadata(slug) ?? {};
}

export default async function DocsGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const doc = getDoc(slug);
  if (!doc) notFound();

  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col w-full bg-canvas min-w-0">
        <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[260px_1fr] items-start px-4 md:px-8 lg:px-12 box-border">
          <DocsGuideSidebar activeSlug={doc.id} />
          <DocsGuideArticle doc={doc} />
        </div>
      </main>
      <Footer />
    </>
  );
}
