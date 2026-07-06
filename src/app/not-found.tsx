import Link from "next/link";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { HomeButton, SectionContainer, SectionEyebrow, SectionShell } from "@/components/shared";
import { createPageMetadata } from "@/lib/seo";
import { routes } from "@/lib/routes";

export const metadata: Metadata = {
  ...createPageMetadata({
    title: "Page not found",
    description: "The page you requested does not exist. Return to Kribana or explore the platform and documentation.",
    path: "/404",
    noIndex: true,
  }),
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="flex min-h-screen w-full flex-col bg-canvas min-w-0">
        <SectionShell variant="white" padding="hero" className="flex flex-1 items-center">
          <SectionContainer className="flex flex-col items-center gap-7 text-center">
            <SectionEyebrow>404 · Not found</SectionEyebrow>
            <h1 className="m-0 max-w-[900px] font-black uppercase kb-heading-hero">
              This page
              <br />
              didn&apos;t meter.
            </h1>
            <p className="m-0 max-w-[520px] text-lg text-text-secondary text-pretty kb-body">
              The URL you requested doesn&apos;t exist or may have moved. Head back to Kribana or explore the
              platform, docs, and guides below.
            </p>
            <div className="mt-1 flex w-full flex-col flex-wrap justify-center gap-3 sm:w-auto sm:flex-row">
              <HomeButton href={routes.home}>
                Back to home <span aria-hidden="true">→</span>
              </HomeButton>
              <HomeButton href={routes.platform} variant="secondary">
                Explore platform <span aria-hidden="true">↓</span>
              </HomeButton>
            </div>
            <nav
              aria-label="Helpful links"
              className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm"
            >
              <Link href={routes.docs} className="font-medium text-primary-active no-underline hover:text-primary-hover">
                Docs
              </Link>
              <Link href={routes.guides} className="font-medium text-primary-active no-underline hover:text-primary-hover">
                Guides
              </Link>
              <Link href={routes.glossary} className="font-medium text-primary-active no-underline hover:text-primary-hover">
                Glossary
              </Link>
              <Link href={routes.pricing} className="font-medium text-primary-active no-underline hover:text-primary-hover">
                Pricing
              </Link>
              <Link href={routes.demo} className="font-medium text-primary-active no-underline hover:text-primary-hover">
                Book a demo
              </Link>
            </nav>
          </SectionContainer>
        </SectionShell>
      </main>
      <Footer />
    </>
  );
}
