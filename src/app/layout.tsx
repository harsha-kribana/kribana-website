import type { Metadata } from "next";
import { poppins } from "@/lib/fonts";
import { organizationJsonLd, pageMetadata, SITE_URL, websiteJsonLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import AmplitudeProvider from "@/components/AmplitudeProvider";
import ClarityProvider from "@/components/ClarityProvider";
import GtmProvider from "@/components/GtmProvider";
import LenisProvider from "@/components/LenisProvider";
import CookieConsent from "@/components/CookieConsent";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...pageMetadata.home,
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/icon.svg", type: "image/svg+xml" }],
  },
  manifest: "/manifest.webmanifest",
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={poppins.variable} data-scroll-behavior="smooth">
      <body className="bg-canvas text-text antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <LenisProvider>
          <div className="relative z-[1]">{children}</div>
        </LenisProvider>
        <CookieConsent />
        <GtmProvider />
        <AmplitudeProvider />
        <ClarityProvider />
      </body>
    </html>
  );
}
