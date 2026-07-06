"use client";

import { useEffect } from "react";
import { COOKIE_CONSENT_EVENT } from "@/lib/cookieConsent";
import { initClarity } from "@/lib/clarity";

export default function ClarityProvider() {
  useEffect(() => {
    initClarity();

    const onConsentChange = () => initClarity();

    window.addEventListener(COOKIE_CONSENT_EVENT, onConsentChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsentChange);
  }, []);

  return null;
}
