"use client";

import * as amplitude from "@amplitude/unified";
import { hasAnalyticsConsent } from "@/lib/cookieConsent";

const AMPLITUDE_API_KEY = "f562ff758fa048ffa71c267f879b2dce";

let initialized = false;

export function initAmplitude(): void {
  if (
    process.env.NODE_ENV !== "production" ||
    initialized ||
    typeof window === "undefined" ||
    !hasAnalyticsConsent()
  ) {
    return;
  }

  void amplitude.initAll(AMPLITUDE_API_KEY, {
    analytics: { autocapture: true },
    sessionReplay: { sampleRate: 1 },
  });

  initialized = true;
}

export function trackEvent(
  eventName: string,
  eventProperties?: Record<string, unknown>,
): void {
  if (!initialized || typeof window === "undefined") return;

  amplitude.track(eventName, eventProperties);
}
