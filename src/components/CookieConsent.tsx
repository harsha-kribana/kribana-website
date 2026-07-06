"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  COOKIE_CONSENT_KEY,
  COOKIE_SETTINGS_EVENT,
  getCookieConsent,
  notifyCookieConsentChanged,
  type CookieConsentStatus,
} from "@/lib/cookieConsent";
import { initAmplitude, trackEvent } from "@/lib/amplitude";
import { initClarity } from "@/lib/clarity";
import { initGtm } from "@/lib/gtm";

const glassClassName =
  "rounded-2xl border border-white/50 bg-white/55 shadow-[0_8px_32px_rgba(18,18,18,0.1)] backdrop-blur-2xl backdrop-saturate-150";

export default function CookieConsent() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reviewMode, setReviewMode] = useState(false);
  const [currentChoice, setCurrentChoice] = useState<CookieConsentStatus | null>(null);

  useEffect(() => {
    setMounted(true);

    const stored = getCookieConsent();
    setCurrentChoice(stored);

    if (!stored) {
      setVisible(true);
    }

    const onOpenSettings = () => {
      setCurrentChoice(getCookieConsent());
      setReviewMode(true);
      setVisible(true);
    };

    window.addEventListener(COOKIE_SETTINGS_EVENT, onOpenSettings);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, onOpenSettings);
  }, []);

  const persistConsent = (status: CookieConsentStatus) => {
    try {
      localStorage.setItem(COOKIE_CONSENT_KEY, status);
    } catch {
      /* noop */
    }

    setCurrentChoice(status);
    notifyCookieConsentChanged();
    setVisible(false);
    setReviewMode(false);
  };

  const handleAccept = () => {
    persistConsent("accepted");
    initGtm();
    initAmplitude();
    initClarity();
    trackEvent("Cookie Consent Accepted");
  };

  const handleDecline = () => {
    persistConsent("declined");
  };

  const handleDismiss = () => {
    setVisible(false);
    setReviewMode(false);
  };

  if (!mounted || !visible) return null;

  return createPortal(
    <div
      role="region"
      aria-label="Cookie preferences"
      className={`animate-slide-up fixed bottom-3 left-3 right-3 z-[9999] sm:bottom-4 sm:left-auto sm:right-4 sm:max-w-[360px] ${glassClassName}`}
    >
      <div className="flex flex-col gap-3 px-4 py-3">
        <div className="flex items-start justify-between gap-3">
          <p
            id="cookie-consent-description"
            className="m-0 text-xs leading-relaxed text-text-secondary"
          >
            <span id="cookie-consent-title" className="font-medium text-ink">
              Cookies
            </span>
            {" — "}
            {reviewMode
              ? "Update your analytics preference below."
              : "We use analytics cookies to improve kribana.com."}
          </p>

          {reviewMode ? (
            <button
              type="button"
              onClick={handleDismiss}
              className="-mr-1 -mt-0.5 shrink-0 rounded-md p-1 text-text-muted transition-colors hover:bg-black/5 hover:text-ink"
              aria-label="Close cookie preferences"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          ) : null}
        </div>

        {reviewMode && currentChoice ? (
          <p className="m-0 rounded-lg bg-white/40 px-2.5 py-1.5 text-[11px] text-text-secondary">
            Current:{" "}
            <span className="font-medium text-ink">
              {currentChoice === "accepted" ? "Analytics accepted" : "Analytics declined"}
            </span>
          </p>
        ) : null}

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleDecline}
            className="flex-1 rounded-lg border border-ink/10 bg-white/35 px-3 py-1.5 text-xs font-medium text-text-secondary transition-colors hover:bg-white/55 hover:text-ink"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={handleAccept}
            className="flex-1 rounded-lg bg-ink/90 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-ink"
          >
            Accept
          </button>
        </div>
      </div>
    </div>,
    document.body,
  );
}
