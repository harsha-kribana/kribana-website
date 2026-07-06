import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DemoForm from "@/components/demo/DemoForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.demo;

export default function DemoPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex min-h-screen w-full flex-col bg-canvas min-w-0">
        <DemoForm />
      </main>
      <Footer />
    </>
  );
}
