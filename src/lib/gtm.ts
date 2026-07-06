"use client";

import { hasAnalyticsConsent } from "@/lib/cookieConsent";

export const GTM_ID = "GTM-PKFH926T";

/** Used when configuring the GA4 tag inside GTM. */
export const GA4_MEASUREMENT_ID = "G-DPSWYJHBG5";

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

let initialized = false;

export function initGtm(): void {
  if (initialized || typeof window === "undefined" || !hasAnalyticsConsent()) {
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);

  initialized = true;
}

export function trackPageView(pathname: string): void {
  if (!initialized || typeof window === "undefined") {
    return;
  }

  window.dataLayer.push({
    event: "page_view",
    page_path: pathname,
    page_location: window.location.href,
    page_title: document.title,
  });
}
