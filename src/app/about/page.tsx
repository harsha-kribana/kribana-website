import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHeader from "@/components/about/AboutHeader";
import Timeline from "@/components/about/Timeline";
import FounderCard from "@/components/about/FounderCard";
import AboutCTA from "@/components/about/AboutCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.about;

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex min-h-screen w-full flex-col bg-canvas min-w-0">
        <AboutHeader />
        <Timeline />
        <FounderCard />
        <AboutCTA />
      </main>
      <Footer />
    </>
  );
}
