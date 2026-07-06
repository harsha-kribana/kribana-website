import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PlatformKnowledgeBand from "@/components/knowledge/PlatformKnowledgeBand";
import PlatformHERO from "@/components/platform/PlatformHERO";
import PlatformMETERING from "@/components/platform/PlatformMETERING";
import PlatformPRICINGENGINE from "@/components/platform/PlatformPRICINGENGINE";
import PlatformWALLETS from "@/components/platform/PlatformWALLETS";
import PlatformPORTAL from "@/components/platform/PlatformPORTAL";
import PlatformALWAYSONINTRO from "@/components/platform/PlatformALWAYSONINTRO";
import PlatformENTITLEMENTS from "@/components/platform/PlatformENTITLEMENTS";
import PlatformSection8 from "@/components/platform/PlatformSection8";
import PlatformFORECASTING from "@/components/platform/PlatformFORECASTING";
import PlatformRAILS from "@/components/platform/PlatformRAILS";
import PlatformCTA from "@/components/platform/PlatformCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.platform;

export default function PlatformPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col w-full bg-canvas min-w-0">
        <PlatformHERO />
        <PlatformKnowledgeBand />
        <PlatformMETERING />
        <PlatformPRICINGENGINE />
        <PlatformWALLETS />
        <PlatformPORTAL />
        <PlatformALWAYSONINTRO />
        <PlatformENTITLEMENTS />
        <PlatformSection8 />
        <PlatformFORECASTING />
        <PlatformRAILS />
        <PlatformCTA />
      </main>
      <Footer />
    </>
  );
}
