import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DocsSection1 from "@/components/docs/DocsSection1";
import DocsGUIDES from "@/components/docs/DocsGUIDES";
import DocsAPIREFERENCE from "@/components/docs/DocsAPIREFERENCE";
import DocsCTA from "@/components/docs/DocsCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.docs;

export default function DocsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col w-full bg-canvas min-w-0">
        <DocsSection1 />
        <DocsGUIDES />
        <DocsAPIREFERENCE />
        <DocsCTA />
      </main>
      <Footer />
    </>
  );
}
