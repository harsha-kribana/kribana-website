export const COOKIE_CONSENT_KEY = "kribana_cookie_consent";
export const COOKIE_CONSENT_EVENT = "kribana:cookie-consent";
export const COOKIE_SETTINGS_EVENT = "kribana:open-cookie-settings";

export type CookieConsentStatus = "accepted" | "declined";

export function getCookieConsent(): CookieConsentStatus | null {
  if (typeof window === "undefined") return null;

  try {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (stored === "accepted" || stored === "declined") {
      return stored;
    }
  } catch {
    /* noop */
  }

  return null;
}

export function hasAnalyticsConsent(): boolean {
  return getCookieConsent() === "accepted";
}

export function notifyCookieConsentChanged(): void {
  window.dispatchEvent(new Event(COOKIE_CONSENT_EVENT));
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(COOKIE_SETTINGS_EVENT));
}
