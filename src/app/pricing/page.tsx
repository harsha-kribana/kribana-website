import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingSection1 from "@/components/pricing/PricingSection1";
import PricingCALCULATOR from "@/components/pricing/PricingCALCULATOR";
import PricingINCLUDED from "@/components/pricing/PricingINCLUDED";
import PricingFAQ from "@/components/pricing/PricingFAQ";
import PricingCTA from "@/components/pricing/PricingCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.pricing;

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col w-full bg-canvas min-w-0">
        <PricingSection1 />
        <PricingCALCULATOR />
        <PricingINCLUDED />
        <PricingFAQ />
        <PricingCTA />
      </main>
      <Footer />
    </>
  );
}
