"use client";

import { useEffect } from "react";
import { COOKIE_CONSENT_EVENT } from "@/lib/cookieConsent";
import { initAmplitude } from "@/lib/amplitude";

export default function AmplitudeProvider() {
  useEffect(() => {
    initAmplitude();

    const onConsentChange = () => initAmplitude();

    window.addEventListener(COOKIE_CONSENT_EVENT, onConsentChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsentChange);
  }, []);

  return null;
}
