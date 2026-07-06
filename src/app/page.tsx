import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HomeSection1 from "@/components/home/HomeSection1";
import HomeSection2 from "@/components/home/HomeSection2";
import HomeSection3 from "@/components/home/HomeSection3";
import HomeSection4 from "@/components/home/HomeSection4";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata.home;

const HomeSection5 = dynamic(() => import("@/components/home/HomeSection5"));
const HomeSection6 = dynamic(() => import("@/components/home/HomeSection6"));
const HomeSection7 = dynamic(() => import("@/components/home/HomeSection7"));
const HomeSection8 = dynamic(() => import("@/components/home/HomeSection8"));
const HomeSection9 = dynamic(() => import("@/components/home/HomeSection9"));
const HomeSection10 = dynamic(() => import("@/components/home/HomeSection10"));
const HomeSection11 = dynamic(() => import("@/components/home/HomeSection11"));
const HomeSection12 = dynamic(() => import("@/components/home/HomeSection12"));
const HomeSection13 = dynamic(() => import("@/components/home/HomeSection13"));
const HomeSection15 = dynamic(() => import("@/components/home/HomeSection15"));

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex flex-col w-full bg-canvas min-w-0">
        <HomeSection1 />
        <HomeSection2 />
        <HomeSection3 />
        <HomeSection4 />
        <HomeSection5 />
        <HomeSection6 />
        <HomeSection7 />
        <HomeSection8 />
        <HomeSection9 />
        <HomeSection10 />
        <HomeSection11 />
        <HomeSection12 />
        <HomeSection13 />
        <HomeSection15 />
      </main>
      <Footer />
    </>
  );
}
