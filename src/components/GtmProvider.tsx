"use client";

import { useEffect } from "react";
import { COOKIE_CONSENT_EVENT } from "@/lib/cookieConsent";
import { initGtm } from "@/lib/gtm";

export default function GtmProvider() {
  useEffect(() => {
    initGtm();

    const onConsentChange = () => initGtm();

    window.addEventListener(COOKIE_CONSENT_EVENT, onConsentChange);
    return () => window.removeEventListener(COOKIE_CONSENT_EVENT, onConsentChange);
  }, []);

  return null;
}
