import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CompanyHERO from "@/components/company/CompanyHERO";
import CompanySTORY from "@/components/company/CompanySTORY";
import CompanyPRINCIPLES from "@/components/company/CompanyPRINCIPLES";
import CompanyCAREERS from "@/components/company/CompanyCAREERS";
import CompanyCTA from "@/components/company/CompanyCTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.company;

export default function CompanyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col w-full bg-canvas min-w-0">
        <CompanyHERO />
        <CompanySTORY />
        <CompanyPRINCIPLES />
        <CompanyCAREERS />
        <CompanyCTA />
      </main>
      <Footer />
    </>
  );
}
