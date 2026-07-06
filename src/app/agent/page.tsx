import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AgentHERO from "@/components/agent/AgentHERO";
import AgentHOWITWORKS from "@/components/agent/AgentHOWITWORKS";
import AgentPLAYBOOKS from "@/components/agent/AgentPLAYBOOKS";
import AgentGUARDRAILS from "@/components/agent/AgentGUARDRAILS";
import AgentCTA from "@/components/agent/AgentCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.agent;

export default function AgentPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col w-full bg-canvas min-w-0">
        <AgentHERO />
        <AgentHOWITWORKS />
        <AgentPLAYBOOKS />
        <AgentGUARDRAILS />
        <AgentCTA />
      </main>
      <Footer />
    </>
  );
}
